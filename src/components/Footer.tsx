import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import { profile } from '@/data/profile';
import SocialLinks from './SocialLinks';
import { navItems } from './nav';
import Reveal from './Reveal';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };
  const [first, ...rest] = profile.name.split(' ');

  return (
    <footer id="contact" className="scroll-mt-16 bg-deep">
      <div className="container-wide grid gap-14 py-24 sm:py-32 md:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <h2 className="heading text-3xl leading-snug sm:text-4xl">
            Let’s build something
            <br />
            useful together.
          </h2>
          <p className="heading mt-12 text-2xl sm:text-3xl">
            Start by{' '}
            <a href={`mailto:${profile.email}`} className="text-accent underline decoration-accent/50 decoration-2 underline-offset-8 transition hover:decoration-accent">
              saying hi
            </a>
          </p>
        </Reveal>
        <Reveal delay={100} className="space-y-10">
          <div>
            <p className="font-mono text-[11px] text-subtle">Information</p>
            <p className="mt-3 text-sm text-muted">{profile.location}</p>
            <div className="mt-2 flex items-center gap-2">
              <a href={`mailto:${profile.email}`} className="font-mono text-lg text-fg transition hover:text-accent">
                {profile.email}
              </a>
              <button onClick={copy} aria-label="Copy email address" className="grid h-8 w-8 place-items-center rounded-full text-subtle transition hover:bg-fg/5 hover:text-fg">
                {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-y-2 font-mono text-xs">
            {navItems
              .filter((n) => n.label !== 'Contact')
              .map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-muted transition hover:text-accent">
                    {n.label}
                  </Link>
                </li>
              ))}
          </ul>
        </Reveal>
      </div>
      <div className="border-t border-line">
        <div className="container-wide flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <div className="flex items-center gap-6">
            <span className="text-sm">
              <span className="font-semibold">{first}</span> <span className="font-light text-muted">{rest.join(' ')}</span>
            </span>
            <span className="font-mono text-[11px] text-subtle">© {new Date().getFullYear()} · All rights reserved</span>
          </div>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
