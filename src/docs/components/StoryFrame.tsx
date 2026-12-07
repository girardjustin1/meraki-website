import { useEffect, useRef, useState } from 'react';
import s from './storyFrame.module.css';

/**
 * A live story shown at its real desktop width and scaled down to fit the
 * docs column, so a full-width section can be seen whole on a written page.
 * The story loads in its own frame, and only when it nears the screen.
 */
export function StoryFrame({ id, title, width = 1280, height = 640, caption }: { id: string; title: string; width?: number; height?: number; caption?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.78);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / width)));
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);

  return (
    <figure className={`sb-unstyled ${s.figure}`}>
      <div ref={box} className={s.box} style={{ height: Math.round(height * scale) }}>
        <iframe
          className={s.frame}
          title={title}
          src={`./iframe.html?id=${encodeURIComponent(id)}&viewMode=story`}
          loading="lazy"
          width={width}
          height={height}
          style={{ transform: `scale(${scale})` }}
        />
      </div>
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}
