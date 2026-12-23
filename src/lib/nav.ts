/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#hour', label: 'Your first hour' },
  { href: '#flights', label: 'Flights and prices' },
  { href: '#seats', label: 'Who does what', header: false },
  { href: '#weather', label: 'Weather' },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Find us' },
];
