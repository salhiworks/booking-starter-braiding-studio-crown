import type { Preset } from '@profitstudio/booking-engine';

/**
 * Adé Braiding House's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one client in one chair with one braider, for the whole length of one style. The lengths
 * are honest: hours, not minutes, so a seven-hour set only fits early starts. Prices are starting prices; length and
 * thickness are agreed in the note and in person. The engine cannot book two people, a second braider or a deposit.
 */
export const sitePreset = {
  id: 'braiding-studio',
  label: 'Braiding & Natural Hair Studio',
  terminology: { customer: 'client', customers: 'clients', booking: 'appointment', bookings: 'appointments' },
  previewBusiness: {
    name: 'Sample Braiding House',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(404) 555-0119', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440, // a whole day is planned around one head of hair
    maxAdvanceDays: 60,
    autoConfirm: false, // the braider reads every request before it takes a day
    requirePhone: true,
    pendingHoldMinutes: 1440,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 2, start: '08:00', end: '18:00' },
    { weekday: 3, start: '08:00', end: '18:00' },
    { weekday: 4, start: '08:00', end: '18:00' },
    { weekday: 5, start: '08:00', end: '18:00' },
    { weekday: 6, start: '07:00', end: '17:00' },
  ],
  services: [
    {
      name: 'Knotless Braids, Medium',
      description:
        'Pencil-width braids that start flat from your own hair, with no knot at the root. Good for: a first set, and wearing them up on the first day',
      durationMinutes: 330,
      bufferAfterMinutes: 30,
      priceCents: 26000,
      priceFrom: true,
    },
    {
      name: 'Knotless Braids, Small',
      description:
        'The slimmest braids we do, one neat square at a time. They move like loose hair. Good for: wearing them down, buns, and changing your mind',
      durationMinutes: 420,
      bufferAfterMinutes: 30,
      priceCents: 34000,
      priceFrom: true,
    },
    {
      name: 'Cornrows',
      description: 'Straight back, curved or gathered into a bun, braided flat to the scalp. Good for: under a wig, the gym, or worn just as they are',
      durationMinutes: 120,
      bufferAfterMinutes: 15,
      priceCents: 9000,
      priceFrom: true,
    },
    {
      name: 'Senegalese Twists',
      description: 'Two strands, rope-twisted from root to tip, smooth and with a soft shine. Good for: length with less weight than braids',
      durationMinutes: 300,
      bufferAfterMinutes: 30,
      priceCents: 23000,
      priceFrom: true,
    },
    {
      name: 'Loc Retwist & Style',
      description: 'New growth twisted neatly at the root, then styled up, back or down. Good for: locs of any age and any length',
      durationMinutes: 120,
      bufferAfterMinutes: 15,
      priceCents: 11000,
      priceFrom: true,
    },
    {
      name: 'Kids’ Braids',
      description: 'Cornrows or box braids for ages five to twelve, with beads if they want them. An adult stays. Good for: school weeks and first styles',
      durationMinutes: 150,
      bufferAfterMinutes: 15,
      priceCents: 9500,
      priceFrom: true,
    },
    {
      name: 'Braid Consultation',
      description: 'Sit down, show us your hair and the picture on your phone. We tell you what will hold. Good for: short hair, a new color or a big day',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
  ],
} satisfies Preset;
