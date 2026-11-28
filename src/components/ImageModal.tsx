import { useEffect } from 'react';
import { X } from 'lucide-react';

/** Simple full-screen image viewer (Esc or click outside to close). */
export default function ImageModal({ src, title, caption, onClose }: { src: string; title: string; caption?: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex animate-fadeUp flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm [animation-duration:.25s]"
    >
      <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white">
        <X className="h-5 w-5" />
      </button>
      <img src={src} alt={title} onClick={(e) => e.stopPropagation()} className="max-h-[80vh] max-w-full rounded object-contain" />
      <p className="mt-4 text-center font-mono text-sm text-white">{title}</p>
      {caption && <p className="mt-1 text-center text-xs text-zinc-400">{caption}</p>}
    </div>
  );
}
