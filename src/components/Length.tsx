import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { StartBooking } from '../App';
import { LENGTHS, lengthNote } from '../content/words';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/**
 * One woman against one wall, four lines drawn across it. Choosing a line changes only where the braids end: the four
 * photographs line up. The choice can travel into the booking note; it never changes a price here.
 */
export function Length({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const [chosen, setChosen] = useState<(typeof LENGTHS)[number]['id']>('waist');
  const now = LENGTHS.find((l) => l.id === chosen) ?? LENGTHS[2];
  const base = values['length.photoHip'];
  return (
    <section id="length" className="length" aria-labelledby="length-title">
      <h2 id="length-title" className="big">
        <Emphasis text={values['length.title']} />
      </h2>
      <div className="length__view">
      <div className="length__stage" aria-hidden="true">
        {base && <Photo className="length__base" image={{ ...base, alt: '' }} sizes="(min-width: 48rem) 100vw, 900px" />}
        {LENGTHS.filter((l) => l.id !== 'hip').map((l) => {
          const image = values[l.photo];
          return image ? (
            <div key={l.id} className={`length__cut${l.id === chosen ? ' is-shown' : ''}`} aria-hidden="true">
              <Photo image={{ ...image, alt: '' }} sizes="(min-width: 48rem) 41vw, 400px" />
            </div>
          ) : null;
        })}
      </div>
      <fieldset className="length__lines">
        <legend className="sr-only">Show a length</legend>
        {LENGTHS.map((l) => (
          <label key={l.id} className={`mark mark--${l.id}`} style={{ '--at': l.at } as CSSProperties}>
            <input type="radio" name="length" value={l.id} checked={l.id === chosen} onChange={() => setChosen(l.id)} />
            <span className="mark__name">{l.name}</span>
            <span className="mark__text">{values[l.text]}</span>
          </label>
        ))}
      </fieldset>
      </div>
      <p className="lede">{values['length.intro']}</p>
      <p className="length__book">
        <span className="length__now" aria-live="polite">
          <b>{now.name}</b> {values[now.text]}
        </span>
        <a className="btn" href="#book" onClick={bookLink(onBook, null, lengthNote(now.name))}>
          Book at {now.name.toLowerCase()} length
        </a>
      </p>
    </section>
  );
}
