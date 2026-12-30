import type { Meta, StoryObj } from '@storybook/react-vite';
import { draftDecorator } from '../../components';
import { Art, Board, Section } from './kit';
import s from './dec31.module.css';

/** HydraFacial boosters come off the site (Dec 31, 2026): the change is in its own pull request, not on the live site. */
const meta = {
  title: 'Project record/Dec 31/F1 · HydraFacial boosters',
  id: 'dec-31-boosters',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;

const words: { where: string; before: string; after: string }[] = [
  {
    where: 'HydraFacials page, the opening',
    before: 'Choose from two tiers, Signature and Platinum, at our Lynnfield salon, with boosters for what your skin needs.',
    after: 'Choose from two tiers, Signature and Platinum, at our Lynnfield salon.',
  },
  {
    where: 'HydraFacials page, what can be added',
    before: 'Boosters, LED light therapy and a neck and décolletage treatment can be added.',
    after: 'LED light therapy and a neck and décolletage treatment can be added.',
  },
  { where: 'HydraFacials page, prices', before: 'Boosters and other add-ons are priced separately.', after: 'Add-ons are priced separately.' },
  { where: 'Add-ons page', before: 'a booster to a HydraFacial', after: 'LED light therapy to a HydraFacial' },
  { where: 'Services page', before: 'masks and boosters for skin, and finishes and upgrades for nails.', after: 'masks for skin, and finishes and upgrades for nails.' },
  { where: 'Article: your first HydraFacial', before: 'Can I add a booster to my HydraFacial?', after: 'Can I add anything to my HydraFacial?' },
];

const pictures: { where: string; before: string; after: string }[] = [
  { where: 'HydraFacials page, step 5', before: 'steps/hydra-boosters', after: 'steps/facial-moisturize' },
  { where: 'HydraFacial add-ons', before: 'stills/hydrafacial-add-ons', after: 'stills/clarifying-hydrafacial' },
];

export const BeforeAndAfter: StoryObj = {
  name: 'Before and after',
  render: () => (
    <Board
      title="HydraFacial boosters come off the site"
      lead="The salon no longer offers them. HydraFacials stay. Lines were only shortened: no new treatment and no new claim. The change is in its own pull request, and the live site stays as it is until the owner has confirmed."
      legend={false}
    >
      <Section title="On the menu">
        <ul className={s.picks}>
          <li>
            <span className={`${s.chip} ${s.wait}`}>Removed</span>
            <strong>Three boosters</strong>
            <p>Britenol, DermaBuilder and RegenGF.</p>
          </li>
          <li>
            <span className={`${s.chip} ${s.go}`}>Stays for now</span>
            <strong>Four add-ons</strong>
            <p>LED Light Therapy, Neck &amp; Decolletage, Lymphatic Therapy and HydraFacial Enhancement. To confirm with the owner: are all four still offered?</p>
          </li>
          <li>
            <span className={`${s.chip} ${s.go}`}>Stays</span>
            <strong>The add-ons page</strong>
            <p>It holds the prices, and other pages link to it. “From $20” is still right.</p>
          </li>
        </ul>
      </Section>
      <Section title="The words">
        <ul className={s.changes}>
          {words.map((w) => (
            <li key={w.where}>
              <h3>{w.where}</h3>
              <div className={s.pair}>
                <div>
                  <b>Before</b>
                  <p>{w.before}</p>
                </div>
                <div>
                  <b>After</b>
                  <p>{w.after}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        title="The pictures"
        note="Two pictures show booster vials. Each changes to a picture the site already has. No new pictures were made. One more, in a scene of a skin consultation, shows a few small bottles in the background and stays."
      >
        <ul className={s.changes}>
          {pictures.map((p) => (
            <li key={p.where}>
              <h3>{p.where}</h3>
              <div className={`${s.pair} ${s.pairSmall}`}>
                <div>
                  <b>Before</b>
                  <Art art={p.before} />
                </div>
                <div>
                  <b>After</b>
                  <Art art={p.after} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </Board>
  ),
};
