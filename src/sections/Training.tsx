import { useState } from 'react';
import { Expand } from 'lucide-react';
import { training } from '@/data/profile';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import ImageModal from '@/components/ImageModal';

type T = (typeof training)[number];

export default function Training() {
  const [view, setView] = useState<T | null>(null);
  if (!training.length) return null;
  return (
    <Section id="training" title="Industrial Training" subtitle="Hands-on training in industry" deep>
      <div className="grid gap-5 md:grid-cols-2">
        {training.map((t, i) => (
          <Reveal key={t.title} delay={i * 70}>
            <article className="group flex h-full flex-col overflow-hidden rounded-md bg-surface/60 transition duration-300 hover:bg-surface sm:flex-row">
              {t.image && (
                <button
                  onClick={() => setView(t)}
                  aria-label={`View certificate: ${t.title}`}
                  className="relative aspect-[16/10] shrink-0 overflow-hidden bg-deep sm:aspect-auto sm:w-56"
                >
                  <img src={t.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-5 w-5 text-white" />
                  </span>
                </button>
              )}
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[11px] text-accent/80">{t.date}</p>
                <h3 className="mt-2 font-mono text-base leading-snug text-fg">{t.title}</h3>
                <p className="mt-1 text-sm text-muted">{t.org}</p>
                {t.detail && <p className="mt-3 text-sm text-subtle">{t.detail}</p>}
                {t.image && (
                  <button onClick={() => setView(t)} className="mt-auto self-start pt-4 font-mono text-xs text-accent hover:underline">
                    View certificate →
                  </button>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {view?.image && <ImageModal src={view.image} title={view.title} caption={view.org} onClose={() => setView(null)} />}
    </Section>
  );
}
