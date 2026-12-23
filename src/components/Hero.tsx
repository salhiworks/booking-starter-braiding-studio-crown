import type { Business, Service, SiteImage } from '@profitstudio/booking-engine';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { fitHeadline } from '../lib/fit';
import type { Resource } from '../lib/resource';
import { cheapest, durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { plainText } from '../lib/text';
import { useMedia } from '../lib/useMedia';
import type { OpeningInfo } from '../lib/useOpening';
import { OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

/**
 * The cut-outs that let a head stand in front of the word: opaque where the wall is, clear over the hair
 * (public/masks/). Each belongs to one of the starter's own portraits; an owner's photo simply has none, and the
 * word then lies over the picture.
 */
const MASKS: Readonly<Record<string, string>> = {
  '/photos/wall-cornrows-640.webp': '/masks/wall-cornrows.webp',
  '/photos/wall-knotless-640.webp': '/masks/wall-knotless.webp',
  '/photos/wall-crown-640.webp': '/masks/wall-crown.webp',
};

const SWIPE = '(max-width: 47.99rem)';

export function Hero({ values, services, business, opening, onBook }: HeroProps) {
  const title = plainText(values['hero.title']);
  const fit = fitHeadline(title);
  const swipe = useMedia(SWIPE);
  const scroller = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const list = services.status === 'ready' ? services.data : [];
  const locale = business?.locale ?? 'en-US';
  const from = cheapest(list);

  const walls: { image: SiteImage | null; name: string; service: Service | null }[] = [
    { image: values['hero.left'], name: values['hero.leftName'], service: serviceFor(list, values['hero.leftService']) },
    { image: values['hero.middle'], name: values['hero.middleName'], service: serviceFor(list, values['hero.middleService']) },
    { image: values['hero.right'], name: values['hero.rightName'], service: serviceFor(list, values['hero.rightService']) },
  ];

  // On phones the three walls are one native, sideways scroller. The word stays still while they pass beneath it: CSS
  // does it with a scroll timeline; where that is missing, the same number is written here.
  useEffect(() => {
    const el = scroller.current;
    const root = document.documentElement;
    if (!el || !swipe) {
      delete root.dataset.wall;
      setShown(0);
      return;
    }
    const byHand = !CSS.supports('animation-timeline: --walls');
    const sync = () => {
      const at = el.scrollLeft / Math.max(1, el.clientWidth);
      if (byHand) el.style.setProperty('--at', String(at));
      const now = Math.min(2, Math.max(0, Math.round(at)));
      root.dataset.wall = String(now);
      setShown(now);
    };
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    return () => {
      el.removeEventListener('scroll', sync);
      delete root.dataset.wall;
    };
  }, [swipe]);

  const turnTo = (i: number) => {
    const el = scroller.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollTo({ left: i * el.clientWidth, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="top"
      className={`hero hero--${fit.mode}${swipe ? ' hero--swipe' : ''}`}
      aria-labelledby="hero-title"
      style={{ '--em': fit.em.toFixed(3), '--rows': fit.rows } as CSSProperties}
    >
      <h1 id="hero-title" className="hero__word hero__word--real">
        {title}
      </h1>
      <div className="walls" ref={scroller} role="group" aria-label="Three finished styles">
        {walls.map(({ image, name, service }, i) => (
          <figure className={`wall wall--${i + 1}`} key={i} style={{ '--i': i } as CSSProperties}>
            {image && <Photo className="wall__photo" image={image} sizes={swipe ? '100vw' : '(min-width: 100rem) 38vw, 34vw'} priority={!swipe || i === 0} />}
            <div
              className="wall__front"
              aria-hidden="true"
              style={image && MASKS[image.src] ? ({ '--mask': `url("${MASKS[image.src]}")` } as CSSProperties) : undefined}
            >
              <div className="wall__still">
                <span className="hero__word" data-word={title} />
              </div>
            </div>
            {name && (
              <figcaption className="wall__caption">
                <span>{name}</span>
                {service && (
                  <a href="#book" onClick={bookLink(onBook, service.id)}>
                    Book<span className="sr-only"> {service.name}, {durationSpoken(service.durationMinutes)}</span>
                    <span aria-hidden="true">, {durationLabel(service.durationMinutes)}</span>
                  </a>
                )}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      <div className="hero__turn" role="group" aria-label="Show a style">
        {walls.map(({ name }, i) => (
          <button type="button" key={i} aria-pressed={shown === i} onClick={() => turnTo(i)}>
            <span className="sr-only">{name || `Portrait ${i + 1}`}</span>
          </button>
        ))}
      </div>
      <div className="hero__bar">
        <a className="hero__book" href="#book" onClick={bookLink(onBook)}>
          <span className="hero__book-word">{values['hero.cta']}</span>{' '}
          {from && <span className="hero__book-price">{priceLabel(from, locale)}</span>}
        </a>
        <p className="hero__intro">{values['hero.intro']}</p>
        <div className="hero__now">
          <OpenStatus opening={opening} />
          {business?.contact.address && <p className="hero__where">{business.contact.address.split('\n')[0]}</p>}
        </div>
      </div>
    </section>
  );
}
