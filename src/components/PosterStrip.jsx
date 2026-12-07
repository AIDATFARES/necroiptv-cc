import Image from 'next/image';
import { posterImages } from '@/data/content';

/**
 * Two rows of small movie and series posters drifting sideways in opposite
 * directions (pure CSS). Pauses on hover. Decorative: the real library lives
 * inside the player app. Under reduced motion the rows stay still and can be
 * scrolled by hand.
 */
function Row({ items, reverse, label }) {
  const loop = [...items, ...items];
  return (
    <div className="posters__row" aria-hidden="true">
      <div className={`posters__track${reverse ? ' posters__track--rev' : ''}`}>
        {loop.map((src, i) => (
          <span className="posters__item" key={`${label}-${i}`}>
            <Image src={src} alt="" width={360} height={540} sizes="150px" loading="lazy" unoptimized />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function PosterStrip() {
  const a = posterImages.filter((_, i) => i % 2 === 0);
  const b = posterImages.filter((_, i) => i % 2 === 1);
  return (
    <div className="posters" role="img" aria-label="A moving strip of movie and series posters from the on-demand library">
      <Row items={a} label="a" />
      <Row items={b} reverse label="b" />
    </div>
  );
}
