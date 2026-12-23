import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

export function Visit({ values, business, opening, onRetry }: VisitProps) {
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      <div className="visit__facts">
        <h2 id="visit-title">{values['visit.title']}</h2>
        <div className="visit__where">
          <Contact business={business} />
          {values['visit.note'] && <p className="visit__note">{values['visit.note']}</p>}
        </div>
        <div className="visit__when">
          <OpenStatus opening={opening} />
          <Hours business={business} opening={opening} onRetry={onRetry} />
        </div>
      </div>
    </section>
  );
}
