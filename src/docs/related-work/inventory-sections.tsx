/**
 * Related work › Inventory app. The inventory app is a separate project with
 * its own repo, components and Storybook, so this page shows pictures of it
 * and links out; nothing of it is copied here. Words: the copywriter's draft 2
 * (Dec 6, 2026), fact-checked against the app by its own session.
 */
import type { ReactNode } from 'react';
import { Card, CardGrid, Facts } from '../components';

export const inventoryLinks = {
  prototype: 'https://girardjustin1.github.io/meraki-inventory-mgmt/',
  storybook: 'https://girardjustin1.github.io/meraki-inventory-mgmt/storybook/?path=/docs/start-here-overview--docs',
};

export const InventoryFacts = () => (
  <Facts
    items={[
      ['2', 'Salons'],
      ['4', 'Roles: owner, manager, front desk, technician'],
      ['29', 'Screens'],
      ['50', 'Components of its own'],
      ['70', 'Edge cases documented'],
    ]}
  />
);

/** One device mockup with its title and caption. */
export function Mockup({ src, alt, title, children }: { src: string; alt: string; title: string; children: ReactNode }) {
  return (
    <figure className="sb-unstyled" style={{ margin: '2.5rem 0 0' }}>
      <img src={src} alt={alt} loading="lazy" width={2000} height={1500} style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 25, background: '#e9edef' }} />
      <figcaption style={{ marginTop: '0.875rem', maxWidth: '46rem' }}>
        <strong style={{ display: 'block', fontSize: '1.0625rem', color: '#17262e' }}>{title}</strong>
        <span style={{ display: 'block', marginTop: '0.25rem', fontSize: '0.9375rem', lineHeight: 1.6, color: '#3d5158' }}>{children}</span>
      </figcaption>
    </figure>
  );
}

export const InventoryLinks = () => (
  <CardGrid min={320}>
    <Card title="Try the prototype" href={inventoryLinks.prototype} cta="Open the prototype" tone="mint">
      Runs on sample data in your browser. Anything you change resets when you reload.
    </Card>
    <Card title="Open the app’s Storybook" href={inventoryLinks.storybook} cta="Open its Storybook" tone="mint">
      Its components, all 29 screens, and 70 edge cases with what should happen in each.
    </Card>
  </CardGrid>
);
