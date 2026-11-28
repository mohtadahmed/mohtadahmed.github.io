import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { awards, type AwardItem } from '@/data/profile';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import ImageModal from '@/components/ImageModal';

export default function Awards() {
  const [view, setView] = useState<AwardItem | null>(null);

  // Group by year (the 4-digit year in `date`), newest first; undated at the end
  const groups = useMemo(() => {
    const m = new Map<string, AwardItem[]>();
    awards.forEach((a) => {
      const y = a.date.match(/\d{4}/)?.[0] ?? 'Other';
      m.set(y, [...(m.get(y) ?? []), a]);
    });
    return [...m.entries()].sort((a, b) => (a[0] === 'Other' ? 1 : b[0] === 'Other' ? -1 : b[0].localeCompare(a[0])));
  }, []);

  return (
    <Section id="awards" title="Awards" subtitle="Recognition along the way">
      <div className="space-y-12">
        {groups.map(([year, list]) => (
          <div key={year} className="grid gap-4 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <Reveal>
              <p className="pt-1 font-mono text-xs text-accent">{year === 'Other' ? '—' : year}</p>
            </Reveal>
            <div className="space-y-7">
              {list.map((a, i) => (
                <Reveal key={a.title} delay={i * 50}>
                  <div className="flex items-start justify-between gap-6">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium text-subtle">{a.org}</p>
                      <h3 className="mt-1 font-mono text-lg font-light leading-snug text-fg">{a.title}</h3>
                      {a.detail && <p className="mt-1 text-sm text-muted">{a.detail}</p>}
                    </div>
                    {a.image && (
                      <button
                        onClick={() => setView(a)}
                        aria-label={`View image: ${a.title}`}
                        className="group relative hidden h-20 w-32 shrink-0 overflow-hidden rounded bg-surface sm:block"
                      >
                        <img src={a.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                        <span className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                          <Expand className="h-4 w-4 text-white" />
                        </span>
                      </button>
                    )}
                  </div>
                  {a.image && (
                    <button onClick={() => setView(a)} className="mt-3 block w-full overflow-hidden rounded sm:hidden">
                      <img src={a.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                    </button>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
      {view?.image && <ImageModal src={view.image} title={view.title} caption={view.org} onClose={() => setView(null)} />}
    </Section>
  );
}
