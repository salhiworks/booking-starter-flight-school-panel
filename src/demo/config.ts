import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'flight-school-panel',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@cloudbaseflying.example',
  referencePrefix: 'CB',
  sampleNotes: [
    'It’s a present for my brother. He thinks we’re going for breakfast.',
    'First time in a small airplane. Happy to be called any evening after six.',
    'Could we head toward Longs Peak if the wind allows it?',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Nora Whitcomb', email: 'nora.whitcomb@example.com', phone: '(303) 555-0112' },
    { name: 'Desmond Achebe', email: 'desmond.achebe@example.com', phone: '(303) 555-0127' },
    { name: 'Lucía Barrera', email: 'lucia.barrera@example.com', phone: '(303) 555-0133' },
    { name: 'Owen Halvorsen', email: 'owen.halvorsen@example.com', phone: '(303) 555-0141' },
    { name: 'Mei Tanaka', email: 'mei.tanaka@example.com', phone: '(303) 555-0156' },
    { name: 'Grant Pulaski', email: 'grant.pulaski@example.com', phone: '(303) 555-0162' },
    { name: 'Anjali Deshmukh', email: 'anjali.deshmukh@example.com', phone: '(303) 555-0174' },
    { name: 'Tomás Rivera', email: 'tomas.rivera@example.com', phone: '(303) 555-0118' },
    { name: 'Claire Fontenot', email: 'claire.fontenot@example.com', phone: '(303) 555-0185' },
    { name: 'Wes Yarrow', email: 'wes.yarrow@example.com', phone: '(303) 555-0193' },
  ],
};
