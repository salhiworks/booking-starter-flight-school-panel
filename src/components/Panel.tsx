import { useId } from 'react';
import { formatClockTime, formatDate, localTimeLabel, weekdayOf } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import { WORDS } from '../content/words';
import { durationSpoken, priceLabel } from '../lib/services';
import type { NextFlight } from '../lib/useNextFlight';
import type { OpeningInfo } from '../lib/useOpening';
import { Arc, Dial, Hand, Numerals, Ticks, Window } from './instruments/Dial';

const minutesOf = (clock: string) => Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3, 5));
const REST = -135; // a tachometer's needle at zero: half past seven on the dial

/** Length: a tachometer. The scale ends at the longest flight on the list, so every flight fits. */
function Length({ service, longest }: { service: Service | null; longest: number }) {
  const max = Math.max(120, Math.ceil(longest / 30) * 30);
  const angle = (m: number) => REST + (m / max) * 270;
  const numeral = max > 180 ? 60 : 30;
  return (
    <Dial
      hands={<Hand kind="needle" live={service !== null} angle={angle(service?.durationMinutes ?? 0)} from={REST} peak={135} />}
      window={<Window text={service ? String(service.durationMinutes) : ''} />}
    >
      <Ticks from={REST} step={270 / (max / 5)} count={max / 5 + 1} length={13} width={3} />
      <Ticks from={REST} step={270 / (max / numeral)} count={max / numeral + 1} length={22} width={6} />
      <Numerals r={122} size={34} items={Array.from({ length: max / numeral + 1 }, (_, i) => ({ angle: angle(i * numeral), text: String(i * numeral) }))} />
    </Dial>
  );
}

/** Price: an altimeter. The long hand turns once per 1,000, the short hand once per 10,000. */
function Price({ service, locale }: { service: Service | null; locale: string }) {
  const amount = (service?.priceCents ?? 0) / 100;
  return (
    <Dial
      hands={
        <>
          <Hand kind="short" live={service !== null} angle={(amount / 10000) * 360} peak={120} />
          <Hand kind="long" live={service !== null} angle={(amount / 1000) * 360} />
        </>
      }
      window={<Window text={service ? priceLabel({ ...service, priceFrom: false }, locale) : ''} />}
    >
      <Ticks step={7.2} count={50} length={15} width={3} />
      <Ticks step={36} count={10} length={26} width={6} />
      <Numerals r={126} size={40} items={Array.from({ length: 10 }, (_, i) => ({ angle: i * 36, text: String(i) }))} />
    </Dial>
  );
}

/** The next free start: the panel clock. */
function Next({ next, locale }: { next: NextFlight; locale: string }) {
  const minutes = next.value ? minutesOf(next.value.slot.time) : 0;
  const live = next.value !== null;
  return (
    <Dial
      hands={
        <>
          <Hand kind="short" accent live={live} angle={((minutes % 720) / 720) * 360} />
          <Hand kind="long" accent live={live} angle={((minutes % 60) / 60) * 360} peak={720} />
        </>
      }
      window={<Window text={next.value ? formatClockTime(next.value.slot.time, locale) : next.state === 'ready' ? 'Ask us' : ''} />}
    >
      <Ticks step={6} count={60} length={10} width={3} />
      <Ticks step={30} count={12} length={22} width={6} />
      <Numerals r={132} items={Array.from({ length: 12 }, (_, i) => ({ angle: i * 30, text: String(i || 12) }))} />
    </Dial>
  );
}

/** Minutes since midnight at the airport. The page re-renders when the opening status does, which moves the hand. */
const minutesNow = (timezone: string): number => minutesOf(localTimeLabel(Date.now(), timezone));

/** Opening hours: a 24-hour dial. The green arc is today's hours, the hand is the time at the airport now. */
function Open({ business, opening }: { business: Business | null; opening: OpeningInfo }) {
  const { status, today, changes } = opening;
  const now = business ? minutesNow(business.timezone) : 0;
  const usual = today !== null && !changes.some((c) => c.date === today);
  const hours = usual && business ? business.openingHours.filter((h) => h.weekday === weekdayOf(today)) : [];
  const angle = (m: number) => (m / 1440) * 360;
  return (
    <Dial
      hands={<Hand kind="needle" live={status !== null} angle={angle(now)} />}
      window={<Window text={status ? (status.open ? 'Open' : 'Closed') : ''} />}
    >
      {hours.map((h) => (
        <Arc key={h.start} from={angle(minutesOf(h.start))} to={angle(minutesOf(h.end))} />
      ))}
      <Ticks step={15} count={24} length={12} width={3} />
      <Ticks step={45} count={8} length={22} width={6} />
      <Numerals r={128} size={32} items={[24, 3, 6, 9, 12, 15, 18, 21].map((h) => ({ angle: (h % 24) * 15, text: String(h) }))} />
    </Dial>
  );
}

interface PanelProps {
  business: Business | null;
  opening: OpeningInfo;
  service: Service | null;
  longest: number;
  next: NextFlight;
}

/** Four instruments that show true things about the chosen flight, each with its reading as text. */
export function Instruments({ business, opening, service, longest, next }: PanelProps) {
  const id = useId();
  const locale = business?.locale ?? 'en-US';
  const start = next.value;
  const [, hangar = null] = opening.status?.text.split(' · ') ?? [];
  return (
    <div className="gauges" role="group" aria-labelledby={id}>
      <p id={id} className="sr-only" aria-live="polite">
        {service ? `The instruments show: ${service.name}` : 'Instruments'}
      </p>
      <div className="gauge">
        <Length service={service} longest={longest} />
        <Placard label={WORDS.lengthLabel} detail="minutes" spoken={service && `${WORDS.lengthLabel}: ${durationSpoken(service.durationMinutes)}`} />
      </div>
      <div className="gauge">
        <Price service={service} locale={locale} />
        <Placard label={WORDS.priceLabel} detail={service?.priceFrom ? 'from' : service?.currency} spoken={service && `${WORDS.priceLabel}: ${priceLabel(service, locale)}`} />
      </div>
      <div className="gauge gauge--next">
        <Next next={next} locale={locale} />
        <Placard
          label="Next free"
          detail={start && formatDate(start.date, locale, { weekday: 'short', month: 'short', day: 'numeric' })}
          spoken={
            start
              ? `Next free start: ${formatDate(start.date, locale, { weekday: 'long', month: 'long', day: 'numeric' })}, ${formatClockTime(start.slot.time, locale)}`
              : next.state === 'ready' && 'Next free start: ask us'
          }
        />
      </div>
      <div className="gauge">
        <Open business={business} opening={opening} />
        <Placard label="Hangar" detail={hangar} spoken={opening.status?.text} />
      </div>
    </div>
  );
}

/** The engraved plate under an instrument, for the eyes; the whole reading as a sentence, for everyone else. */
function Placard({ label, detail, spoken }: { label: string; detail?: string | null; spoken?: string | false | null }) {
  return (
    <>
      <p className="placard" aria-hidden="true">
        <b>{label}</b>
        {detail && <span> {detail}</span>}
      </p>
      {spoken && <p className="sr-only">{spoken}</p>}
    </>
  );
}
