import { useEffect, useState } from 'react';
import { addDays, nextAvailableDay, todayInTimeZone } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import { engine } from './engine';
import type { NextTime } from './useNextTime';

export type NextFlight = { state: 'loading'; value: null } | { state: 'ready'; value: NextTime | null };

const LOADING: NextFlight = { state: 'loading', value: null };

/**
 * useNextTime for a panel where the visitor turns from one flight to another: it says whether it is still asking,
 * and remembers what the engine answered for each flight (for this visit), so turning back is instant.
 */
export function useNextFlight(business: Business | null, service: Service | null, days = 28): NextFlight {
  const [known, setKnown] = useState<Readonly<Record<string, NextTime | null>>>({});
  const open = business?.policies.onlineBookingEnabled ? business : null;
  const today = open ? todayInTimeZone(open.timezone) : null;
  const id = service?.id ?? null;
  const key = today && id ? `${id}:${today}` : null;
  const asked = key !== null && key in known;

  useEffect(() => {
    if (!key || !id || !today || asked) return;
    let alive = true;
    const save = (value: NextTime | null) => alive && setKnown((k) => ({ ...k, [key]: value }));
    void engine
      .getAvailability({ serviceId: id, from: today, to: addDays(today, days) })
      .then((result) => {
        const day = result.ok ? nextAvailableDay(result.data.days) : null;
        save(day && day.slots[0] ? { date: day.date, slot: day.slots[0] } : null);
      })
      .catch(() => save(null));
    return () => {
      alive = false;
    };
  }, [key, id, today, asked, days]);

  if (business && !open) return { state: 'ready', value: null };
  return asked ? { state: 'ready', value: known[key] } : LOADING;
}
