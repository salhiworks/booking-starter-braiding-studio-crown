import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here: they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to color them.';
const TALL = 9 / 16;

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your color.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Adé', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand color', help: 'Buttons and highlights. Text on it is chosen for you.', default: '#b23a1e' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'Three tall portraits side by side, with one word across all three.',
      fields: [
        {
          type: 'text',
          id: 'hero.title',
          label: 'Headline',
          help: 'One short word fills the whole width. A longer line is set smaller, above the heads.',
          default: 'Crowned.',
          maxLength: 80,
          required: true,
        },
        {
          type: 'longText',
          id: 'hero.intro',
          label: 'Introduction',
          default: 'Knotless braids, cornrows, twists and locs in Atlanta. One chair, one braider, and the whole day if your hair needs it.',
          maxLength: 200,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book your chair', maxLength: 24, required: true },
        {
          type: 'image',
          id: 'hero.left',
          label: 'Left portrait',
          help: 'Tall, head in the middle, plain wall above it.',
          default: { src: '/photos/wall-cornrows-640.webp', alt: 'The back of a woman’s head: ten even cornrows curve down into a low bun, against an ochre wall.', width: 640, height: 1138 },
          aspectRatio: TALL,
        },
        { type: 'text', id: 'hero.leftName', label: 'Left portrait: style', default: 'Cornrows', maxLength: 24 },
        { type: 'text', id: 'hero.leftService', label: 'Left portrait: service', help: 'The name of the service its Book link opens.', default: 'Cornrows', maxLength: 60 },
        {
          type: 'image',
          id: 'hero.middle',
          label: 'Middle portrait',
          help: 'Tall, head in the middle, plain wall above it.',
          default: { src: '/photos/wall-knotless-640.webp', alt: 'A woman in profile with long knotless braids and small gold cuffs, against a cream wall.', width: 640, height: 1138 },
          aspectRatio: TALL,
        },
        { type: 'text', id: 'hero.middleName', label: 'Middle portrait: style', default: 'Medium knotless', maxLength: 24 },
        { type: 'text', id: 'hero.middleService', label: 'Middle portrait: service', default: 'Knotless Braids, Medium', maxLength: 60 },
        {
          type: 'image',
          id: 'hero.right',
          label: 'Right portrait',
          help: 'Tall, head in the middle, plain wall above it.',
          default: { src: '/photos/wall-crown-640.webp', alt: 'A head seen from above and behind: cornrows spiral up from the nape into one coiled bun on the crown, against a brick-red wall.', width: 640, height: 1138 },
          aspectRatio: TALL,
        },
        { type: 'text', id: 'hero.rightName', label: 'Right portrait: style', default: 'Cornrow crown', maxLength: 24 },
        { type: 'text', id: 'hero.rightService', label: 'Right portrait: service', default: 'Cornrows', maxLength: 60 },
      ],
    },
    {
      id: 'services',
      label: 'Styles',
      description: 'The list drawn to scale. The services themselves (names, lengths, prices) are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'The taller the band, *the longer you sit.*', maxLength: 80, required: true },
        {
          type: 'longText',
          id: 'services.intro',
          label: 'Introduction',
          default: 'Every style below is drawn to scale, one mark to the hour. Braiding hair in black and dark brown is included.',
          maxLength: 240,
        },
        {
          type: 'image',
          id: 'services.small',
          label: 'Small knotless braids',
          default: { src: '/photos/small-knotless-900.webp', alt: 'Small knotless braids seen from behind, waist length, with neat brick-laid parts and gray at the temple.', width: 900, height: 1200 },
          aspectRatio: 3 / 4,
        },
        {
          type: 'image',
          id: 'services.medium',
          label: 'Medium knotless braids',
          default: { src: '/photos/half-up-900.webp', alt: 'Medium knotless braids worn half up in a high knot, the rest hanging to the middle of the back.', width: 900, height: 1125 },
          aspectRatio: 4 / 5,
        },
        {
          type: 'image',
          id: 'services.twists',
          label: 'Senegalese twists',
          default: { src: '/photos/twists-900.webp', alt: 'Close view of long two-strand Senegalese twists falling over one shoulder.', width: 900, height: 1125 },
          aspectRatio: 4 / 5,
        },
        {
          type: 'image',
          id: 'services.kids',
          label: 'Kids’ braids',
          default: { src: '/photos/beads-1000.webp', alt: 'A brass tray of wooden, amber and cream beads with gold cuffs, clips and a parting comb on red cloth.', width: 1000, height: 563 },
          aspectRatio: 16 / 9,
        },
        {
          type: 'image',
          id: 'services.cornrows',
          label: 'Cornrows',
          default: { src: '/photos/parting-1200.webp', alt: 'Two hands draw a straight part with the steel tail of a comb, beside three finished cornrows.', width: 1200, height: 514 },
          aspectRatio: 21 / 9,
        },
        {
          type: 'image',
          id: 'services.locs',
          label: 'Locs',
          default: { src: '/photos/locs-1200.webp', alt: 'Freshly retwisted shoulder-length locs on a man seen from behind.', width: 1200, height: 514 },
          aspectRatio: 21 / 9,
        },
      ],
    },
    {
      id: 'length',
      label: 'Length guide',
      description: 'One woman, four lengths. The four pictures must line up, so replace all four together.',
      fields: [
        { type: 'text', id: 'length.title', label: 'Heading', help: EMPHASIS, default: 'Where should they end?', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'length.intro',
          label: 'Text',
          default: 'Longer takes more hair and more time. Tell us the line you want and we will tell you both before we begin.',
          maxLength: 240,
        },
        { type: 'text', id: 'length.shoulder', label: 'Shoulder', default: 'Light on the neck, quick to dry.', maxLength: 70 },
        { type: 'text', id: 'length.back', label: 'Mid-back', default: 'Long enough to tie up, short enough to forget.', maxLength: 70 },
        { type: 'text', id: 'length.waist', label: 'Waist', default: 'What people usually mean by long.', maxLength: 70 },
        { type: 'text', id: 'length.hip', label: 'Hip', default: 'You will sit on them. Some people love that.', maxLength: 70 },
        {
          type: 'image',
          id: 'length.photoHip',
          label: 'Picture: hip length',
          default: { src: '/photos/length-hip-1500.webp', alt: 'A woman seen from behind against an ochre wall, her knotless braids ending at the hip.', width: 1500, height: 848 },
          aspectRatio: 2688 / 1520,
        },
        {
          type: 'image',
          id: 'length.photoWaist',
          label: 'Picture: waist length',
          default: { src: '/photos/length-waist-607.webp', alt: 'The same braids ending at the waist.', width: 607, height: 848 },
          aspectRatio: 1088 / 1520,
        },
        {
          type: 'image',
          id: 'length.photoBack',
          label: 'Picture: mid-back length',
          default: { src: '/photos/length-back-607.webp', alt: 'The same braids ending in the middle of the back.', width: 607, height: 848 },
          aspectRatio: 1088 / 1520,
        },
        {
          type: 'image',
          id: 'length.photoShoulder',
          label: 'Picture: shoulder length',
          default: { src: '/photos/length-shoulder-607.webp', alt: 'The same braids ending at the shoulders.', width: 607, height: 848 },
          aspectRatio: 1088 / 1520,
        },
      ],
    },
    {
      id: 'day',
      label: 'The day itself',
      description: 'How to arrive, and the house rules.',
      fields: [
        { type: 'text', id: 'day.title', label: 'Heading', help: EMPHASIS, default: 'Come clean, dry and *fed.*', maxLength: 60, required: true },
        {
          type: 'image',
          id: 'day.photo',
          label: 'Photo of the studio',
          default: { src: '/photos/chair-1200.webp', alt: 'The studio: one leather chair by a tall window, a braider’s stool, and bundles of braiding hair on a wooden rail.', width: 1200, height: 675 },
          aspectRatio: 16 / 9,
        },
        {
          type: 'list',
          id: 'day.prep',
          label: 'Before you come',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 48, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 220, rows: 3 },
          ],
          default: [
            { title: 'Wash it, and skip the oil.', text: 'Clean, fully dry hair holds a part. Grease and leave-in cream make it slide.' },
            { title: 'Blow it out if you can.', text: 'Stretched hair braids flatter and neater. If you cannot, say so in your note.' },
            { title: 'Take the old style down first.', text: 'Give yourself an evening for it. Your appointment starts with the first part, not with a takedown.' },
            { title: 'Eat, and bring a charger.', text: 'There is a table by the chair and an outlet behind it. We stop when you need to stretch.' },
          ],
        },
        { type: 'text', id: 'day.rulesTitle', label: 'House rules: heading', default: 'House rules', maxLength: 48 },
        {
          type: 'list',
          id: 'day.rules',
          label: 'House rules',
          itemLabel: 'Rule',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'title', label: 'Rule', default: '', maxLength: 48, required: true },
            { type: 'longText', id: 'text', label: 'Why', default: '', maxLength: 200, rows: 3 },
          ],
          default: [
            { title: 'If it pulls, say so.', text: 'Tight is not neat. We take that braid out and do it again.' },
            { title: 'Running late? Call.', text: 'We can wait twenty minutes. After that the day no longer fits.' },
            { title: 'Come alone if you can.', text: 'There is one chair and one stool. For a kids’ appointment, an adult stays.' },
            { title: 'Change your mind early.', text: 'Tell us the day before and someone else gets a whole day.' },
          ],
        },
      ],
    },
    {
      id: 'care',
      label: 'Looking after them',
      fields: [
        { type: 'text', id: 'care.title', label: 'Heading', help: EMPHASIS, default: 'Tie them up *every night.*', maxLength: 60, required: true },
        {
          type: 'image',
          id: 'care.photo',
          label: 'Photo',
          default: { src: '/photos/scarf-900.webp', alt: 'A woman seen from behind ties an ochre satin scarf over her braids for the night.', width: 900, height: 1125 },
          aspectRatio: 4 / 5,
        },
        {
          type: 'list',
          id: 'care.items',
          label: 'Advice',
          itemLabel: 'Advice',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 48, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 240, rows: 3 },
          ],
          default: [
            { title: 'Satin, not cotton', text: 'A satin scarf or bonnet keeps the roots flat and the lengths smooth. Too long for a bonnet? Gather them in one loose plait and lay it over the pillow.' },
            { title: 'Wash the parts, not the length', text: 'Thin your shampoo with water, work it along the parts with your fingertips and let it run down.' },
            { title: 'Dry them all the way through', text: 'Squeeze, never rub. Wash in the morning so they are dry before you lie down.' },
            { title: 'When to take them down', text: 'It depends on your hair and on the style, so ask us while you are in the chair.' },
          ],
        },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Asked *in the chair*', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions and answers',
          itemLabel: 'Question',
          maxItems: 9,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 80, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 320, required: true },
          ],
          default: [
            { q: 'My hair is short. Can you still braid it?', a: 'Usually, if there are about two inches to hold. If you are not sure, book the consultation. You sit down, we look, and we tell you the truth.' },
            { q: 'Small or medium knotless?', a: 'Small braids are lighter one by one, style in more ways and take longer to put in and to take down. Medium shows more of the part and gets you home sooner.' },
            { q: 'Can I have another color of hair?', a: 'Yes. Bring it with you, already stretched. Ask us how many packs before you buy.' },
            { q: 'Do you braid men’s hair?', a: 'Yes. Cornrows and loc retwists are for anyone who sits down.' },
            { q: 'How do I pay?', a: 'In person, when your hair is finished. Card or cash. Nothing is charged online.' },
            { q: 'Why is my booking a request first?', a: 'Because one style can fill a day. We read every request, check the hours around it and confirm by email.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Pick a day and *clear it.*', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'book.intro',
          label: 'Text',
          default: 'Choose the style first. You will only see start times with enough hours left to finish it.',
          maxLength: 240,
        },
        {
          type: 'image',
          id: 'book.photo',
          label: 'Photo',
          default: { src: '/photos/door-900.webp', alt: 'A woman with finished braids in a large low bun steps out of a red wooden door into the evening sun.', width: 900, height: 1125 },
          aspectRatio: 4 / 5,
        },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Look for the *red door.*', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'Street level. Ring once and give us a moment: our hands may be full of someone’s hair.', maxLength: 320 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Parted by hand in Atlanta.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Adé Braiding House · Knotless Braids & Cornrows, Atlanta', maxLength: 70, required: true },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Description',
          default: 'Knotless braids, cornrows, Senegalese twists and loc care in Atlanta. See how long each style takes and what it starts at, then book online.',
          maxLength: 170,
          required: true,
        },
      ],
    },
  ],
});
