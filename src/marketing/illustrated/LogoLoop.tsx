/**
 * The looping logo animation: the swan alone, then the swan rises and "meraki"
 * brushes on beneath it, holds as the full lockup, and brushes away again.
 *
 * Made on Nov 16, 2026. Both resting frames are the real logo files; the
 * movement between them was generated from those two frames with Higgsfield.
 * A concept for review, not a final asset: the in-between frames are drawn by
 * the model, so the letters are only exact while the logo is at rest.
 */
import { useEffect, useRef } from 'react';
import { asset } from '../../lib/asset';
import s from './logoLoop.module.css';

export type LoopTone = 'deep' | 'mint';

const toneLabel: Record<LoopTone, string> = { deep: 'white on deep teal', mint: 'aqua on mint' };

/** Seconds into the 8.5 second loop, and what is on screen. */
export const loopFrames: [time: string, title: string, note: string][] = [
  ['0.0 s', 'The swan', 'The mark alone, centered. The loop starts and ends here.'],
  ['1.6 s', 'It lifts', 'The swan drifts up and shrinks to its place in the lockup.'],
  ['2.3 s', 'First stroke', 'The name starts to brush on from the left.'],
  ['2.8 s', 'Writing on', 'Letter by letter, with a brush flick at the leading edge.'],
  ['3.3 s', 'Last letters', 'The flick lifts off the final letter.'],
  ['4.6 s', 'The lockup', 'The full logo holds for a second and a half.'],
  ['6.3 s', 'Brushing away', 'The name leaves the way it came.'],
  ['6.9 s', 'Last stroke', 'The first letter goes and the swan starts to grow.'],
  ['7.6 s', 'Back to the start', 'The mark alone again, ready to loop.'],
];

export function LogoLoop({ tone = 'deep' }: { tone?: LoopTone }) {
  const ref = useRef<HTMLVideoElement>(null);

  // Plays by itself unless the visitor has asked for less motion; the controls still work.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.play().catch(() => undefined);
  }, [tone]);

  return (
    <video
      ref={ref}
      key={tone}
      className={s.loop}
      src={asset(`/brand/motion/meraki-loop-${tone}.mp4`)}
      poster={asset(`/brand/motion/meraki-loop-${tone}-poster.jpg`)}
      width={1280}
      height={720}
      loop
      muted
      playsInline
      controls
      aria-label={`Logo animation, ${toneLabel[tone]}: the Meraki swan rises, the word meraki brushes on beneath it, then brushes away and the swan returns. It loops.`}
    />
  );
}

type Frame = readonly [time: string, title: string, note: string];

/** Nine stills taken from the video itself, in order, so the movement can be read without playing it. */
function Frames({ prefix, frames }: { prefix: string; frames: readonly Frame[] }) {
  return (
    <ol className={s.frames}>
      {frames.map(([time, title, note], i) => (
        <li key={time}>
          <img src={asset(`/brand/motion/${prefix}-${String(i + 1).padStart(2, '0')}.jpg`)} alt="" width={640} height={360} loading="lazy" />
          <p>
            <b>
              {i + 1}. {title}
            </b>
            <span>{time}</span>
          </p>
          <p>{note}</p>
        </li>
      ))}
    </ol>
  );
}

/** The storyboard for the swan-mark loop, in either colourway. */
export const LoopFrames = ({ tone = 'deep' }: { tone?: LoopTone }) => <Frames prefix={`frame-${tone}`} frames={loopFrames} />;

/* ── Goose concepts ────────────────────────────────────── */

/**
 * Three looping concepts from the Nov 16 brief: a flat white goose swims, then
 * becomes the lockup, then swims again. The start frames are generated drawings;
 * the lockup frame is the real logo file. Files are in public/brand/motion/.
 */
