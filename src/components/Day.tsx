import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** How to arrive, then the house rules, painted on the studio's own wall. */
export function Day({ values }: { values: SiteValues }) {
  const photo = values['day.photo'];
  return (
    <section id="day" className="prep" aria-labelledby="day-title">
      <div className="prep__list">
        <h2 id="day-title" className="big">
          <Emphasis text={values['day.title']} />
        </h2>
        <ol role="list">
          {values['day.prep'].map((step, i) => (
            <li key={i}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="prep__room">
        {photo && <Photo className="prep__photo" image={photo} sizes="(min-width: 48rem) 100vw, 190vw" />}
        <div className="prep__rules">
          <h3>{values['day.rulesTitle']}</h3>
          <dl>
            {values['day.rules'].map((rule, i) => (
              <div key={i}>
                <dt>{rule.title}</dt>
                <dd>{rule.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
