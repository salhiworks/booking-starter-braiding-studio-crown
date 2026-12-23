import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'braiding-studio-crown',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@adebraiding.example',
  referencePrefix: 'AB',
  sampleNotes: [
    'Waist length, please, in natural black.',
    'Bringing my own burgundy hair, four packs, already stretched.',
    'I have a call at noon and will need ten minutes for it.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Imani Okafor', email: 'imani@example.com', phone: '(404) 555-0121' },
    { name: 'Renee Baptiste', email: 'renee@example.com', phone: '(404) 555-0134' },
    { name: 'Tasha Whitfield', email: 'tasha@example.com', phone: '(404) 555-0142' },
    { name: 'Simone Adeyemi', email: 'simone@example.com', phone: '(404) 555-0156' },
    { name: 'Keisha Monroe', email: 'keisha@example.com', phone: '(404) 555-0163' },
    { name: 'Marcus Hollis', email: 'marcus@example.com', phone: '(404) 555-0170' },
    { name: 'Nia Caldwell', email: 'nia@example.com', phone: '(404) 555-0178' },
    { name: 'Folake Bello', email: 'folake@example.com', phone: '(404) 555-0185' },
    { name: 'Jasmine Tate', email: 'jasmine@example.com', phone: '(404) 555-0191' },
    { name: 'Yvonne Pratt', email: 'yvonne@example.com', phone: '(404) 555-0198' },
  ],
};
