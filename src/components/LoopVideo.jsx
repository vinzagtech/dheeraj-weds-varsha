import { useEffect, useRef, useState } from 'react';

/**
 * Silent looping video that behaves on phones: plays only while on screen, retries on the first
 * touch when autoplay is refused (iPhone Low Power Mode), and shows the still poster instead for
 * guests with data-saver or "reduce motion" on.
 */
export default function LoopVideo({ src, poster, label }) {
  const ref = useRef(null);
  const [still] = useState(() => !src || navigator.connection?.saveData === true
    || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    let visible = true;
    v.muted = true; // React does not write the attribute, and phones only autoplay muted video
    const update = () => {
      if (visible && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); });
    io.observe(v);
    window.addEventListener('pointerdown', update, { passive: true });
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      window.removeEventListener('pointerdown', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [still]);

  if (still) return <img src={poster} alt={label} />;
  return <video ref={ref} src={src} poster={poster} autoPlay muted loop playsInline preload="auto" disablePictureInPicture aria-label={label} />;
}
