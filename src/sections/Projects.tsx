import { useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import DocViewer from '@/components/DocViewer';
import { aiAssistedNote, projects, type Project } from '@/data/profile';
import Reveal from '@/components/Reveal';

const LINK_LABELS: [keyof Project['links'], string][] = [
  ['live', 'Website'],
  ['demo', 'Demo'],
  ['github', 'GitHub'],
  ['drive', 'Drive'],
  ['paper', 'Paper'],
];
// These open in the on-page viewer instead of a new tab
const VIEW_LABELS: [keyof Project['links'], string][] = [
  ['slides', 'Slides'],
  ['report', 'Report'],
  ['video', 'Video'],
];

function Links({ p }: { p: Project }) {
  const [view, setView] = useState<{ url: string; label: string } | null>(null);
  const items = LINK_LABELS.filter(([k]) => p.links[k]);
  const views = VIEW_LABELS.filter(([k]) => p.links[k]);
  if (!items.length && !views.length) return null;
  return (
    <div className="flex flex-wrap gap-4">
      {views.map(([k, label]) => (
        <button key={k} onClick={() => setView({ url: p.links[k]!, label })} className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline">
          <Eye className="h-3 w-3" /> {label}
        </button>
      ))}
      {items.map(([k, label]) => (
        <a key={k} href={p.links[k]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-mono text-xs text-accent hover:underline">
          {label} <ArrowUpRight className="h-3 w-3" />
        </a>
      ))}
      {view && <DocViewer url={view.url} title={`${p.title} — ${view.label}`} onClose={() => setView(null)} />}
    </div>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <article className="group overflow-hidden rounded-md bg-surface/60 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] transition duration-300 hover:-translate-y-1 hover:bg-surface">
      <div className="flex items-start justify-between gap-4 px-7 pt-7">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
            {p.category}
            {p.period ? ` · ${p.period}` : ''}
          </p>
          <h3 className="mt-1 font-mono text-lg leading-snug text-fg transition-colors group-hover:text-accent">{p.title}</h3>
        </div>
        <div className="mt-1 hidden max-w-[45%] flex-wrap justify-end gap-1 sm:flex">
          {p.tech.slice(0, 3).map((t) => (
            <span key={t} className="chip-tag">
              {t}
            </span>
          ))}
        </div>
      </div>
      {p.image && (
        <div className="mt-6 overflow-hidden">
          <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
        </div>
      )}
      <div className="space-y-4 px-7 py-6">
        <p className="text-sm leading-6 text-muted">{p.summary}</p>
        {p.highlights.length > 0 && (
          <ul className="space-y-1 text-[13px] text-muted">
            {p.highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex gap-2">
                <span className="font-mono text-accent">›</span>
                {h}
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Links p={p} />
          {p.aiAssisted && (
            <span className="font-mono text-[10px] text-subtle" title={aiAssistedNote}>
              AI-assisted*
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  // Staggered two-column layout: the left column opens with the heading
  const left = featured.filter((_, i) => i % 2 === 1);
  const right = featured.filter((_, i) => i % 2 === 0);

  return (
    <section id="projects" className="scroll-mt-16 bg-deep py-20 sm:py-28">
      <div className="container-wide">
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          <div className="space-y-8 md:space-y-10 md:pt-0">
            <Reveal className="pb-4 md:pb-10 md:pt-16">
              <h2 className="heading text-3xl sm:text-4xl">Latest Works</h2>
              <p className="mt-3 font-mono text-xs text-subtle">Projects across software, IoT and applied AI</p>
            </Reveal>
            <div className="space-y-8 md:hidden">
              {featured.map((p) => (
                <Reveal key={p.title}>
                  <Card p={p} />
                </Reveal>
              ))}
            </div>
            <div className="hidden space-y-10 md:block">
              {left.map((p) => (
                <Reveal key={p.title}>
                  <Card p={p} />
                </Reveal>
              ))}
              <Reveal>
                <p className="font-mono text-[11px] leading-5 text-subtle">
                  * {aiAssistedNote}
                  <br />
                  Screenshots are on the way —{' '}
                  <a href="#contact" className="text-accent underline underline-offset-2">
                    ask me
                  </a>{' '}
                  for a walkthrough in the meantime.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="hidden space-y-10 md:block">
            {right.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <Card p={p} />
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mt-8 font-mono text-[11px] leading-5 text-subtle md:hidden">* {aiAssistedNote}</p>

        {others.length > 0 && (
          <div className="mt-20">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">More projects & experiments</p>
            </Reveal>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {others.map((p) => (
                <Reveal key={p.title}>
                  <div className="flex h-full flex-col justify-between gap-3 rounded-md bg-surface/40 p-5 transition hover:bg-surface/70">
                    <div>
                      <h4 className="font-mono text-sm text-fg">{p.title}</h4>
                      <p className="mt-1 text-sm text-muted">{p.summary}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {p.tech.slice(0, 3).map((t) => (
                          <span key={t} className="chip-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                      <Links p={p} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
