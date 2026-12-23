/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the hangar',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the instructor',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the hangar',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'local time at the hangar',
  /** One booking, singular and plural, and with its article. */
  booking: 'flight',
  bookings: 'flights',
  aBooking: 'a flight',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Flight', title: 'Choose a flight' },
    time: { label: 'Day & start', title: 'Choose a day and a start time' },
    details: { label: 'Your details', title: 'Your details' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid at the hangar, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, confirmed with you before anything begins',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'We call about loading before we confirm, and if the weather changes.',
  notesLabel: 'Anything we should know',
  notesHint: 'A first flight? A present? Please leave out weight, health and card details. We ask what we need by phone.',

  /** Buttons. */
  confirmButton: 'Confirm my flight',
  requestButton: 'Send my request',
  againButton: 'Book another flight',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while we check the airplane and the forecast',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the instructor',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(_serviceName: string, pending: boolean): string {
  return pending
    ? 'Until it’s confirmed, this is a request, not a confirmed start. On the day: flat shoes, sunglasses and a photo ID.'
    : 'On the day: flat shoes, sunglasses and a photo ID. We call you if the weather says no.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'full',
  picker: 'ledger',
};
