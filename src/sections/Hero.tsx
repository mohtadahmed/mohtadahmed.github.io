import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { hero, profile, stats } from '@/data/profile';
import { DjangoMark, MqttMark, PiMark, PythonMark, ReactMark } from '@/components/TechIcons';

const bubbles = [
  { el: <PythonMark />, cls: 'right-[14%] top-[14%] h-16 w-16', delay: '0s' },
  { el: <ReactMark />, cls: 'left-[2%] top-[46%] h-[72px] w-[72px]', delay: '-1.5s' },
  { el: <PiMark />, cls: 'right-[-2%] bottom-[16%] h-24 w-24', delay: '-3s' },
  { el: <DjangoMark />, cls: 'left-[16%] top-[6%] h-14 w-14', delay: '-2s' },
  { el: <MqttMark />, cls: 'left-[10%] bottom-[8%] h-14 w-14', delay: '-4s' },
];

/** Types each line, pauses, erases it, then moves to the next. */
function useTyping(lines: readonly string[], speed = 55, pause = 1800) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const line = lines[i % lines.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === line) t = setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === '') {
      t = setTimeout(() => {
        setDeleting(false);
        setI((n) => n + 1);
      }, 300);
    } else {
      t = setTimeout(() => setText(deleting ? line.slice(0, text.length - 1) : line.slice(0, text.length + 1)), deleting ? speed / 2.5 : speed);
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, lines, speed, pause]);
  return text;
}

export default function Hero() {
  const typed = useTyping(hero.typed);
  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="container-wide grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-10">
        <div className="animate-fadeUp lg:pl-12">
          <span className="inline-block rounded-[3px] bg-accent px-2 py-1 font-mono text-[11px] font-medium text-bg">{hero.label}</span>
          <h1 className="heading mt-8 text-5xl leading-tight sm:text-6xl xl:text-[4rem]">{profile.name}</h1>

          {/* Typed lines, one at a time */}
          <p className="mt-5 min-h-[4rem] font-mono text-lg text-fg sm:min-h-[2rem] sm:text-xl" aria-label={hero.typed.join('. ')}>
            <span className="text-accent">&gt;</span> <span aria-hidden>{typed}</span>
            <span className="ml-0.5 inline-block h-5 w-2.5 translate-y-[3px] animate-blink bg-accent" aria-hidden />
          </p>

          <p className="heading mt-8 text-2xl leading-snug text-muted sm:text-3xl">
            {hero.title.map((line) => (
              <span key={line} className="block sm:whitespace-nowrap">
                {line}
              </span>
            ))}
          </p>
          <p className="mt-5 max-w-md font-mono text-[13px] leading-6 text-muted">{profile.tagline}</p>
          <Link to="/#contact" className="cta-link mt-10 inline-block">
            Let’s chat!
          </Link>

          <dl className="mt-16 flex flex-wrap gap-x-12 gap-y-6 lg:-ml-12">
            {stats.map((s) => (
              <div key={s.value + s.label.join()} className="flex items-center gap-3">
                <dt className="sr-only">{s.label.join(' ')}</dt>
                <dd className="font-mono text-4xl font-light">{s.value}</dd>
                <p className="font-mono text-[10px] uppercase leading-4 tracking-wider text-subtle">
                  {s.label[0]}
                  <br />
                  {s.label[1]}
                </p>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[460px] animate-fadeUp [animation-delay:150ms]">
          {/* soft disc behind the portrait */}
          <div className="absolute inset-[6%] rounded-full bg-surface/70" />
          <div className="absolute left-[8%] top-[4%] h-4 w-4 rounded-full bg-surface" />
          <div className="absolute right-[6%] top-[52%] h-2 w-2 animate-pulseDot rounded-full bg-accent" />

          {hero.cutout ? (
            <img src={hero.cutout} alt={profile.name} className="absolute inset-x-[8%] bottom-0 mx-auto max-h-[110%] object-contain" />
          ) : (
            <img
              src={profile.avatar}
              alt={profile.name}
              className="absolute inset-[14%] h-[72%] w-[72%] rounded-full object-cover shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)] grayscale-[25%]"
              fetchPriority="high"
            />
          )}

          {bubbles.map((b, i) => (
            <div
              key={i}
              className={`absolute ${b.cls} grid animate-float place-items-center rounded-full bg-surface shadow-[0_20px_40px_-15px_rgb(0_0_0/0.7)]`}
              style={{ animationDelay: b.delay }}
              aria-hidden
            >
              {b.el}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
