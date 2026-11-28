import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import Reveal from './Reveal';

/** Full-width section with a mono heading and a small mono subtitle beside it. */
export default function Section({
  id,
  title,
  subtitle,
  action,
  deep,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  deep?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={clsx('scroll-mt-16 py-20 sm:py-28', deep && 'bg-deep')}>
      <div className="container-wide">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 sm:mb-16">
            <div className="flex flex-wrap items-baseline gap-x-10 gap-y-2">
              <h2 className="heading text-3xl sm:text-4xl">{title}</h2>
              {subtitle && <p className="font-mono text-xs text-subtle">{subtitle}</p>}
            </div>
            {action}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
