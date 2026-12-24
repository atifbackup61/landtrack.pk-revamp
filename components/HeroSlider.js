'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import { HERO_SLIDES, SITE } from '@/lib/site';

// All four slides are in the HTML (crawlable); only slide 1 uses the H1.
export default function HeroSlider() {
  const [i, setI] = useState(0);
  const paused = useRef(false);
  const n = HERO_SLIDES.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => !paused.current && setI((x) => (x + 1) % n), 6500);
    return () => clearInterval(t);
  }, [n]);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="LandTrack.pk services"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className="container hero__stage">
        {HERO_SLIDES.map((s, idx) => {
          const Heading = idx === 0 ? 'h1' : 'p';
          return (
            <div
              key={s.headline}
              className={`hero__slide${idx === i ? ' is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${n}`}
              aria-hidden={idx !== i}
            >
              <div>
                <Heading className="hero__title">{s.headline}</Heading>
                <p className="hero__text">{s.text}</p>
                {s.cta2 ? (
                  <div className="btn-row">
                    <a className="btn btn--orange" href={s.cta[1]} tabIndex={idx === i ? 0 : -1}>{s.cta[0]}</a>
                    <Link className="btn btn--outline-orange" href={s.cta2[1]} tabIndex={idx === i ? 0 : -1}>{s.cta2[0]}</Link>
                  </div>
                ) : (
                  <div className="btn-row">
                    <Link className="btn btn--outline-orange" href={s.cta[1]} tabIndex={idx === i ? 0 : -1}>{s.cta[0]}</Link>
                    <a className="btn btn--orange" href={SITE.phoneHref} tabIndex={idx === i ? 0 : -1}>Call now</a>
                  </div>
                )}
                {s.trust && <p className="hero__trust">{s.trust}</p>}
              </div>
              <img className="hero__art" src={`/images/${s.img}`} alt={s.alt} width="380" height="380" loading={idx === 0 ? 'eager' : 'lazy'} fetchPriority={idx === 0 ? 'high' : undefined} />
            </div>
          );
        })}
        <div className="hero__controls">
          <button type="button" className="hero__arrow" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous slide"><Icon name="left" /></button>
          <div className="hero__dots">
            {HERO_SLIDES.map((s, idx) => (
              <button key={idx} type="button" className={idx === i ? 'is-active' : ''} onClick={() => setI(idx)} aria-label={`Show slide ${idx + 1}: ${s.headline}`} aria-current={idx === i} />
            ))}
          </div>
          <button type="button" className="hero__arrow" onClick={() => setI((i + 1) % n)} aria-label="Next slide"><Icon name="right" /></button>
        </div>
      </div>
    </section>
  );
}
