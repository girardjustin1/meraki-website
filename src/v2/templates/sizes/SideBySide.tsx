import { useEffect, useRef, useState } from 'react';
import s from './sideBySide.module.css';

/** The three widths every site page is reviewed at. They match the viewports in .storybook/preview.tsx. */
export const SIZES = [
  { key: 'mobile', label: 'Mobile 390', width: 390, height: 844 },
  { key: 'tablet', label: 'Tablet 768', width: 768, height: 1024 },
  { key: 'desktop', label: 'Desktop 1440', width: 1440, height: 900 },
] as const;

const GAP = 24;
const TOTAL = SIZES.reduce((sum, size) => sum + size.width, 0) + GAP * (SIZES.length - 1);

/**
 * One story at mobile, tablet and desktop width, in a row. Each frame is the
 * real page at its real width, scaled down together so all three fit; each
 * scrolls on its own, and scrolling one moves the other two to the same place
 * down the page.
 */
export function SideBySide({ storyId, args }: { storyId: string; args?: Record<string, string> }) {
  const row = useRef<HTMLDivElement>(null);
  const frames = useRef<(HTMLIFrameElement | null)[]>([]);
  const [scale, setScale] = useState(0.4);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / TOTAL)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep the three frames at the same point down the page. Only the frame
  // under the pointer leads, so the others follow without answering back.
  const leader = useRef(-1);
  const follow = (from: number) => {
    const source = frames.current[from]?.contentWindow;
    if (!source) return;
    source.addEventListener('scroll', () => {
      if (leader.current !== from) return;
      const share = source.scrollY / Math.max(1, source.document.documentElement.scrollHeight - source.innerHeight);
      frames.current.forEach((frame, i) => {
        const other = frame?.contentWindow;
        if (i !== from && other) other.scrollTo({ top: share * (other.document.documentElement.scrollHeight - other.innerHeight) });
      });
    });
  };

  const query = args && Object.keys(args).length ? `&args=${Object.entries(args).map(([k, v]) => `${k}:${v}`).join(';')}` : '';

  return (
    <div className={s.stage}>
      <div ref={row} className={s.row} style={{ gap: GAP * scale }}>
        {SIZES.map((size, i) => (
          <figure key={size.key} className={s.figure} style={{ width: size.width * scale }} onMouseEnter={() => (leader.current = i)}>
            <figcaption className={s.label}>{size.label}</figcaption>
            <div className={s.box} style={{ height: size.height * scale }}>
              <iframe
                ref={(el) => {
                  frames.current[i] = el;
                }}
                className={s.frame}
                title={`This page at ${size.label}`}
                src={`./iframe.html?id=${encodeURIComponent(storyId)}&viewMode=story${query}`}
                width={size.width}
                height={size.height}
                style={{ transform: `scale(${scale})` }}
                onLoad={() => follow(i)}
              />
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}
