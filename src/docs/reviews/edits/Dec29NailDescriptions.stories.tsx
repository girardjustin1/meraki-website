// Written by scripts/review-edits.mjs from the story links in src/docs/reviews/Dec29NailDescriptions.mdx. Do not edit by hand.
import type { Meta } from '@storybook/react-vite';
import * as ServicesStories from '../../../v2/templates/Services.stories';
import { reshow } from '../../components/reshow';

/**
 * The stories this round's page cites, shown again in one place.
 * They are the same stories as under Site pages and Components, not copies.
 */
export default {
  title: 'Project record/Dec 29 · Manicure and pedicure descriptions/Edits',
  // Pinned to the folder's first sidebar path ("Reviews/…"), so links to these stories still work.
  id: 'reviews-dec-29-·-manicure-and-pedicure-descriptions-edits',
  tags: ['in-review'],
} satisfies Meta;

export const ServiceDetailExpressManicureLineDec29 = {
  ...reshow(ServicesStories, 'ServiceDetailExpressManicureLineDec29'),
  name: 'Service detail · Express Manicure, corrected description (Dec 29)',
  tags: ['in-review'],
};
export const ServiceDetailSignatureManicureLineDec29 = {
  ...reshow(ServicesStories, 'ServiceDetailSignatureManicureLineDec29'),
  name: 'Service detail · Signature Manicure, corrected description (Dec 29)',
  tags: ['in-review'],
};
export const ServiceDetailSignaturePedicureLineDec29 = {
  ...reshow(ServicesStories, 'ServiceDetailSignaturePedicureLineDec29'),
  name: 'Service detail · Signature Pedicure, corrected description (Dec 29)',
  tags: ['in-review'],
};
export const ServiceDetailSignaturePedicureLineMobileDec29 = {
  ...reshow(ServicesStories, 'ServiceDetailSignaturePedicureLineMobileDec29'),
  name: 'Service detail · Signature Pedicure, corrected description (Dec 29, mobile)',
  tags: ['in-review'],
};
export const ServiceDetailSeasonalManicureLineDec29 = {
  ...reshow(ServicesStories, 'ServiceDetailSeasonalManicureLineDec29'),
  name: 'Service detail · Seasonal Spa Manicure, corrected description (Dec 29)',
  tags: ['in-review'],
};
export const ServiceDetailSeasonalPedicureLineDec29 = {
  ...reshow(ServicesStories, 'ServiceDetailSeasonalPedicureLineDec29'),
  name: 'Service detail · Seasonal Spa Pedicure, corrected description (Dec 29)',
  tags: ['in-review'],
};
export const ServiceHubNailsMensFaqDec29 = {
  ...reshow(ServicesStories, 'ServiceHubNailsMensFaqDec29'),
  name: 'Service hub · Nails, the men’s question (Dec 29)',
  tags: ['in-review'],
};
