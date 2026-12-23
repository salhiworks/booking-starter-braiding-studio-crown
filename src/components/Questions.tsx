import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** Set like an interview: the question runs straight into its answer, and every answer is already there to read. */
export function Questions({ values }: { values: SiteValues }) {
  return (
    <section id="questions" className="questions" aria-labelledby="questions-title">
      <h2 id="questions-title" className="big">
        <Emphasis text={values['questions.title']} />
      </h2>
      <dl>
        {values['questions.items'].map((item, i) => (
          <div key={i}>
            <dt>{item.q}</dt> <dd>{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
