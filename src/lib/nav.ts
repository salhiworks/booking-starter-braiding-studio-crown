/** The page's sections, in order: the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#services', label: 'Styles' },
  { href: '#length', label: 'Length' },
  { href: '#day', label: 'The day' },
  { href: '#care', label: 'Care' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];
