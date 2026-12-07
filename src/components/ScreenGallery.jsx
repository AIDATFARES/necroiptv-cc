'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screens, screenSize } from '@/data/content';

/**
 * ONE horizontal strip of real player screenshots. It drifts slowly sideways,
 * pauses on hover, focus, touch and while the preview is open, and never moves
 * for visitors who prefer reduced motion. Click a card for the large preview.
 */
export default function ScreenGallery() {
  const stripRef = useRef(null);
  const dialogRef = useRef(null);
  const paused = useRef(false);
  const dir = useRef(1);
  const [running, setRunning] = useState(true);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const count = screens.length;
  const current = screens[index];
  const go = useCallback((d) => setIndex((i) => (i + d + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || !running) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    let last = performance.now();
    let acc = 0;
    const tick = (t) => {
      const dt = Math.min(t - last, 60);
      last = t;
      if (!paused.current && !open) {
        acc += (dt / 1000) * 38 * dir.current;
        const whole = Math.trunc(acc);
        if (whole !== 0) {
          el.scrollLeft += whole;
          acc -= whole;
        }
        const max = el.scrollWidth - el.clientWidth;
        if (el.scrollLeft >= max - 1) dir.current = -1;
        if (el.scrollLeft <= 0) dir.current = 1;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, open]);

  const scrollBy = (d) => {
    const el = stripRef.current;
    if (el) el.scrollBy({ left: d * Math.min(420, el.clientWidth * 0.8), behavior: 'smooth' });
  };
  const show = (i) => { setIndex(i); setOpen(true); };
  const hold = (v) => () => { paused.current = v; };

  return (
    <div className="strip">
      <div className="strip__bar">
        <button type="button" className="round-btn" onClick={() => setRunning((r) => !r)} aria-pressed={!running} aria-label={running ? 'Pause the automatic scrolling' : 'Play the automatic scrolling'}>
          <Icon name={running ? 'pause' : 'play'} />
        </button>
        <button type="button" className="round-btn" onClick={() => scrollBy(-1)} aria-label="Scroll screenshots left"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
        <button type="button" className="round-btn" onClick={() => scrollBy(1)} aria-label="Scroll screenshots right"><Icon name="arrow" /></button>
      </div>
      <ul
        className="strip__track"
        ref={stripRef}
        tabIndex={0}
        aria-label="Player screenshots, scroll sideways"
        onMouseEnter={hold(true)}
        onMouseLeave={hold(false)}
        onFocus={hold(true)}
        onBlur={hold(false)}
        onTouchStart={hold(true)}
        onTouchEnd={() => setTimeout(() => { paused.current = false; }, 2500)}
      >
        {screens.map((s, i) => {
          const [w, h] = screenSize(s.image);
          return (
            <li key={s.id} className="strip__card">
              <button type="button" onClick={() => show(i)} aria-label={`Preview screenshot: ${s.title}`}>
                <span className="strip__media">
                  <Image src={s.image} alt={`Necro IPTV player screenshot: ${s.title}`} width={w} height={h} sizes="360px" loading={i < 3 ? 'eager' : 'lazy'} unoptimized />
                  <span className="strip__tag">{s.tag}</span>
                </span>
                <span className="strip__body">
                  <span className="strip__title">{s.title}</span>
                  <span className="strip__cta">Click to preview →</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`Necro IPTV player screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong> — {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
            <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
          </figure>
        )}
      </dialog>
    </div>
  );
}
