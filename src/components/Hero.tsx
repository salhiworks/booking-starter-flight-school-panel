import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { ordered } from '../lib/services';
import { plainText } from '../lib/text';
import { useNextFlight } from '../lib/useNextFlight';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Instruments } from './Panel';
import { Photo } from './Photo';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

const SMALL = { key: '/photos/cockpit-tall-780.webp', media: '(orientation: portrait)', sizes: '100vw' };

/**
 * The first screen: the view from the left seat above, the instrument panel below. The switches choose a flight
 * and the four instruments turn to it: its length, its price, its next free start, and whether the hangar is open.
 */
export function Hero({ values, services, business, opening, onBook }: HeroProps) {
  const list = services.status === 'ready' ? ordered(services.data) : [];
  const [chosen, setChosen] = useState<string | null>(null);
  const service = list.find((s) => s.id === chosen) ?? list[0] ?? null;
  const next = useNextFlight(business, service);
  const step = (by: number) => {
    const i = list.findIndex((s) => s.id === service?.id);
    setChosen(list[(i + by + list.length) % list.length]?.id ?? null);
  };
  const title = plainText(values['hero.title']);
  const photo = values['hero.photo'];
  const lines = title.length > 24 ? 2 : 1;
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="view">
        {photo && <Photo className="view__photo" image={photo} sizes="max(100vw, 150vh)" priority small={SMALL} />}
        <h1 id="hero-title" className={`view__title${lines > 1 ? ' is-long' : ''}`} style={{ '--chars': Math.ceil(title.length / lines) } as CSSProperties}>
          <Emphasis text={values['hero.title']} />
        </h1>
        {values['hero.intro'] && <p className="view__intro">{values['hero.intro']}</p>}
      </div>
      <div className="panel">
        <Instruments business={business} opening={opening} service={service} longest={Math.max(0, ...list.map((s) => s.durationMinutes))} next={next} />
        <div className="stack">
          {list.length > 0 && (
            <fieldset className="switches">
              <legend>{values['hero.choose']}</legend>
              {list.map((s) => (
                <label className="switch" key={s.id}>
                  <input type="radio" name="panel-flight" value={s.id} checked={s.id === service?.id} onChange={() => setChosen(s.id)} />
                  <span className="switch__lamp" aria-hidden="true" />
                  <span className="switch__name">{s.name}</span>
                </label>
              ))}
            </fieldset>
          )}
          <div className="turn">
            <button type="button" className="turn__step" onClick={() => step(-1)} disabled={list.length < 2} aria-label="Previous flight">
              <Chevron />
            </button>
            <a className="btn btn--panel" href="#book" onClick={bookLink(onBook, service?.id)}>
              <span>Book {service ? service.name : 'a flight'}</span>
            </a>
            <button type="button" className="turn__step turn__step--next" onClick={() => step(1)} disabled={list.length < 2} aria-label="Next flight">
              <Chevron />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const Chevron = () => (
  <svg viewBox="0 0 12 20" width="12" height="20" aria-hidden="true" focusable="false">
    <path d="M10 2 2 10l8 8" fill="none" stroke="currentColor" strokeWidth="2.5" />
  </svg>
);
