import type { CSSProperties } from 'react';
import type { Service } from '@profitstudio/booking-engine';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import { FIELD, LEVELS, MOMENTS, farLine, feetAt, flightLine, groundLine, heightOf } from '../lib/flightPath';
import type { SiteValues } from '../lib/content';
import { useFlight } from '../lib/useFlight';

const W = 1200;
const H = 440;
const LINE = flightLine(W, H);
const GROUND = groundLine(W, H);
const FAR = farLine(W, H);
const PLANE = PHOTO_VARIANTS['/photos/airplane-480.webp'];

/**
 * The first hour as its height line: the runway, the climb, the part where the visitor flies, and home.
 * The sky deepens and the big number turns as the airplane climbs (src/lib/useFlight.ts). `service` is the
 * flight the line describes; the minutes under the line come from its real length.
 */
export function Hour({ values, service, locale }: { values: SiteValues; service: Service | null; locale: string }) {
  const { root, steer } = useFlight(locale);
  const minute = (m: number) => (service ? Math.round((m / 60) * service.durationMinutes) : null);
  const steps = ([1, 2, 3, 4, 5, 6] as const).map((n) => ({ title: values[`hour.${n}.title`], text: values[`hour.${n}.text`] }));
  return (
    <section id="hour" className="hour" aria-labelledby="hour-title" ref={root}>
      <div className="hour__sky">
        <div className="hour__deep" aria-hidden="true" />
        <h2 id="hour-title" className="hour__title">
          {values['hour.title']}
        </h2>
        <p className="hour__feet" aria-hidden="true">
          <span className="hour__digits" data-feet="">
            {FIELD.toLocaleString(locale)}
          </span>
          <span className="hour__unit">feet above the sea</span>
        </p>
        <div className="hour__chart">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path className="hour__far" d={FAR} />
            {LEVELS.map((l) => (
              <path key={l} className="hour__level" d={`M${W * 0.42} ${(1 - heightOf(l)) * H}H${W}`} vectorEffect="non-scaling-stroke" />
            ))}
            <path className="hour__line" d={LINE} vectorEffect="non-scaling-stroke" />
            <path className="hour__ground" d={GROUND} />
          </svg>
          {LEVELS.map((l) => (
            <span key={l} className="hour__mark" style={{ '--at': heightOf(l) } as CSSProperties} aria-hidden="true">
              {l.toLocaleString(locale)}
            </span>
          ))}
          <div className="hour__plane" aria-hidden="true">
            {PLANE && (
              <picture>
                <source type="image/avif" srcSet={PLANE.avif} sizes="220px" />
                <img src="/photos/airplane-480.webp" srcSet={PLANE.webp} sizes="220px" alt="" width={PLANE.width} height={PLANE.height} loading="lazy" decoding="async" />
              </picture>
            )}
          </div>
          <input
            className="hour__slider"
            type="range"
            min="0"
            max="60"
            step="0.5"
            defaultValue="36"
            aria-label="Move the airplane along the flight"
            onChange={(e) => steer(Number(e.target.value))}
          />
        </div>
      </div>
      <ol className="hour__steps" role="list" data-steps="">
        {steps.map((s, i) => (
          <li key={MOMENTS[i]} className="hour__step" data-moment="" style={{ '--h': heightOf(feetAt(MOMENTS[i])) } as CSSProperties}>
            {service && <span className="hour__minute">{minute(MOMENTS[i])} min</span>}
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      {values['hour.note'] && <p className="hour__note">{values['hour.note']}</p>}
    </section>
  );
}
