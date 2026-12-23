import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { ordered } from '../lib/services';
import { useNextFlight } from '../lib/useNextFlight';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The last invitation, in the dusk sky over the hangar: the headline is finished by the next start that is
 * really free. #book: every Book button lands here while online booking is off, so the id, #book-title and
 * <BookingFallback> stay.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const data = business.status === 'ready' ? business.data : null;
  const first = ready && services.status === 'ready' ? (ordered(services.data)[0] ?? null) : null;
  const next = useNextFlight(data, first).value;
  const photo = values['book.photo'];
  return (
    <section id="book" className="book" aria-labelledby="book-title">
      {photo && <Photo className="book__photo" image={photo} sizes="max(100vw, 178vh)" />}
      <div className="book__text">
        <h2 id="book-title">
          <Emphasis text={values['book.title']} />
        </h2>
        {next && data && (
          <p className="book__next">
            {formatDate(next.date, data.locale, { weekday: 'long', month: 'long', day: 'numeric' })}, {formatClockTime(next.slot.time, data.locale)}
          </p>
        )}
        {ready && data ? (
          <div className="book__go">
            <a className="btn btn--big" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            <p>
              {values['book.intro']} {lastStep(data.policies.autoConfirm).text}
            </p>
          </div>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
