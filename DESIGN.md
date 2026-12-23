# Design: Panel

Cloudbase Flying, a fictional flight school in Boulder, Colorado. One airplane, one instructor, one person at the controls.

## The idea

You are already in the left seat. The first screen is the view a student has: posts, cowling, peaks turning orange, and an instrument panel in the shadow of the glareshield. The four instruments are the real booking facts of the flight that is switched on. Everything after it uses things that exist at an airfield: a height profile, flight progress strips, a weather report, two seats, a hangar with its door open.

People who fly will look at this. Every object must be right, or it has to go.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Signal orange | `#ff6b1a` (`--accent`, the owner's colour) | Book, the lit switch, the clock's hands, the slider. Deep blue text on it: 6:1 |
| Orange for text | `#b0440a` (`--accent-ink`) | Small orange text and focus on light paper |
| Night | `#0a2e5c` (`--night`) | The sky at height |
| Ink | `#0a2142` (`--ink`) | Text, header, the ground under the height line |
| Low sky | `#2f6fa8` (`--low`) | The sky near the ground, the holder on a flight strip |
| Panel | `#22262b` (`--dark`), `#131619` (`--darker`) | The panel, the prices, the booking summary, always with the crackle-paint tile |
| Strip | `#f8f7f1` (`--strip`) | The paper of a flight strip |
| Paper | `#f3f6f8` (`--paper`) | Page ground |
| Normal range | `#35b56a` (`--green`) | One use only: the arc of opening hours on the fourth instrument |

## Type

- **B612**, drawn for cockpit displays: headings at 700, reading text at 400, 16 to 18 px.
- **B612 Mono**: the weather report and the small units.
- **Saira Condensed**: figures only. Height, minutes, prices, instrument windows, never a sentence.

## Composition

1. **First screen**: the view, the headline across the sky on one line, the panel along the bottom. Phones: the view on top, instruments two by two, and a row to step through the flights.
2. **Your first hour**: height in very large figures, the line drawn over the ridges, six moments under it.
3. **Flights and prices**: strips in a rack. Name, what happens, minutes, price, Book.
4. **Who does what**: the two seats from behind, a column of text under each.
5. **Weather**: a report as printed, each group read in plain words, then the answer, which is no.
6. **Questions**, with two pictures that overlap at one corner.
7. **Book**: the hangar at dusk, type in its sky.
8. **Visit**, then the parked airplane with the last line in its sky.

## The instruments, exactly

- Drawn in SVG (`src/components/instruments/Dial.tsx`), never photographed. A picture would get the scales wrong.
- **Length**: 0 to 120 minutes over 270 degrees. A longer flight extends the scale.
- **Price**: read like an altimeter. The long hand turns once per 1,000, so each numeral is a hundred; the short hand turns once per 10,000. The window says it plainly.
- **Next free**: a clock with the next free start of the switched flight.
- **Hangar**: 24 hours, the green arc is today's opening time.
- Each one also carries its value as text in a window. The hands swing once when the page opens and again when a flight is switched.

## The signature: the height line

- `src/lib/flightPath.ts` holds one curve. The line, the airplane, its pitch, the figures and the colour of the sky all read from it.
- 5,288 feet is the field, about 8,500 the top. The wobble at the top is there because the visitor is flying.
- Scrolling flies it. So does the slider, which is a real range input: arrow keys, Page Up and Down, Home and End. It says "7,160 feet".
- On phones and tablets the sky stays in view while the six moments pass under it.

## Motion

The hands of the instruments, the airplane on its line, a strip pulled out of the rack under the pointer. Nothing loops, nothing fades up. With reduced motion the hands stand where they belong, and the airplane stands near the top of its line until the slider moves it.

## Keep it this way

- One orange thing per view should be the thing to press.
- No airline look: no tickets, no boarding passes, no departure boards, no globe, no paper plane.
- No registration letters on any aircraft, no badges, no certificates, no promise about safety.
- The headline and the last line need plain sky behind them. Replace those pictures only with pictures that have it.
- Corners are 3 px or square. No shadows except inside the instruments.

## Review rounds

1. **First screen.** The instruments floated on flat grey and looked like icons. Added the bezels, the screws, the paint and the placards under them, moved the windows above the hands, and let the photograph darken into the panel.
2. **The pictures.** Checked against the real aircraft type: a strut was missing on the far wing, a slot had appeared in the wing tip, the right-hand navigation light was red, and the fuel drain looked like a kitchen tap. All four corrected. One cockpit was thrown away.
3. **The whole page.** The slider was cut off by its own section. The height line ended short of the edge. Lists sat out of line. The figures of the height touched. On phones a level label ran into "feet above the sea".
4. **The booking window.** "Change flight" was dark on dark. The flights were a numbered list that belonged to no one: now they are the same strips as on the page, and the summary is the same panel. On phones a white gap sat between the title bar and the summary: closed.
5. **At the edges.** At 1024 pixels sideways the switches fell below the fold: the panel now stays in one row there. A long headline ran off the screen: it now takes two lines at its own size. On phones the slider hung over the next section. Short phones show two instruments, so Book is always in view.
6. **With the demo bar showing.** The first screen is a little shorter when the Live Demo bar is there, so it covers nothing.
