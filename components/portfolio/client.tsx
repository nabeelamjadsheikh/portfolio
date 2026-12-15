'use client';

import { useEffect, useRef, useState } from 'react';
import s from './home.module.css';

/** Live studio clock, scroll percentage and a progress line, all in one mono HUD. */
export function Hud({ city, tz }: { city: string; tz: string }) {
  const [time, setTime] = useState('--:--:--');
  const [pct, setPct] = useState(0);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        setPct(Math.round(p * 100));
        if (bar.current) bar.current.style.transform = `scaleY(${p})`;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearInterval(id);
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [tz]);

  return (
    <>
      <div className={s.hud}>
        <span className={s.hudL}><i aria-hidden /> index <b>{String(pct).padStart(3, '0')}</b></span>
        <span className={s.hudC}>{city} <b>{time}</b></span>
        <span className={s.hudR}>read <b>{String(pct).padStart(3, '0')}</b>%</span>
      </div>
      <div className={s.rail} aria-hidden>
        <span className={s.railTxt}>nabeelahmad.vercel.app</span>
        <span className={s.railLine}><span ref={bar} /></span>
        <span className={s.railTxt}>lhe · pk</span>
      </div>
    </>
  );
}

type P = { name: string; tagline: string; url: string; role: string; challenge: string; solution: string; result: string; tech: string[]; image: string };

/** Pick a project from the list; the panel beside it shows the screenshot and the detail. */
const CYCLE = 6000;

export function Console({ projects }: { projects: P[] }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const p = projects[i];

  // Autoplay while the block is on screen, until the visitor takes over or motion is reduced.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setAuto(false); return; }
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !visible) return;
    const id = setTimeout(() => setI((v) => (v + 1) % projects.length), CYCLE);
    return () => clearTimeout(id);
  }, [auto, visible, i, projects.length]);
  const pick = (k: number) => { setAuto(false); setI(k); };

  return (
    <div className={s.console} ref={root} style={{ ['--cycle' as string]: `${CYCLE}ms` }}>
      <ul className={s.list} role="tablist" aria-label="Projects">
        {projects.map((q, k) => (
          <li key={q.name}>
            <button
              role="tab"
              aria-selected={k === i}
              data-on={k === i}
              data-auto={auto && visible}
              onClick={() => pick(k)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && pick(k)}
              onFocus={() => pick(k)}
            >
              <span className={s.idx}>{String(k + 1).padStart(2, '0')}</span>
              <span className={s.pn}>{q.name}</span>
              <span className={s.pt}>{q.tagline}</span>
              <span className={s.arr} aria-hidden>→</span>
            </button>
          </li>
        ))}
      </ul>
      <div className={s.panel} role="tabpanel">
        <div className={s.frame}>
          <div className={s.chrome}><span /><span /><span /><em>{p.url.replace('https://', '')}</em></div>
          <div className={s.shots}>
            {projects.map((q, k) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={q.name} src={q.image} alt={k === i ? `${q.name} screenshot` : ''} data-on={k === i} loading="lazy" />
            ))}
          </div>
        </div>
        <div key={p.name} className={s.detail}>
          <p className={s.role}>{p.role}</p>
          <p className={s.sol}>{p.solution}</p>
          <p className={s.res}><b>Outcome</b> {p.result}</p>
          <ul className={s.tech}>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className={s.visit}>Open {p.name} ↗</a>
        </div>
      </div>
    </div>
  );
}
