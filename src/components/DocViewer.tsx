import { createPortal } from 'react-dom';
import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { toEmbed } from '@/lib/embed';

/** Full-screen viewer for slides, reports (PDF / Google) and YouTube videos. */
export default function DocViewer({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  const e = toEmbed(url);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => ev.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[100] flex animate-fadeUp flex-col bg-black/90 backdrop-blur-sm [animation-duration:.25s]" onClick={onClose}>
      <div className="flex items-center justify-between gap-4 px-4 py-3" onClick={(ev) => ev.stopPropagation()}>
        <p className="truncate font-mono text-sm text-white">{title}</p>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={e.open}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-zinc-300 transition hover:border-white/40 hover:text-white"
          >
            Open in new tab <ExternalLink className="h-3 w-3" />
          </a>
          <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center px-2 pb-4 sm:px-6" onClick={(ev) => ev.stopPropagation()}>
        <iframe
          src={e.src}
          title={title}
          className={
            e.kind === 'youtube' || e.kind === 'slides'
              ? 'aspect-video w-full max-w-5xl rounded bg-black'
              : 'h-full w-full max-w-5xl rounded bg-white'
          }
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
      {e.kind === 'pdf' && (
        <p className="pb-3 text-center font-mono text-[11px] text-zinc-500 sm:hidden">If the document doesn’t show on your phone, use “Open in new tab”.</p>
      )}
    </div>,
    document.body,
  );
}
