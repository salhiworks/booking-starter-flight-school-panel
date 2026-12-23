import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';

/** An airport weather report, read group by group, and what happens to a booking when the answer is no. */
export function Weather({ values }: { values: SiteValues }) {
  const photo = values['weather.photo'];
  return (
    <section id="weather" className="weather" aria-labelledby="weather-title">
      <div className="weather__text">
        <h2 id="weather-title">{values['weather.title']}</h2>
        <p className="weather__lead">{values['weather.text']}</p>
        {values['weather.example'] && <p className="weather__example">{values['weather.example']}</p>}
        <dl className="report">
          {values['weather.report'].map((g) => (
            <div className="report__group" key={g.code}>
              <dt>{g.code}</dt>
              <dd>{g.meaning}</dd>
            </div>
          ))}
        </dl>
        {values['weather.verdict'] && <p className="weather__verdict">{values['weather.verdict']}</p>}
      </div>
      {photo && <Photo className="weather__photo" image={photo} sizes="(max-width: 899px) 100vw, 46vw" />}
    </section>
  );
}
