import { createPortal } from 'react-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type Props = { title: string; caption?: string; onClose: () => void } & ({ src: string; images?: never } | { images: string[]; src?: never });

/** Full-screen image viewer. Pass `src` for one image or `images` for a set (arrows / swipe to browse). */
export default function ImageModal(props: Props) {
  const { title, caption, onClose } = props;
  const list = props.images ?? [props.src];
  const [i, setI] = useState(0);
  const nav = useCallback((d: number) => setI((n) => (n + d + list.length) % list.length), [list.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nav(1);
      if (e.key === 'ArrowLeft') nav(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, nav]);

  const touchX = useRef<number | null>(null);
  const many = list.length > 1;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (many && Math.abs(dx) > 50) nav(dx < 0 ? 1 : -1);
      }}
      className="fixed inset-0 z-[100] flex animate-fadeUp flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm [animation-duration:.25s]"
    >
      <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white">
        <X className="h-5 w-5" />
      </button>
      {many && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              nav(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white sm:grid"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              nav(1);
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white sm:grid"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
      <img key={list[i]} src={list[i]} alt={title} onClick={(e) => e.stopPropagation()} className="max-h-[78vh] max-w-full animate-fadeUp rounded object-contain" />
      <p className="mt-4 text-center font-mono text-sm text-white">{title}</p>
      {caption && <p className="mt-1 text-center text-xs text-zinc-400">{caption}</p>}
      {many && (
        <p className="mt-2 font-mono text-[11px] text-zinc-500">
          {i + 1} / {list.length}
        </p>
      )}
    </div>,
    document.body,
  );
}
