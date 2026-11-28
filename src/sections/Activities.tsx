import { certifications, leadership, training, volunteering } from '@/data/profile';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';

function MiniList({ title, items }: { title: string; items: { a: string; b: string; c?: string }[] }) {
  return (
    <Reveal>
      <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">{title}</p>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-subtle">Coming soon.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {items.map((x) => (
            <li key={x.a + x.b} className="text-sm">
              <p className="text-fg">{x.a}</p>
              <p className="text-muted">{x.b}</p>
              {x.c && <p className="font-mono text-[11px] text-accent/80">{x.c}</p>}
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  );
}

export default function Activities() {
  return (
    <Section id="activities" title="Activities" subtitle="Leadership, clubs & communities" deep>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {leadership.map((l, i) => (
          <Reveal key={l.role + l.org} delay={(i % 3) * 60}>
            <article className="group flex h-full flex-col rounded-md bg-surface/60 p-6 transition duration-300 hover:-translate-y-1 hover:bg-surface">
              <div className="flex h-16 w-28 items-center justify-center overflow-hidden rounded-md bg-white p-2">
                {l.logo ? (
                  <img src={l.logo} alt={`${l.org} logo`} loading="lazy" className="max-h-12 max-w-full object-contain" />
                ) : (
                  <span className="font-mono text-sm font-bold text-zinc-700">
                    {l.org.split(/\s+/)[0].replace(/[^A-Za-z]/g, '').slice(0, 10)}
                  </span>
                )}
              </div>
              <h3 className="mt-5 font-mono text-base text-fg transition-colors group-hover:text-accent">{l.role}</h3>
              <p className="mt-1 text-sm text-muted">{l.org}</p>
              <p className="mt-auto pt-4 font-mono text-[11px] text-accent/80">
                {l.start} — {l.end}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mt-16 grid gap-10 sm:grid-cols-3">
        <MiniList title="Volunteering" items={volunteering.map((v) => ({ a: v.role, b: v.org, c: v.date }))} />
        <MiniList title="Industrial training" items={training.map((t) => ({ a: t.title, b: t.org, c: t.date }))} />
        <MiniList title="Certifications" items={certifications.map((c) => ({ a: c.title, b: c.issuer, c: c.date }))} />
      </div>
    </Section>
  );
}
