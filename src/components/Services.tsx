import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationSpoken, ordered, priceTerms, splitDescription } from '../lib/services';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The flights as flight progress strips: the paper strips a control tower keeps in a rack, one per aircraft,
 * ruled into fields. A strip that needs somebody is pushed out of line, so the one under the pointer or the
 * keyboard slides out. Names, lengths, prices and "Good for:" are the engine's own.
 */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  return (
    <section id="flights" className="strips" aria-labelledby="flights-title">
      <div className="strips__head">
        <h2 id="flights-title">{values['flights.title']}</h2>
        {values['flights.note'] && <p>{values['flights.note']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn't load the flights just now.</p>
        </Notice>
      )}
      {services.status === 'ready' && (
        <ul className="rack" role="list">
          {ordered(services.data).map((s) => {
            const { lead, goodFor } = splitDescription(s.description);
            const price = priceTerms(s, locale);
            return (
              <li key={s.id} className="strip">
                <div className="strip__name">
                  <h3>{s.name}</h3>
                  {goodFor && (
                    <p>
                      <span className="strip__field">Good for </span>
                      {goodFor[0].toLowerCase() + goodFor.slice(1)}
                    </p>
                  )}
                </div>
                <p className="strip__what">{lead}</p>
                <p className="strip__figure">
                  <span aria-hidden="true">
                    {s.durationMinutes}
                    <small>min</small>
                  </span>
                  <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                </p>
                <p className="strip__figure strip__figure--price">
                  {price.kind === 'from' && <small>from </small>}
                  {price.amount}
                </p>
                <a className="strip__book" href="#book" onClick={bookLink(onBook, s.id)}>
                  Book<span className="sr-only"> {s.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
