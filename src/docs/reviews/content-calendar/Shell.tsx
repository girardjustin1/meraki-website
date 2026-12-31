import type { ReactNode } from 'react';
import '../../../v2/v2.css';
import { story } from '../../components/links';
import { channelNames, posts, salonNames, statuses, type Channel, type Post } from './calendar';
import type { Question } from './questions';
import s from './calendar.module.css';

export const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/** The path these stories are pinned to. */
export const CALENDAR = 'Content calendar Jan–Feb 2027';
export const pages = ['Overview', 'January', 'February', 'Channels', 'Recommendations', 'Post previews'] as const;
export type PageName = (typeof pages)[number];
export const pageLink = (page: PageName) => story(CALENDAR, page);

export function Shell({ page, title, lead, children }: { page: PageName; title: string; lead: ReactNode; children: ReactNode }) {
  return (
    <main className={cx('v2', s.page)}>
      {/* The links open the whole library, not just this frame. */}
      <nav className={s.nav} aria-label="Content calendar">
        {pages.map((name) => (
          <a key={name} href={pageLink(name)} target="_top" aria-current={name === page ? 'page' : undefined}>
            {name}
          </a>
        ))}
      </nav>
      <header className={s.head}>
        <h1>{title}</h1>
        <p>{lead}</p>
      </header>
      {children}
    </main>
  );
}

export const Section = ({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) => (
  <section className={s.section}>
    <h2>{title}</h2>
    {note && <p className={s.note}>{note}</p>}
    {children}
  </section>
);

export const ChannelTag = ({ channel }: { channel: Channel }) => (
  <span className={s.tag} data-channel={channel}>
    {channelNames[channel]}
  </span>
);

export const StatusTag = ({ status }: { status: Post['status'] }) => <span className={s.status}>{statuses.find((x) => x.key === status)!.name}</span>;

/** A real salon photo from the website, or a plain box that says what to take. Never a made-up picture. */
export const Photo = ({ post, ratio = '4 / 3' }: { post: Post; ratio?: string }) =>
  post.image ? (
    <img className={s.photo} src={post.image.src} srcSet={post.image.srcSet} sizes="(max-width: 40rem) 92vw, 26rem" alt={post.image.alt} style={{ aspectRatio: ratio }} />
  ) : (
    <div className={s.needed} style={{ aspectRatio: ratio }}>
      <strong>{post.format === 'Reel' ? 'Video needed' : 'Photo needed'}</strong>
      <span>{post.photo}</span>
    </div>
  );

/** The draft wording. A carousel lists its slides first, then the caption. */
export const Wording = ({ post }: { post: Post }) =>
  post.text ? (
    <div className={s.words}>
      {post.slides && (
        <ol className={s.slides}>
          {post.slides.map((slide) => (
            <li key={slide}>{slide}</li>
          ))}
        </ol>
      )}
      {post.heading && <p className={s.heading}>{post.heading}</p>}
      <p className={s.wording}>{post.text}</p>
    </div>
  ) : (
    <p className={s.toCome}>{post.channel === 'journal' ? 'The article isn’t written yet.' : 'Wording to come'}</p>
  );

/** Marks wording, a post or a page that is only there to show the layout. */
export const Placeholder = () => <span className={s.placeholder}>Placeholder</span>;

/** The page on the website with the full answer. Opens the live site in a new tab. */
export const AnswerPage = ({ question }: { question: Question }) => (
  <a href={`https://www.merakispainc.com${question.page}`} target="_blank" rel="noopener">
    merakispainc.com{question.page}
  </a>
);

export const salonOf = (post: Post) => salonNames[post.salon];
export const count = (channel: Channel) => posts.filter((p) => p.channel === channel).length;
