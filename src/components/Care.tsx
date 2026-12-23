import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

export function Care({ values }: { values: SiteValues }) {
  const photo = values['care.photo'];
  return (
    <section id="care" className="care" aria-labelledby="care-title">
      {photo && <Photo className="care__photo" image={photo} sizes="(min-width: 56rem) 46vw, 100vw" />}
      <h2 id="care-title" className="big">
        <Emphasis text={values['care.title']} />
      </h2>
      <dl className="care__list">
        {values['care.items'].map((item, i) => (
          <div key={i}>
            <dt>{item.title}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
