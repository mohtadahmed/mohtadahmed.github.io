import { ArrowUpRight } from 'lucide-react';
import { education, research, skills } from '@/data/profile';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import Row from '@/components/Row';

export function Research() {
  return (
    <Section id="research" title="Research interests" subtitle={research.title} deep>
      <Reveal>
        <p className="max-w-3xl font-mono text-[15px] italic leading-7 text-fg/90">{research.statement}</p>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {research.areas.map((a, i) => (
          <Reveal key={a.title} delay={i * 60}>
            <div className="h-full rounded-md bg-surface/60 p-6 transition duration-300 hover:-translate-y-1 hover:bg-surface">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <h3 className="mt-3 font-mono text-base text-fg">{a.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{a.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-12 flex flex-wrap items-center gap-2">
          <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-subtle">Also into</span>
          {research.broader.map((b) => (
            <span key={b} className="rounded-[3px] border border-line px-2.5 py-1 font-mono text-xs text-muted transition hover:border-accent/50 hover:text-fg">
              {b}
            </span>
          ))}
        </div>
      </Reveal>
      {research.publications.length > 0 && (
        <Reveal>
          <p className="mt-12 font-mono text-[11px] uppercase tracking-wider text-subtle">Publications</p>
          <ul className="mt-3 divide-y divide-line/60">
            {research.publications.map((p) => (
              <li key={p.title} className="py-3 text-sm">
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-medium hover:text-accent">
                    {p.title} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-medium">{p.title}</span>
                )}
                <p className="text-muted">{p.authors}</p>
                <p className="font-mono text-xs text-subtle">
                  {p.venue} · {p.year}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Tools I use to build">
      <div className="divide-y divide-line/60">
        {skills.map((g, i) => (
          <Row key={g.title} delay={i * 30} meta={g.title}>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <span key={s} className="rounded-[3px] bg-surface/70 px-2.5 py-1 font-mono text-xs text-muted transition hover:bg-surface hover:text-fg">
                  {s}
                </span>
              ))}
            </div>
          </Row>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education" subtitle="Electrical & Electronic Engineering" deep>
      <div className="divide-y divide-line/60">
        {education.map((e, i) => (
          <Row key={e.degree} delay={i * 40} meta={e.years}>
            <h3 className="font-mono text-lg font-light text-fg">{e.degree}</h3>
            <p className="mt-1 text-sm text-muted">
              {e.institution}
              {e.result && (
                <>
                  {' '}
                  <span className="text-subtle">·</span> <span className="font-mono text-xs text-accent/80">{e.result}</span>
                </>
              )}
            </p>
            {e.note && <p className="mt-1 text-sm text-subtle">{e.note}</p>}
          </Row>
        ))}
      </div>
    </Section>
  );
}
