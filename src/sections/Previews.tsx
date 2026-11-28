import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { posts } from '@/lib/blog';
import { gallery } from '@/data/gallery';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import PostRow from '@/components/PostRow';

const more = (to: string, label: string) => (
  <Link to={to} className="cta-link inline-flex items-center gap-1">
    {label} <ArrowRight className="h-3.5 w-3.5" />
  </Link>
);

export function Writing() {
  if (!posts.length) return null;
  return (
    <Section id="writing" title="Writing" subtitle="Notes, articles & thoughts" action={more('/blog', 'All posts')}>
      <div className="divide-y divide-line/60">
        {posts.slice(0, 3).map((p, i) => (
          <PostRow key={p.slug} post={p} delay={i * 50} />
        ))}
      </div>
    </Section>
  );
}

export function GalleryStrip() {
  const pics = gallery.slice(0, 5);
  if (!pics.length) return null;
  return (
    <Section id="gallery-preview" title="Through the lens" subtitle="Photography & moments" action={more('/gallery', 'Gallery')} deep>
      <Reveal>
        <div className="grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[180px] md:grid-cols-4">
          {pics.map((g, i) => (
            <Link
              key={g.src + i}
              to="/gallery"
              className={`group relative overflow-hidden rounded-md bg-surface ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
            >
              <img src={g.src} alt={g.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </Link>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
