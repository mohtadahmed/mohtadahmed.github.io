import { useState } from 'react';
import { CalendarDays, Images, MapPin, Play, Presentation } from 'lucide-react';
import { events, type EventItem } from '@/data/profile';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import ImageModal from '@/components/ImageModal';
import DocViewer from '@/components/DocViewer';

type Open = { kind: 'photos' | 'slides' | 'video'; ev: EventItem } | null;

export default function Events() {
  const [open, setOpen] = useState<Open>(null);
  if (!events.length) return null;

  const btn =
    'inline-flex items-center gap-1.5 rounded-[3px] bg-fg/[0.06] px-2.5 py-1.5 font-mono text-[11px] text-muted transition hover:bg-accent/15 hover:text-accent';

  return (
    <Section id="events" title="Events & Presentations" subtitle="Talks, defenses, competitions & events" deep>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((ev, i) => {
          const cover = ev.images?.[0];
          return (
            <Reveal key={ev.title} delay={(i % 3) * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-md bg-surface/60 transition duration-300 hover:-translate-y-1 hover:bg-surface">
                <button
                  className="relative block aspect-[16/10] overflow-hidden bg-deep text-left"
                  onClick={() => (ev.images?.length ? setOpen({ kind: 'photos', ev }) : ev.slides && setOpen({ kind: 'slides', ev }))}
                  aria-label={`Open ${ev.title}`}
                >
                  {cover && <img src={cover} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
                  <span className="absolute left-3 top-3 rounded-[3px] bg-bg/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent backdrop-blur">
                    {ev.type}
                  </span>
                  {ev.images && ev.images.length > 1 && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-[3px] bg-bg/80 px-2 py-0.5 font-mono text-[10px] text-fg backdrop-blur">
                      <Images className="h-3 w-3" /> {ev.images.length}
                    </span>
                  )}
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-mono text-base leading-snug text-fg transition-colors group-hover:text-accent">{ev.title}</h3>
                  <div className="mt-3 space-y-1 font-mono text-[11px] text-subtle">
                    {ev.date && (
                      <p className="flex items-center gap-1.5">
                        <CalendarDays className="h-3 w-3" /> {ev.date}
                      </p>
                    )}
                    <p className="flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3 w-3 shrink-0" /> {ev.place}
                    </p>
                  </div>
                  {ev.description && <p className="mt-3 text-sm leading-6 text-muted">{ev.description}</p>}
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {ev.slides && (
                      <button className={btn} onClick={() => setOpen({ kind: 'slides', ev })}>
                        <Presentation className="h-3.5 w-3.5" /> View slides
                      </button>
                    )}
                    {ev.video && (
                      <button className={btn} onClick={() => setOpen({ kind: 'video', ev })}>
                        <Play className="h-3.5 w-3.5" /> Watch
                      </button>
                    )}
                    {ev.images && ev.images.length > 0 && (
                      <button className={btn} onClick={() => setOpen({ kind: 'photos', ev })}>
                        <Images className="h-3.5 w-3.5" /> Photos
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {open?.kind === 'photos' && open.ev.images && (
        <ImageModal images={open.ev.images} title={open.ev.title} caption={[open.ev.date, open.ev.place].filter(Boolean).join(' · ')} onClose={() => setOpen(null)} />
      )}
      {open?.kind === 'slides' && open.ev.slides && <DocViewer url={open.ev.slides} title={open.ev.title} onClose={() => setOpen(null)} />}
      {open?.kind === 'video' && open.ev.video && <DocViewer url={open.ev.video} title={open.ev.title} onClose={() => setOpen(null)} />}
    </Section>
  );
}
