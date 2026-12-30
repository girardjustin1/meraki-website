import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { draftDecorator } from '../../components';
import { Accent } from '../../../lib/Accent';
import { BrandLogo } from '../../../marketing/components/brand';
import { Avatar, Board, Fit, Frame, Frames, Nails, NewPicture, Portrait, Section, StoryBoard } from './kit';
import { caption, everyVisit, program } from './rewards';
import s from './dec31.module.css';

/** Client Rewards on Instagram (Dec 31, 2026). Drafts: nothing is posted. */
const meta = {
  title: 'Project record/Dec 31/D · Social',
  id: 'dec-31-social',
  tags: ['in-progress'],
  decorators: [draftDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;

const board = (...names: string[]) => [s.board, ...names.map((name) => s[name])].join(' ');
const Deal = () => (
  <p className={s.big}>
    300 points
    <br />= $30 off
  </p>
);
const Slide = ({ n, tone, children }: { n: number; tone: string; children: ReactNode }) => (
  <Portrait>
    <div className={board(tone, 'slide')}>
      <BrandLogo />
      <div className={s.slideMid}>{children}</div>
      <span className={s.count}>{n} of 4</span>
    </div>
  </Portrait>
);

export const Instagram: StoryObj = {
  render: () => (
    <Board title="Client Rewards on Instagram" lead="A post, a story in three parts, and a carousel. All the words are real text, so they are quick to change." legend={false}>
      <Section title="Post" note="To confirm before it goes out: does exactly $30 earn points?">
        <Frames>
          <Frame name="Post and caption">
            <Fit>
              <div className={s.card}>
                <p className={s.cardTop}>
                  <Avatar /> <strong>merakispainc</strong>
                </p>
                <Portrait>
                  <div className={board('photo', 'post')}>
                    <NewPicture art="bottles" />
                    <BrandLogo />
                    <Deal />
                  </div>
                </Portrait>
                <p className={s.caption}>
                  <strong>merakispainc</strong> {caption}
                </p>
              </div>
            </Fit>
          </Frame>
        </Frames>
      </Section>
      <Section title="Story" note="The top and bottom stay clear for Instagram’s own buttons.">
        <Frames>
          <Frame name="Part 1">
            <StoryBoard>
              <div className={board('deep', 'photo', 'story', 'storyLow')}>
                <NewPicture art="storyTeal" />
                <p className={s.slideText}>{program.name}</p>
                <p className={s.big}>
                  <Accent text={program.accented} />
                </p>
              </div>
            </StoryBoard>
          </Frame>
          <Frame name="Part 2" note="To confirm: exactly $30">
            <StoryBoard>
              <div className={board('mint', 'story')}>
                <BrandLogo />
                <p className={s.big}>Spend $30 or more on services.</p>
                <p className={s.big}>
                  <em>Earn 30 points.</em>
                </p>
                <Nails points={30} row />
              </div>
            </StoryBoard>
          </Frame>
          <Frame name="Part 3" note="The black label is Instagram’s link sticker">
            <StoryBoard>
              <div className={board('deep', 'story')}>
                <BrandLogo />
                <Deal />
                <Nails onDeep />
                <p className={s.slideText}>{program.starts}</p>
                <span className={s.sticker}>See how it works</span>
              </div>
            </StoryBoard>
          </Frame>
        </Frames>
      </Section>
      <Section title="Carousel" note="Same caption as the post.">
        <Frames>
          <Frame name="Slide 1">
            <Slide n={1} tone="mint">
              <p className={s.slideText}>{program.name}</p>
              <p className={s.big}>
                <Accent text={program.accented} />
              </p>
              <Nails row />
            </Slide>
          </Frame>
          <Frame name="Slide 2" note="To confirm: exactly $30">
            <Slide n={2} tone="blush">
              <p className={s.pts}>30</p>
              <p className={s.big}>points</p>
              <p className={s.slideText}>{everyVisit.label}</p>
            </Slide>
          </Frame>
          <Frame name="Slide 3">
            <Slide n={3} tone="sky">
              <p className={s.big}>50 bonus points</p>
              <ul className={s.boardWays}>
                <li>Your first visit</li>
                <li>Referring a new client</li>
                <li>Trying lashes or a facial for the first time</li>
              </ul>
              <div className={s.two}>
                <NewPicture art="friendCut" />
                <NewPicture art="tryNewCut" />
              </div>
              <p>Facials in Lynnfield only.</p>
            </Slide>
          </Frame>
          <Frame name="Slide 4">
            <Slide n={4} tone="deep">
              <Deal />
              <Nails onDeep />
              <p className={s.slideText}>{program.starts}</p>
            </Slide>
          </Frame>
        </Frames>
      </Section>
    </Board>
  ),
};
