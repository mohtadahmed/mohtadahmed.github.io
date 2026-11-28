import { Brain, Code2, Cpu, GraduationCap } from 'lucide-react';
import { profile, services } from '@/data/profile';
import Reveal from '@/components/Reveal';

const icons = { code: Code2, chip: Cpu, brain: Brain, teach: GraduationCap };

/** "What I do" cards on the left, introduction on the right. */
export default function About() {
  const [first, ...rest] = profile.name.split(' ');
  return (
    <section id="about" className="scroll-mt-16 bg-deep py-24 sm:py-32">
      <div className="container-wide grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="space-y-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={i * 70}>
                <a
                  href={s.link}
                  className="group relative block rounded-md bg-surface/60 p-7 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-surface"
                >
                  <Icon className="absolute right-7 top-7 h-4 w-4 text-accent" />
                  <h3 className={`font-mono text-lg transition-colors group-hover:text-accent ${i === 0 ? 'text-accent' : ''}`}>{s.title}</h3>
                  <p className="mt-2 max-w-sm font-mono text-xs leading-5 text-muted">{s.text}</p>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-subtle underline decoration-subtle/40 underline-offset-4">{s.meta}</p>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="lg:pt-2">
          <p className="font-mono text-[11px] text-subtle">Introduce</p>
          <h2 className="heading mt-5 text-3xl leading-snug sm:text-4xl">
            Hello! I’m {first}
            <br />
            {rest.join(' ')}
          </h2>
          <p className="mt-8 font-mono text-[15px] italic leading-7 text-fg/90">{profile.headline}.</p>
          <div className="mt-8 space-y-4 text-[15px] leading-7 text-muted">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
