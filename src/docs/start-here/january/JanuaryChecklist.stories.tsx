import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { Checklist as ChecklistPage } from './Checklist';

/**
 * What to do each day in January 2027, with the five objectives on top. The posts come from the content calendar.
 * Ticks are saved in the browser, on that device only.
 */
const meta = {
  title: 'Start Here/January 2027 checklist',
  id: 'january-2027-checklist',
  tags: ['in-review'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

/** Named like its folder, so the sidebar shows one line. */
export const Checklist: StoryObj<typeof meta> = { name: 'January 2027 checklist', render: () => <ChecklistPage /> };
