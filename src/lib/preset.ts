import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one flight in one aircraft, for one guest pilot in the left seat, with one instructor.
 */
export const sitePreset = {
  id: 'flight-school',
  label: 'Flight School',
  terminology: { customer: 'guest pilot', customers: 'guest pilots', booking: 'flight', bookings: 'flights' },
  previewBusiness: {
    name: 'Cloudbase Flying',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(303) 555-0190', address: 'Hangar 4, 3300 Airport Road, Boulder, CO' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: true,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 2, start: '07:00', end: '17:00' },
    { weekday: 3, start: '07:00', end: '17:00' },
    { weekday: 4, start: '07:00', end: '17:00' },
    { weekday: 5, start: '07:00', end: '17:00' },
    { weekday: 6, start: '06:30', end: '17:00' },
    { weekday: 7, start: '06:30', end: '13:00' },
  ],
  services: [
    {
      name: 'Discovery Flight',
      description: 'A walk around the aircraft, a climb along the foothills, and most of the time in the air with your hands on the controls. Good for: a first flight, or a present',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 18900,
      priceFrom: false,
    },
    {
      name: 'Sunrise Flight',
      description: 'Pick the first start of the day. The air is usually at its smoothest, and the peaks turn orange before the plains do. Good for: early risers and photographers',
      durationMinutes: 75,
      bufferAfterMinutes: 30,
      priceCents: 23900,
      priceFrom: false,
    },
    {
      name: 'Mountain Edge Flight',
      description: 'North along the snow line toward Longs Peak and back over the lakes, with time for a few real turns. Good for: people who have flown with us once',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 28900,
      priceFrom: false,
    },
    {
      name: 'First Training Lesson',
      description: 'A briefing at the whiteboard, then climbs, descents and turns, flown by you and talked through afterwards. Good for: anyone thinking about a license',
      durationMinutes: 120,
      bufferAfterMinutes: 30,
      priceCents: 32900,
      priceFrom: false,
    },
    {
      name: 'Ground Briefing',
      description: 'No flying. Sit in the aircraft, learn what each instrument is for and ask everything. Good for: nervous flyers and the plain curious',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 6000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
