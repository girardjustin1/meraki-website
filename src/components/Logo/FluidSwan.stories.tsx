import type { Meta, StoryObj } from '@storybook/react-vite';
import { FluidSwanSheet } from './FluidSwan';
import { Logo } from './Logo';
import s from './FluidSwan.module.css';

/**
 * Explorations only. The Meraki logo is unchanged; these ask what a more fluid,
 * one-line swan could feel like in the same colors.
 */
const meta = {
  title: 'Brand/Swan',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-brand-fluid-swan-explorations',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

export const Explorations: StoryObj<{ wordmark: boolean }> = {
  name: 'Ten explorations',
  args: { wordmark: true },
  argTypes: { wordmark: { control: 'boolean', description: 'Show the real "meraki" wordmark under each sketch' } },
  render: ({ wordmark }) => (
    <div className={s.page}>
      <h1>A fluid swan, ten ways</h1>
      <p className={s.lead}>
        Ten sketches of the swan drawn as one flowing line, in Meraki’s own teal, aqua, blush, mint and sand. They borrow the looping, playful feel of the reference backgrounds and try it on the mark:
        fat lines and fine ones, a looped neck, a spiral, a line that runs on as water.
      </p>
      <p className={s.note}>
        These are explorations to react to, not logos. The current logo is unchanged and is shown below for comparison. The word “meraki” under each sketch is the real wordmark file. The swans were
        generated, so none is a clean vector yet and a few are not strictly one stroke; a chosen direction would be redrawn by hand as a single path.
      </p>
      <div className={s.current}>
        <Logo size={44} />
        <p>The current logo, unchanged.</p>
      </div>
      <FluidSwanSheet wordmark={wordmark} />
    </div>
  ),
};
