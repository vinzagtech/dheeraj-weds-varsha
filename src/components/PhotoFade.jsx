import { useEffect, useState } from 'react';

/** Photos stacked on top of each other, softly fading from one to the next. `focus` is the CSS object-position to keep in frame. */
export default function PhotoFade({ photos = [], every = 4500 }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return undefined;
    const t = setInterval(() => setCurrent((n) => (n + 1) % photos.length), every);
    return () => clearInterval(t);
  }, [photos.length, every]);

  return (
    <div className="fade">
      {photos.map((p, i) => (
        // earlier photos stay solid underneath, so the frame never shows through mid-fade
        <img key={p.src} className={i <= current ? 'is-on' : ''} src={p.src} alt={p.alt} aria-hidden={i !== current} style={{ objectPosition: p.focus }} />
      ))}
    </div>
  );
}
