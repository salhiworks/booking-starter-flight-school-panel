import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Cloudbase', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header. It sits on dark blue, so use a light version.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'Buttons, switches and the clock’s hands. Text on it is chosen for you.', default: '#ff6b1a' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The view from the left seat, and the instrument panel under it. The instruments read your services, prices and hours by themselves.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: 'Up to 24 letters stay on one line across the sky.', default: 'Take the left seat.', maxLength: 80, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'You fly a small airplane along the Front Range. An instructor sits beside you.', maxLength: 180 },
        { type: 'text', id: 'hero.choose', label: 'Above the switches', default: 'Choose a flight', maxLength: 32, required: true },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Shown in the header. Keep the word “Book”.', default: 'Book a flight', maxLength: 28, required: true },
        { type: 'image', id: 'hero.photo', label: 'The view', help: 'A wide picture taken from the left seat. Keep the upper half plain sky: the headline is printed there.', default: { src: '/photos/cockpit-1440.webp', alt: 'The view over the nose of a small airplane at dawn: dark foothills, and snowy peaks just turning orange', width: 1440, height: 617 }, aspectRatio: 2.33 },
      ],
    },
    {
      id: 'hour',
      label: 'The first hour',
      description: 'Six moments along the height line of a first flight. The line itself is drawn for you.',
      fields: [
        { type: 'text', id: 'hour.title', label: 'Heading', default: 'Your first hour', maxLength: 40, required: true },
        { type: 'text', id: 'hour.1.title', label: 'On the ground, first moment', default: 'Meet at the hangar', maxLength: 32, required: true },
        { type: 'longText', id: 'hour.1.text', label: 'What happens', default: 'A look at the map, and at what the wind is doing today.', maxLength: 120, rows: 2 },
        { type: 'text', id: 'hour.2.title', label: 'On the ground, second moment', default: 'Walk around it', maxLength: 32, required: true },
        { type: 'longText', id: 'hour.2.text', label: 'What happens', default: 'You check the fuel for water and move the rudder by hand.', maxLength: 120, rows: 2 },
        { type: 'text', id: 'hour.3.title', label: 'Take-off', default: 'Take-off', maxLength: 32, required: true },
        { type: 'longText', id: 'hour.3.text', label: 'What happens', default: 'Your instructor flies it. Rest your hands on the controls and feel it lift.', maxLength: 120, rows: 2 },
        { type: 'text', id: 'hour.4.title', label: 'At the top', default: 'You have the controls', maxLength: 32, required: true },
        { type: 'longText', id: 'hour.4.text', label: 'What happens', default: 'The line wobbles here because it’s you flying.', maxLength: 120, rows: 2 },
        { type: 'text', id: 'hour.5.title', label: 'The way down', default: 'Turn for home', maxLength: 32, required: true },
        { type: 'longText', id: 'hour.5.text', label: 'What happens', default: 'Power back, nose down a little. Try to spot the runway.', maxLength: 120, rows: 2 },
        { type: 'text', id: 'hour.6.title', label: 'Landing', default: 'Wheels down', maxLength: 32, required: true },
        { type: 'longText', id: 'hour.6.text', label: 'What happens', default: 'The instructor lands. Then you ask everything else.', maxLength: 120, rows: 2 },
        { type: 'text', id: 'hour.note', label: 'Small print', default: 'A sketch of a typical Discovery Flight. Weather and traffic decide the real one.', maxLength: 140 },
      ],
    },
    {
      id: 'flights',
      label: 'Flights and prices',
      description: 'The heading and a line under it. The flights themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'flights.title', label: 'Heading', default: 'Flights and prices', maxLength: 48, required: true },
        { type: 'longText', id: 'flights.note', label: 'Text', default: 'The price is for the airplane and the instructor, with one of you flying. You pay at the hangar on the day.', maxLength: 200 },
      ],
    },
    {
      id: 'seats',
      label: 'Who does what',
      description: 'Two seats, side by side: the left column belongs to the visitor, the right one to the instructor.',
      fields: [
        { type: 'text', id: 'seats.title', label: 'Heading', default: 'Two seats, two sets of controls', maxLength: 60, required: true },
        { type: 'text', id: 'seats.leftTitle', label: 'Left seat', default: 'You', maxLength: 20, required: true },
        {
          type: 'list', id: 'seats.left', label: 'What the visitor does', itemLabel: 'Line', maxItems: 5,
          fields: [{ type: 'text', id: 'text', label: 'Line', default: '', maxLength: 60, required: true }],
          default: [{ text: 'Steer on the ground, with your feet' }, { text: 'Hold it level' }, { text: 'Turn toward the peaks, then away' }, { text: 'Say when you’d rather just look' }],
        },
        { type: 'text', id: 'seats.rightTitle', label: 'Right seat', default: 'Your instructor', maxLength: 20, required: true },
        {
          type: 'list', id: 'seats.right', label: 'What the instructor does', itemLabel: 'Line', maxItems: 5,
          fields: [{ type: 'text', id: 'text', label: 'Line', default: '', maxLength: 60, required: true }],
          default: [{ text: 'Flies the take-off and the landing' }, { text: 'Talks on the radio' }, { text: 'Watches the sky, the wind and the clock' }, { text: 'Can take over at any moment' }],
        },
        { type: 'image', id: 'seats.photo', label: 'Picture of the two seats', default: { src: '/photos/seats-1440.webp', alt: 'The two front seats of a small airplane, a headset resting on each', width: 1440, height: 617 }, aspectRatio: 2.33 },
      ],
    },
    {
      id: 'weather',
      label: 'Weather',
      description: 'An airport weather report, explained line by line, and what happens to a booking when the answer is no.',
      fields: [
        { type: 'text', id: 'weather.title', label: 'Heading', default: 'The weather gets a vote', maxLength: 48, required: true },
        { type: 'longText', id: 'weather.text', label: 'What you do when it says no', default: 'If it says no, we call you and find another day together. Nothing was paid, so nothing has to be paid back.', maxLength: 240 },
        { type: 'text', id: 'weather.example', label: 'Above the report', default: 'A real report looks like this. It’s an example, and here is how we would read it.', maxLength: 120 },
        {
          type: 'list', id: 'weather.report', label: 'The report', itemLabel: 'Group', maxItems: 9,
          fields: [
            { type: 'text', id: 'code', label: 'As printed', default: '', maxLength: 14, required: true },
            { type: 'text', id: 'meaning', label: 'In plain words', default: '', maxLength: 90, required: true },
          ],
          default: [
            { code: 'KBJC', meaning: 'The next airport south of us' },
            { code: '211345Z', meaning: 'On the 21st at 13:45 UTC, which is 6:45 AM here' },
            { code: '28014G24KT', meaning: 'Wind from the west, 14 knots, gusting to 24' },
            { code: '10SM', meaning: 'You can see ten miles or more' },
            { code: 'FEW120', meaning: 'A few clouds, 12,000 feet up' },
            { code: 'M02/M11', meaning: 'Two below zero Celsius, and dry' },
            { code: 'A2998', meaning: 'What we dial into the altimeter' },
          ],
        },
        { type: 'text', id: 'weather.verdict', label: 'The answer', default: 'Lovely to look at. Too gusty for a first flight.', maxLength: 90 },
        { type: 'image', id: 'weather.photo', label: 'Picture', default: { src: '/photos/wing-1000.webp', alt: 'Looking out along the wing and its strut, with snow starting on the ridges below', width: 1000, height: 1333 }, aspectRatio: 0.75 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', default: 'Ask before you book', maxLength: 60, required: true },
        {
          type: 'list', id: 'questions.items', label: 'Questions', itemLabel: 'Question', maxItems: 10,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 360, rows: 4 },
          ],
          default: [
            { question: 'Is there a weight limit?', answer: 'Yes. A small airplane is loaded by weight, so we ask on the phone before we confirm. Please leave it out of the booking note.' },
            { question: 'How old do you have to be?', answer: 'Call us about anyone under 18. We like to talk it through with a parent first.' },
            { question: 'Which papers do I bring?', answer: 'A photo ID for a flight. If you want to go on and train, ask us what you’ll need before your first lesson.' },
            { question: 'It’s a present. How does that work?', answer: 'Book it under your own name, on a day you can talk them into. If the day has to move, call us.' },
            { question: 'When is sunrise?', answer: 'It moves all year. For a Sunrise Flight, pick the first start of the day and we agree the exact minute when we confirm.' },
            { question: 'What if I don’t like it?', answer: 'Say so. We turn around and land. Nobody minds.' },
          ],
        },
        { type: 'image', id: 'questions.photo', label: 'Picture', default: { src: '/photos/fuel-800.webp', alt: 'Someone holding a clear fuel tester up to the light under the wing before a flight', width: 800, height: 1000 }, aspectRatio: 0.8 },
        { type: 'image', id: 'questions.throttle', label: 'Small picture', default: { src: '/photos/throttle-800.webp', alt: 'A hand on the black throttle knob, the red mixture knob beside it', width: 800, height: 533 }, aspectRatio: 1.5 },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The last invitation, over the hangar at dusk. The heading is also the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', default: 'The left seat is free', maxLength: 40, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Pick a flight and a start time. We look at the airplane and the forecast, then confirm.', maxLength: 200 },
        { type: 'image', id: 'book.photo', label: 'Picture', help: 'Keep the upper part dark and quiet: the heading is printed there.', default: { src: '/photos/hangar-1440.webp', alt: 'A hangar at dusk with its door open, warm light on a small high-wing airplane inside', width: 1440, height: 810 }, aspectRatio: 1.78 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', default: 'Find Hangar 4', maxLength: 48, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'Park beside the hangar, not in front of it. Airplanes have right of way.', maxLength: 260 },
        { type: 'image', id: 'visit.photo', label: 'Picture at the foot of the page', help: 'Keep the upper half plain sky: the last line is printed there.', default: { src: '/photos/apron-1440.webp', alt: 'A white high-wing training airplane parked on the apron in morning light, foothills behind', width: 1440, height: 960 }, aspectRatio: 1.5 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', help: 'Printed large in the sky of the last picture. Keep it to 14 letters.', default: 'Blue side up.', maxLength: 40 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Cloudbase Flying · Discovery flights and first lessons, Boulder', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'Fly a small airplane over Boulder with an instructor beside you. See every flight with its length and price, and request a start time online.', maxLength: 170, required: true },
      ],
    },
  ],
});
