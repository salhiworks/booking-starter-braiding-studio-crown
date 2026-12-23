import type { Business, Service } from '@profitstudio/booking-engine';
import type { CSSProperties } from 'react';
import type { StartBooking } from '../App';
import { LOOKS } from '../content/words';
import type { Look, Wall } from '../content/words';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationSpoken, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { Photo } from './Photo';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

const PARTS: Readonly<Record<number, string>> = { 15: '¼', 30: '½', 45: '¾' };

/** The numeral of a band: 420 → "7" hours, 330 → "5½" hours, 100 → "1:40" hours, 20 → "20" minutes. */
function numeral(minutes: number): { figure: string; unit: string } {
  if (minutes < 60) return { figure: String(minutes), unit: 'minutes' };
  const [h, m] = [Math.floor(minutes / 60), minutes % 60];
  if (m === 0) return { figure: String(h), unit: h === 1 ? 'hour' : 'hours' };
  return PARTS[m] ? { figure: `${h}${PARTS[m]}`, unit: 'hours' } : { figure: `${h}:${String(m).padStart(2, '0')}`, unit: 'hours' };
}

const SPARE: readonly Wall[] = ['cream', 'espresso', 'ochre', 'brick'];

/** Longest first; each look (picture and wall) is used once, and a service without one still never repeats the wall above it. */
function dressed(services: readonly Service[]): { service: Service; look: Look | null; wall: Wall }[] {
  const used = new Set<string>();
  let last: Wall | null = null;
  return [...services]
    .sort((a, b) => b.durationMinutes - a.durationMinutes)
    .map((service, i) => {
      const look = LOOKS.find((l) => l.test.test(service.name)) ?? null;
      const mine = look && !used.has(look.id) ? look : null;
      if (mine) used.add(mine.id);
      const wall: Wall = mine?.wall ?? SPARE.find((w, n) => w !== last && n >= i % 2) ?? 'cream';
      last = wall;
      return { service, look: mine, wall };
    });
}

/**
 * The lookbook, drawn to scale: one band per style, as tall as its appointment is long, with a braid down the edge
 * that is finished exactly when the band is. Lengths and prices are the engine's.
 */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  return (
    <section id="services" className="styles" aria-labelledby="services-title">
      <div className="styles__head">
        <h2 id="services-title" className="big">
          <Emphasis text={values['services.title']} />
        </h2>
        <p className="lede">{values['services.intro']}</p>
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn’t load the styles just now.</p>
        </Notice>
      )}
      {services.status === 'ready' && (
        <ul role="list" className="bands">
          {dressed(services.data).map(({ service: s, look, wall }) => {
            const { figure, unit } = numeral(s.durationMinutes);
            const { lead, goodFor } = splitDescription(s.description);
            const image = look ? values[look.photo] : null;
            return (
              <li
                key={s.id}
                className={`band wall-${wall}${image ? ` band--${look?.id}` : ' band--plain'}${s.durationMinutes < 60 ? ' band--short' : ''}`}
                style={{ '--m': s.durationMinutes, '--chars': figure.length } as CSSProperties}
              >
                <span className="band__plait" aria-hidden="true">
                  <i />
                </span>
                {image && <Photo className="band__photo" image={image} sizes="(min-width: 56rem) 48vw, 88vw" />}
                <p className="band__time" aria-hidden="true">
                  <span className="band__figure">{figure}</span>
                  <span className="band__unit">{unit}</span>
                </p>
                <div className="band__body">
                  <h3>{s.name}</h3>
                  {lead && <p className="band__lead">{lead}</p>}
                  {goodFor && s.durationMinutes >= 60 && (
                    <p className="band__for">
                      <span>Good for</span> {goodFor[0].toLowerCase() + goodFor.slice(1)}.
                    </p>
                  )}
                  <p className="band__buy">
                    <span className="sr-only">{durationSpoken(s.durationMinutes)}, </span>
                    <span className="band__price">{priceLabel(s, locale)}</span>
                    <a href="#book" onClick={bookLink(onBook, s.id)}>
                      Book<span className="sr-only"> {s.name}</span>
                    </a>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
