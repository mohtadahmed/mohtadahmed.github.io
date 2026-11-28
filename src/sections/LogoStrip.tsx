import { organizations } from '@/data/profile';
import Reveal from '@/components/Reveal';

/** Organisations I've worked with, studied at or been recognised by. */
export default function LogoStrip() {
  return (
    <section aria-label="Organisations" className="bg-deep pb-24">
      <div className="container-wide">
        <Reveal>
          <p className="mb-8 text-center font-mono text-[11px] text-subtle">Organisations I’ve worked, studied and volunteered with</p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {organizations.map((o) => (
              <li
                key={o.name}
                className="group flex h-16 items-center justify-center gap-3 rounded-md border border-line/50 px-3 text-center transition duration-300 hover:border-accent/40 hover:bg-surface/50"
              >
                {o.logo && (
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded bg-white p-0.5 opacity-80 transition group-hover:opacity-100">
                    <img src={o.logo} alt="" loading="lazy" className="max-h-8 max-w-8 object-contain" />
                  </span>
                )}
                <span className="font-mono text-[11px] uppercase leading-4 tracking-wider text-subtle transition-colors group-hover:text-fg">{o.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
