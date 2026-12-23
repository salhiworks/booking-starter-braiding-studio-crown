/**
 * How wide a line of Rozha One is, in hundredths of an em (printable ASCII; anything else counts as a wide letter).
 * The first word is set to fill the whole width of the screen, and this knows the size before the font has loaded,
 * so nothing jumps. Another display font needs its own table (canvas measureText at 100 px).
 */
const W = [22, 31, 26, 50, 55, 63, 86, 18, 32, 32, 33, 49, 29, 25, 26, 26, 57, 38, 53, 53, 53, 52, 55, 47, 53, 55, 26, 26, 48, 47, 48, 45, 100, 64, 60, 56, 62, 55, 53, 61, 66, 33, 50, 64, 52, 78, 60, 62, 56, 68, 63, 56, 57, 61, 63, 92, 63, 62, 53, 27, 26, 27, 34, 52, 54, 55, 56, 50, 59, 52, 43, 55, 65, 32, 33, 62, 32, 96, 65, 56, 58, 58, 48, 48, 36, 62, 54, 83, 58, 56, 50, 29, 14, 29, 48];
const TRACKING = -0.02;

/** The width of a text on one line, in em, with the page's own tracking. */
export const widthInEm = (text: string): number =>
  [...text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')].reduce((sum, c) => sum + (W[c.charCodeAt(0) - 32] ?? 80) / 100 + TRACKING, 0);

export interface Fit {
  /** One word that fills the width, or a longer line set on several rows. */
  mode: 'word' | 'line';
  /** The width, in em, of the longest row. */
  em: number;
  rows: number;
}

/** A headline of up to ~7 em is one row; a longer one is split over two or three. */
export function fitHeadline(text: string): Fit {
  const em = widthInEm(text);
  if (em <= 7) return { mode: 'word', em, rows: 1 };
  const rows = em <= 22 ? 2 : 3;
  return { mode: 'line', em: Math.max(em / rows + 1.6, ...text.split(/\s+/).map(widthInEm)), rows };
}
