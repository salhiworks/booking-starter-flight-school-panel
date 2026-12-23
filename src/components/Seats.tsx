import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';

/** Two seats, seen from the back of the cabin; under each one, the list of what its pilot does. */
export function Seats({ values }: { values: SiteValues }) {
  const photo = values['seats.photo'];
  const sides = [
    { title: values['seats.leftTitle'], lines: values['seats.left'] },
    { title: values['seats.rightTitle'], lines: values['seats.right'] },
  ];
  return (
    <section id="seats" className="seats" aria-labelledby="seats-title">
      {photo && <Photo className="seats__photo" image={photo} sizes="(max-width: 700px) 150vw, 100vw" />}
      <h2 id="seats-title">{values['seats.title']}</h2>
      <div className="seats__pair">
        {sides.map((side, i) => (
          <div className="seats__side" key={i}>
            <h3>{side.title}</h3>
            <ul role="list">
              {side.lines.map((l) => (
                <li key={l.text}>{l.text}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
