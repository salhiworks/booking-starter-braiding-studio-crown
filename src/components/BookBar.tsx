import { useEffect, useState } from 'react';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';

/** Phones: Book stays under the thumb once the first screen's own button has gone, and steps aside at #book. */
export function BookBar({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const near = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) near.set(e.target, e.isIntersecting);
      setShown(![...near.values()].some(Boolean));
    });
    for (const el of document.querySelectorAll('.hero__book, #book, .site-footer')) io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <a className={`book-bar${shown ? ' is-shown' : ''}`} href="#book" onClick={bookLink(onBook)} tabIndex={shown ? undefined : -1} aria-hidden={!shown}>
      {values['hero.cta']}
    </a>
  );
}
