import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';

export function Questions({ values }: { values: SiteValues }) {
  const photo = values['questions.photo'];
  const throttle = values['questions.throttle'];
  return (
    <section id="questions" className="questions" aria-labelledby="questions-title">
      <h2 id="questions-title">{values['questions.title']}</h2>
      {photo && <Photo className="questions__photo" image={photo} sizes="(max-width: 899px) 60vw, 32vw" />}
      {throttle && <Photo className="questions__throttle" image={throttle} sizes="(max-width: 899px) 70vw, 40vw" />}
      <dl className="answers">
        {values['questions.items'].map((q) => (
          <div className="answers__item" key={q.question}>
            <dt>{q.question}</dt>
            <dd>{q.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
