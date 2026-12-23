/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the studio',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the braider',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the studio',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the studio’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'appointment',
  bookings: 'appointments',
  aBooking: 'an appointment',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Style', title: 'Choose your style' },
    time: { label: 'Day and time', title: 'Pick a day you can clear' },
    details: { label: 'Your details', title: 'Tell us who is coming' },
  },

  /** The booking summary. */
  lengthLabel: 'In the chair',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid in person when your hair is finished',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price. We confirm it with you before the first part',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'Only used if we need to reach you about this appointment.',
  notesLabel: 'Length, hair color, anything we should plan for',
  notesHint: 'Please don’t include card details or anything medical.',

  /** Buttons. */
  confirmButton: 'Confirm my appointment',
  requestButton: 'Send my request',
  againButton: 'Book another appointment',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the braider checks the hours around it',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the braider',
} as const;

/**
 * What to know or bring, shown once the booking is made, by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  const wait = pending ? 'Until we confirm by email, this is a request, not a set time.' : '';
  if (/consult/i.test(serviceName)) return `${wait} Come with your hair down, as it is.`.trim();
  if (/\bloc(s|k|ks)?\b/i.test(serviceName)) return `${wait} Come with your locs washed and fully dry.`.trim();
  return `${wait} Come with your hair washed, fully dry and free of oil.`.trim();
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'long', label: 'Braids and twists', test: /^(?!.*(kid|child|consult|\bloc)).*(knotless|box|twist|braid|boho|goddess)/i },
  { id: 'short', label: 'Cornrows and locs', test: /^(?!.*(kid|child|consult)).*(cornrow|\bloc(s|k|ks)?\b|retwist|feed.?in|stitch)/i },
  { id: 'kids', label: 'For kids', test: /\bkid|child|teen/i },
  { id: 'talk', label: 'Just to talk', test: /consult|advice|first look/i },
];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'full',
  picker: 'cards',
};

/**
 * The bands on the page: which picture and which wall color a service gets, read from its NAME, first match wins.
 * A service that matches nothing still gets a band, without a picture, on the next color.
 */
export type Wall = 'espresso' | 'ochre' | 'cream' | 'brick';
export interface Look {
  test: RegExp;
  photo: 'services.small' | 'services.medium' | 'services.twists' | 'services.kids' | 'services.cornrows' | 'services.locs';
  wall: Wall;
  id: string;
}
export const LOOKS: readonly Look[] = [
  { id: 'small', test: /(?=.*knotless)(?=.*\bsmall\b)/i, photo: 'services.small', wall: 'espresso' },
  { id: 'medium', test: /knotless|box braid/i, photo: 'services.medium', wall: 'ochre' },
  { id: 'twists', test: /^(?!.*\bloc).*\btwist(s|ed)?\b/i, photo: 'services.twists', wall: 'cream' },
  { id: 'kids', test: /\bkid|child/i, photo: 'services.kids', wall: 'brick' },
  { id: 'cornrows', test: /cornrow|feed.?in|stitch/i, photo: 'services.cornrows', wall: 'ochre' },
  { id: 'locs', test: /\bloc(s|k|ks)?\b|retwist/i, photo: 'services.locs', wall: 'espresso' },
];

/** The four lengths of the guide, longest last. `at` is where that length ends in the picture, from the top (%). */
export const LENGTHS = [
  { id: 'shoulder', name: 'Shoulder', at: 34.5, text: 'length.shoulder', photo: 'length.photoShoulder' },
  { id: 'back', name: 'Mid-back', at: 56, text: 'length.back', photo: 'length.photoBack' },
  { id: 'waist', name: 'Waist', at: 66.3, text: 'length.waist', photo: 'length.photoWaist' },
  { id: 'hip', name: 'Hip', at: 90, text: 'length.hip', photo: 'length.photoHip' },
] as const;
export const lengthNote = (name: string) => `Length I would like: ${name.toLowerCase()}`;
