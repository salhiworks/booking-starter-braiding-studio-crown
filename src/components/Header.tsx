import { useEffect, useRef } from 'react';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';

/**
 * Painted on the walls: over the first screen the three parts of the header stand on the three walls, each in the
 * color that reads there. Once the page moves it becomes one dark strip.
 */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { scrolled, open, setOpen } = useHeader(40);
  const toggle = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const logo = values['brand.logo'];
  const book = bookLink(onBook);

  // The page does not move behind the open menu; closing it gives the focus back to its button.
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open && wasOpen.current) toggle.current?.focus({ preventScroll: true });
    wasOpen.current = open;
    return () => document.documentElement.classList.remove('menu-open');
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="wordmark" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`} onClick={() => setOpen(false)}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <nav className="site-nav" aria-label="Sections">
        <ul role="list">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="site-header__book" href="#book" onClick={book}>
        {values['hero.cta']}
      </a>
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        <span className="menu-toggle__word">{open ? 'Close' : 'Menu'}</span>
        <span className="menu-toggle__lines" aria-hidden="true" />
      </button>
      <div id="phone-menu" className="phone-menu" hidden={!open}>
        <nav aria-label="All sections">
          <ul role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          className="btn"
          href="#book"
          onClick={(e) => {
            setOpen(false);
            book(e);
          }}
        >
          {values['hero.cta']}
        </a>
      </div>
    </header>
  );
}
