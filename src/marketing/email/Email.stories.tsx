import { useState, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { EMAIL_WIDTH, emailColors } from './Email';
import { GiftCardEmail, giftCardMeta, NewsletterEmail, newsletterMeta, ReminderEmail, reminderMeta, type EmailMeta } from './emails';
import s from './preview.module.css';

/**
 * Email layouts at 600 px: one column, tables and inline styles, web-safe
 * fonts. "Copy HTML" puts the complete document on the clipboard.
 */
const meta = {
  title: 'Marketing/Email',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

interface Args {
  width: 600 | 375;
  imageBase: string;
}

const argTypes = {
  width: { control: 'inline-radio', options: [600, 375], description: 'Desktop column or a phone screen' },
  imageBase: { description: 'Prefix for image URLs when copying HTML to send, e.g. https://www.merakispainc.com' },
} as const;

/** The complete document a mail platform expects. */
const documentFor = (email: ReactElement, subject: string) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${subject}</title></head><body style="margin:0;padding:0;background-color:${emailColors.soft};">${renderToStaticMarkup(email)}</body></html>`;

function Preview({ email, info, width, template }: { email: ReactElement; info: EmailMeta; width: number; template?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(documentFor(email, info.subject));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className={s.canvas}>
      <header className={s.inbox} style={{ maxWidth: Math.max(width, 375) }}>
        {template && <p className={s.template}>Template. Every {'{{field}}'} is filled by the email platform; nothing here is a real appointment.</p>}
        <dl>
          <div>
            <dt>Subject</dt>
            <dd>{info.subject}</dd>
          </div>
          <div>
            <dt>Preview</dt>
            <dd>{info.preheader}</dd>
          </div>
          <div>
            <dt>Merge fields</dt>
            <dd>
              {info.mergeFields.map((f) => (
                <code key={f}>{`{{${f}}}`}</code>
              ))}
            </dd>
          </div>
        </dl>
        <button type="button" className={s.copy} onClick={copy}>
          {copied ? 'Copied' : 'Copy HTML'}
        </button>
      </header>
      {/* The shell pads 12 px each side, so the 600 px column needs 624 px of room. */}
      <div className={s.frame} style={{ width: width >= EMAIL_WIDTH ? width + 24 : width, maxWidth: '100%' }}>
        {email}
      </div>
    </div>
  );
}

const args: Args = { width: 600, imageBase: '' };

export const Newsletter: StoryObj<Args> = {
  args,
  argTypes,
  render: ({ width, imageBase }) => <Preview width={width} info={newsletterMeta} email={<NewsletterEmail imageBase={imageBase} />} />,
};

export const GiftCardPromotion: StoryObj<Args> = {
  name: 'Gift card promotion',
  args,
  argTypes,
  render: ({ width, imageBase }) => <Preview width={width} info={giftCardMeta} email={<GiftCardEmail imageBase={imageBase} />} />,
};

export const AppointmentReminderStyle: StoryObj<Args> = {
  name: 'Appointment reminder style',
  args,
  argTypes,
  render: ({ width, imageBase }) => <Preview width={width} info={reminderMeta} template email={<ReminderEmail imageBase={imageBase} />} />,
};
