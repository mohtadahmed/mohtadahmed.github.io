import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { experience, type Experience as Exp } from '@/data/profile';
import Section from '@/components/Section';
import Row from '@/components/Row';

const VISIBLE = 3;

function Item({ e }: { e: Exp }) {
  const [open, setOpen] = useState(false);
  const shown = open ? e.bullets : e.bullets.slice(0, VISIBLE);
  const hidden = e.bullets.length - VISIBLE;
  return (
    <>
      <p className="font-mono text-[11px] text-subtle">
        {e.kind} · {e.location}
      </p>
      <h3 className="mt-1 font-mono text-lg font-light text-muted">
        {e.role} <span className="text-subtle">at</span>{' '}
        {e.orgUrl ? (
          <a href={e.orgUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-fg hover:text-accent">
            {e.org}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="text-fg">{e.org}</span>
        )}
      </h3>
      <ul className="mt-3 space-y-1.5 text-sm leading-6 text-muted">
        {shown.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="font-mono text-accent">›</span>
            {b}
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <button onClick={() => setOpen((o) => !o)} className="mt-2 font-mono text-xs text-accent hover:underline">
          {open ? '− show less' : `+ ${hidden} more`}
        </button>
      )}
      {e.tech && (
        <div className="mt-4 flex flex-wrap gap-1">
          {e.tech.map((t) => (
            <span key={t} className="chip-tag">
              {t}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Where I work and teach">
      <div className="divide-y divide-line/60">
        {experience.map((e, i) => (
          <Row key={e.role + e.org} delay={i * 50} meta={`${e.start} — ${e.end}`}>
            <Item e={e} />
          </Row>
        ))}
      </div>
    </Section>
  );
}
