import type { Meta, StoryObj } from '@storybook/react-vite';
import { Prose } from './Prose';

const meta = {
  title: 'Archive/First-design components/Journal/Prose',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-components-journal-prose',
  component: Prose,
} satisfies Meta<typeof Prose>;

export default meta;

export const ArticleBody: StoryObj<typeof meta> = {
  args: {
    children: (
      <>
        <p>
          Gel, dip and structured gel all give you a glossy, chip-resistant finish. The difference is in how they are applied, how long they
          last and how they come off.
        </p>
        <h2>The short answer</h2>
        <ul>
          <li>
            <strong>Gel</strong> is brushed on and cured under a lamp. Good for natural nails and quick color changes.
          </li>
          <li>
            <strong>Dip powder</strong> builds color in layers of powder. Sturdy, with no lamp.
          </li>
          <li>
            <strong>Structured gel</strong> adds a thin strengthening layer to help nails grow out.
          </li>
        </ul>
        <blockquote>Bring a photo. It is the fastest way to get the look you want.</blockquote>
        <h3>How to choose</h3>
        <p>
          Not sure? <a href="/services/structured-gel/">Read about structured gel</a> or ask your nail artist at the start of your visit.
        </p>
      </>
    ),
  },
};
