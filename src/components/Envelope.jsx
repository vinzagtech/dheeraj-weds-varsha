import { useEffect, useRef, useState } from 'react';
import { dotDate } from '../lib/format.js';
import { Nilavilakku } from './Decor.jsx';

/** Opening screen: the couple's slow-motion video and a kasavu-bordered card in front of temple doors that swing open. */
export default function Envelope({ names, guest, date, photo, video, onOpen }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  // Data-saver / reduce-motion guests see the still photo.
  const [still] = useState(() => !video || navigator.connection?.saveData === true
    || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    v.muted = true; // React does not write the attribute, and phones only autoplay muted video
    const play = () => { if (!document.hidden) v.play().catch(() => {}); };
    play();
    // autoplay refused (iPhone Low Power Mode): the first touch starts it
    window.addEventListener('pointerdown', play, { passive: true });
    document.addEventListener('visibilitychange', play);
    return () => {
      window.removeEventListener('pointerdown', play);
      document.removeEventListener('visibilitychange', play);
    };
  }, [still, gone]);

  const open = () => {
    if (opening) return;
    setOpening(true);
    try { navigator.vibrate?.(35); } catch { /* not supported */ }
    onOpen(); // start music inside the tap (browsers block autoplay otherwise)
    setTimeout(() => setGone(true), 2300);
  };

  if (gone) return null;
  return (
    <div className={`envelope ${opening ? 'is-opening' : ''}`} role="dialog" aria-label="Wedding invitation">
      <div className="door door--l" aria-hidden="true"><i /><i /><i /></div>
      <div className="door door--r" aria-hidden="true"><i /><i /><i /></div>

      <div className="envelope__stage">
        <div className="envelope__photo">
          {still
            ? <img src={photo} alt={`${names.groom} and ${names.bride} on a beach at sunset`} />
            : <video ref={videoRef} src={video} poster={photo} autoPlay muted loop playsInline preload="auto" disablePictureInPicture aria-label={`${names.groom} and ${names.bride} on a beach at sunset`} />}
        </div>
        <div className="envelope__card">
          {['tl', 'tr', 'bl', 'br'].map((c) => <span key={c} className={`corner corner--${c}`} aria-hidden="true" />)}
          <Nilavilakku size={38} className="envelope__lamp" />
          <p className="envelope__ml" lang="ml">ശുഭ വിവാഹം</p>
          <p className="eyebrow">Wedding Invitation</p>
          <h1 className="script envelope__names">
            {names.groom} <span className="amp">&amp;</span> {names.bride}
          </h1>
          <p className="envelope__date">{dotDate(date)}</p>
          <p className="envelope__guest">Dear <strong>{guest || 'Family & Friends'}</strong></p>
          <button className="seal" onClick={open} aria-label="Open the invitation">
            <span>{names.groom[0]}<i>&amp;</i>{names.bride[0]}</span>
          </button>
          <p className="envelope__hint" aria-hidden="true">Tap the seal to open</p>
        </div>
      </div>
    </div>
  );
}