export const gooseLoops = [
  {
    key: 'flutter',
    title: '1 · Swim and wing flutter',
    model: 'Wan 3.0, one clip run in and out · 7.8 s',
    note: 'The goose beats its wings, folds into the mark, and the name writes on. The return is the same movement in reverse, so the join is exact.',
    frames: [
      ['0.0 s', 'Wings up', 'The goose on the water, wings raised. The loop starts and ends here.'],
      ['0.6 s', 'A strong beat', 'The wings beat and droplets fly off the tips.'],
      ['1.1 s', 'Settling', 'The wings come down as the ripples widen.'],
      ['1.6 s', 'Folded', 'Wings tucked, the body low in the water.'],
      ['2.0 s', 'Drawing in', 'The bird shrinks and simplifies towards the mark.'],
      ['3.6 s', 'The lockup', 'The real logo, held for one second.'],
      ['5.2 s', 'Letting go', 'The name wipes away from the right.'],
      ['6.0 s', 'A goose again', 'The mark loosens back into the bird.'],
      ['7.2 s', 'Flutter', 'The wings open and beat, back to the first frame.'],
    ],
  },
  {
    key: 'ripple',
    title: '2 · Ripple-driven',
    model: 'Kling 4.0, one continuous clip · 8.0 s',
    note: 'Ripple rings carry the change: they spread as the goose tightens into the mark and close in as it comes back. The cleanest loop of the three.',
    frames: [
      ['0.0 s', 'Mid-stroke', 'The goose swims inside its ripple rings. The loop starts and ends here.'],
      ['0.5 s', 'Flutter', 'A quick lift of the wing.'],
      ['1.0 s', 'The big ripple', 'The rings spread wide across the water.'],
      ['2.0 s', 'Tightening', 'Neck and body pull up and in.'],
      ['2.6 s', 'The name arrives', 'It fades in as the rings thin out.'],
      ['4.0 s', 'The lockup', 'The logo, with the last ring fading beneath it.'],
      ['5.0 s', 'Rings return', 'New rings close in around the logo.'],
      ['5.6 s', 'Stretching back', 'The name fades and the mark opens into the goose.'],
      ['7.0 s', 'Swimming on', 'Back in the stroke, rings spreading again.'],
    ],
  },
  {
    key: 'arc',
    title: '3 · Big neck arc',
    model: 'Kling 4.0, one continuous clip · 8.0 s',
    note: 'One large sweep of the neck becomes the curve of the mark, then unfurls again. The roughest of the three in its in-between frames.',
    frames: [
      ['0.0 s', 'Gliding', 'Neck high, wings half open, ripples trailing. The loop starts and ends here.'],
      ['1.0 s', 'The dip', 'The body tips as the neck sweeps. This is the frame that reads least clearly.'],
      ['2.0 s', 'Rising again', 'The neck comes back up, wings lifted.'],
      ['2.5 s', 'Compressing', 'Body and wings fold inward.'],
      ['3.0 s', 'The curve becomes the mark', 'The neck arc turns into the swan mark as the name appears.'],
      ['4.2 s', 'The lockup', 'The logo, held briefly.'],
      ['5.5 s', 'Unfurling', 'The mark grows and briefly overlaps the name as it leaves.'],
      ['6.2 s', 'A goose again', 'The body settles back on the water.'],
      ['7.5 s', 'Gliding on', 'Ripples trail and the neck lifts towards the first frame.'],
    ],
  },
] as const;

export type GooseLoop = (typeof gooseLoops)[number]['key'];

export function GooseLoopVideo({ loop }: { loop: GooseLoop }) {
  const ref = useRef<HTMLVideoElement>(null);
  const { title } = gooseLoops.find((g) => g.key === loop)!;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ref.current?.play().catch(() => undefined);
  }, []);

  return (
    <video
      ref={ref}
      className={s.loop}
      src={asset(`/brand/motion/goose-${loop}.mp4`)}
      poster={asset(`/brand/motion/goose-${loop}-poster.jpg`)}
      width={1280}
      height={720}
      loop
      muted
      playsInline
      controls
      aria-label={`Logo animation concept ${title}: a white goose swims on dark teal, turns into the Meraki logo, then swims again. It loops.`}
    />
  );
}

/** One concept: its name, how it was made, the video, then the storyboard taken from that video. */
export function GooseConcept({ loop }: { loop: GooseLoop }) {
  const g = gooseLoops.find((item) => item.key === loop)!;
  return (
    <section className={s.concept} aria-label={g.title}>
      <header className={s.conceptHead}>
        <h2>{g.title}</h2>
        <p>{g.model}</p>
      </header>
      <p className={s.conceptNote}>{g.note}</p>
      <GooseLoopVideo loop={g.key} />
      <Frames prefix={`frame-${g.key}`} frames={g.frames} />
    </section>
  );
}

export const GooseConcepts = () => (
  <>
    {gooseLoops.map((g) => (
      <GooseConcept key={g.key} loop={g.key} />
    ))}
  </>
);
