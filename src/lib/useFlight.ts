import { useCallback, useEffect, useRef } from 'react';
import { MOMENTS, feetAt, heightOf, pitchAt, FIELD, TOP } from './flightPath';

/**
 * Moves the airplane along the height line: with the page as it scrolls, or by the slider (a real
 * <input type="range">, so it also answers the keyboard). Whichever was used last leads. Only transforms,
 * opacity and one number change; without motion the airplane simply stands where it was put.
 */
export function useFlight(locale: string) {
  const root = useRef<HTMLElement>(null);
  const now = useRef(36);
  const target = useRef(36);
  const frame = useRef(0);

  const paint = useCallback(
    (minute: number) => {
      const el = root.current;
      if (!el) return;
      const feet = feetAt(minute);
      el.style.setProperty('--x', String(minute / 60));
      el.style.setProperty('--y', String(heightOf(feet)));
      el.style.setProperty('--pitch', `${(-pitchAt(minute) * 11).toFixed(2)}deg`);
      el.style.setProperty('--air', Math.max(0, Math.min(1, (feet - FIELD) / 500)).toFixed(3));
      el.style.setProperty('--deep', Math.max(0, Math.min(1, (feet - FIELD) / (TOP - FIELD))).toFixed(3));
      const rounded = minute > 22 && minute < 52 ? Math.round(feet / 10) * 10 : FIELD;
      const digits = el.querySelector('[data-feet]');
      if (digits) digits.textContent = rounded.toLocaleString(locale);
      const slider = el.querySelector<HTMLInputElement>('input[type=range]');
      if (slider) {
        slider.value = minute.toFixed(1);
        slider.setAttribute('aria-valuetext', `${rounded.toLocaleString(locale)} feet`);
      }
      const at = MOMENTS.reduce((found: number, m, i) => (minute >= m - 0.5 ? i : found), 0);
      el.querySelectorAll('[data-moment]').forEach((item, i) => item.toggleAttribute('data-now', i === at));
    },
    [locale],
  );

  const go = useCallback(
    (minute: number, jump = false) => {
      target.current = Math.max(0, Math.min(60, minute));
      if (jump || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        now.current = target.current;
        paint(now.current);
        return;
      }
      if (frame.current) return;
      const fly = () => {
        const rest = target.current - now.current;
        now.current += Math.abs(rest) < 0.03 ? rest : rest * 0.16;
        paint(now.current);
        frame.current = now.current === target.current ? 0 : requestAnimationFrame(fly);
      };
      frame.current = requestAnimationFrame(fly);
    },
    [paint],
  );

  useEffect(() => {
    paint(now.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let queued = 0;
    const read = () => {
      queued = 0;
      const el = root.current;
      if (!el) return;
      const vh = window.innerHeight;
      const steps = el.querySelector<HTMLElement>('[data-steps]');
      const stacked = steps && getComputedStyle(steps).getPropertyValue('--stacked').trim() === '1';
      if (stacked) {
        // Phones: the moment at the reading line leads.
        const line = vh * 0.68;
        const items = [...steps.children].map((c) => c.getBoundingClientRect());
        if (items[0].top > vh || items[items.length - 1].bottom < 0) return;
        let minute = 0;
        items.forEach((r, i) => {
          if (line < r.top) return;
          const next = MOMENTS[i + 1] ?? 60;
          minute = MOMENTS[i] + Math.min(1, (line - r.top) / r.height) * (next - MOMENTS[i]);
        });
        go(minute);
      } else {
        const r = el.getBoundingClientRect();
        if (r.top > vh || r.bottom < 0) return;
        go((1 - (r.top + r.height * 0.42) / (vh * 1.05)) * 74 - 2);
      }
    };
    const onScroll = () => {
      if (!queued) queued = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (queued) cancelAnimationFrame(queued);
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [go, paint]);

  return { root, steer: (minute: number) => go(minute, true) };
}
