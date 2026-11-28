import { ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { products } from '@/data/profile';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';

export default function Products() {
  return (
    <Section id="products" title="Products" subtitle="Things I’ve built and run as a business">
      <div className="space-y-10">
        {products.map((p, i) => (
          <Reveal key={p.name}>
            <article className="grid overflow-hidden rounded-md bg-surface/60 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] lg:grid-cols-[1.1fr_1fr]">
              <div className={clsx('relative overflow-hidden bg-deep', i % 2 === 1 && 'lg:order-2')}>
                {p.image && (
                  <img src={p.image} alt={`${p.name} preview`} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]" />
                )}
              </div>
              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-mono text-2xl text-accent">{p.name}</h3>
                  <span
                    className={clsx(
                      'inline-flex items-center gap-1.5 rounded-[3px] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                      p.status === 'Live' ? 'bg-accent/15 text-accent' : 'bg-amber-400/15 text-amber-300',
                    )}
                  >
                    <span className={clsx('h-1.5 w-1.5 rounded-full', p.status === 'Live' ? 'animate-pulseDot bg-accent' : 'bg-amber-300')} />
                    {p.status}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-subtle">
                  {p.role} · {p.since}
                </p>
                <p className="mt-5 text-[15px] leading-7 text-muted">{p.summary}</p>

                {p.metrics && (
                  <div className="mt-6">
                    <dl className="flex flex-wrap gap-x-8 gap-y-3">
                      {p.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="sr-only">{m.label}</dt>
                          <dd className="font-mono text-3xl font-light">{m.value}</dd>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{m.label}</p>
                        </div>
                      ))}
                    </dl>
                    {p.metricsNote && <p className="mt-3 text-[11px] text-subtle">{p.metricsNote}</p>}
                  </div>
                )}

                {p.features && (
                  <ul className="mt-6 grid gap-x-6 gap-y-1.5 text-sm text-muted sm:grid-cols-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span className="font-mono text-accent">›</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                )}

                {p.deployments && (
                  <div className="mt-6 space-y-2 text-sm">
                    {p.deployments.map((d) => (
                      <p key={d.group}>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">{d.group}: </span>
                        <span className="text-muted">{d.items.join(' · ')}</span>
                      </p>
                    ))}
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  {p.stack && (
                    <div className="flex flex-wrap gap-1">
                      {p.stack.map((t) => (
                        <span key={t} className="chip-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="cta-link inline-flex items-center gap-1 normal-case">
                      Visit {p.url.replace(/^https?:\/\//, '')} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
