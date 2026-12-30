import { useState } from 'react';
import { dotDate } from '../lib/format.js';
import Background from './Background.jsx';

/** Opening screen: the painting melts into the cream page, names written straight on it. Tapping the seal dissolves it into the site. */
export default function Envelope({ names, guest, date, photo, onOpen }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  const open = () => {
    if (opening) return;
    setOpening(true);
    try { navigator.vibrate?.(35); } catch { /* not supported */ }
    onOpen(); // start music inside the tap (browsers block autoplay otherwise)
    setTimeout(() => setGone(true), 2000);
  };

  if (gone) return null;
  return (
    <div className={`envelope ${opening ? 'is-opening' : ''}`} role="dialog" aria-label="Wedding invitation">
      <div className="envelope__art">
        <img src={photo} alt="Painting of Radha and Krishna walking together through a sunlit forest" />
      </div>
      <Background />
      <div className="envelope__text">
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
  );
}
