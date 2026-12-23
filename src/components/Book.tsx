import { formatDate, formatTime } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The longest appointment is the hardest to place, so its next free start is the useful thing to say. */
const longest = (services: readonly Service[]) => [...services].sort((a, b) => b.durationMinutes - a.durationMinutes)[0] ?? null;

export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const shop = business.status === 'ready' ? business.data : null;
  const last = shop ? lastStep(shop.policies.autoConfirm) : null;
  const long = ready && services.status === 'ready' ? longest(services.data) : null;
  const next = useNextTime(ready ? shop : null, long);
  const photo = values['book.photo'];
  return (
    <section id="book" className="book" aria-labelledby="book-title">
      {photo && <Photo className="book__photo" image={photo} sizes="(min-width: 56rem) 42vw, 100vw" />}
      <div className="book__words">
        <h2 id="book-title" className="big">
          <Emphasis text={values['book.title']} />
        </h2>
        {ready ? (
          <>
            {values['book.intro'] && <p className="lede">{values['book.intro']}</p>}
            {next && shop && long && (
              <p className="book__next">
                Next day with {durationLabel(long.durationMinutes)} free{' '}
                <a href="#book" onClick={bookLink(onBook, long.id)}>
                  {formatDate(next.date, shop.locale, { weekday: 'long', month: 'long', day: 'numeric' })}
                  <span className="sr-only">, book {long.name}</span>
                </a>
                <span>from {formatTime(next.slot.startsAt, shop.timezone, shop.locale)}</span>
              </p>
            )}
            <a className="btn" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            {last && <p className="book__last">{last.text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
