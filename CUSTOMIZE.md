# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this flight school website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Denver>
Spelling and currency: <e.g. en-US, USD>
What people can fly with you: <e.g. a discovery flight, a first lesson, a scenic hour>
Your airplane, in plain words: <e.g. a two-seat low-wing trainer>
Your field and its height above the sea: <e.g. a grass strip at 420 feet>
What you ask before a flight: <e.g. weight by phone, over 14, photo ID>
What you do when the weather is bad: <e.g. we call the evening before and offer the next free day>
The licence, approval and insurance details you must show: <e.g. the name of your authority and your approval number>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, above the switches, main button
   - The first hour: heading, on the ground, first moment, what happens, on the ground, second moment, what happens, take-off, what happens, at the top, what happens, the way down, what happens, landing, what happens, small print
   - Flights and prices: heading, text
   - Who does what: heading, left seat, what the visitor does, right seat, what the instructor does
   - Weather: heading, what you do when it says no, above the report, the report, the answer
   - Questions: heading, questions
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page claims no licence, certificate, approval, insurance, safety record, fleet, awards or years of flying, and it promises nothing about safety. Add what your aviation authority and your insurer require you to show, in your own words, before you publish.
- The weight limit, the age, the papers to bring and what happens in bad weather are example answers. Replace them with your own rules.
- The height line is a sketch for a field at 5,288 feet, and the page says so. Change it if your field or your route is different.
- The weather report is an example and is labelled as one. It is not live weather and must never be used to plan a flight.
- The form asks visitors to leave out weight, health and card details. You ask what you need by phone, which is why the phone number is required.
- Every price is paid at the hangar. The page never suggests paying online.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The switches, the strips and the booking window list every flight in the order of the dashboard. The first one is switched on when the page opens, so keep the flight most people want first. A line starting with “Good for” in the description is shown separately. The height line describes a one-hour discovery flight whatever you sell, so rewrite its six moments if yours is different.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Add the licence, approval and insurance information your authority and your insurer require. The website does not carry any.
- If your airplane is not a high-wing one, replace every aircraft picture, the side view on the height line too (`public/photos/airplane-*`): pilots notice.
- Set your field's height and your usual height in `src/lib/flightPath.ts`. The figures, the line and the labels follow.
- Rewrite the weather report in the Website tab with your own airport's code, and keep the word “example”.
- Keep the phone number required unless you have another way to ask about weight before you confirm.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.
