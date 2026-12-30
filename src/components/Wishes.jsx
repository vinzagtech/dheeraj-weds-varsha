import { useEffect, useRef, useState } from 'react';
import { getWishes, sendWish } from '../lib/api.js';
import { JasmineGarland } from './Decor.jsx';

const when = (iso) => {
  try { return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch { return ''; }
};

/** Guestbook as a letter to the couple: written on ruled lines, signed, and sent with the wax seal. */
export default function Wishes({ names }) {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const letter = useRef(null);

  // the ruled lines grow with the message instead of scrolling inside a box
  useEffect(() => {
    const el = letter.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [message]);

  useEffect(() => { getWishes().then(setWishes).catch(() => {}); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !message.trim()) return setError('Please add your name and a message.');
    setSending(true);
    try {
      const saved = await sendWish({ name, message });
      setWishes((w) => [saved, ...w]);
      setMessage('');
    } catch (err) { setError(err.message); }
    finally { setSending(false); }
  };

  return (
    <section className="section wishes" id="wishes">
      <div className="container narrow">
        <p className="eyebrow reveal">Guestbook</p>
        <h2 className="section__title script reveal">Send Your Wishes</h2>

        <form className="letter reveal" onSubmit={submit} noValidate>
          <p className="letter__dear script">Dear {names.groom} &amp; {names.bride},</p>
          <textarea ref={letter} className="letter__lines" placeholder="Write your blessings here…" rows="3" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={500} aria-label="Your message" />
          <label className="letter__sign">
            <span className="script">With love,</span>
            <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" aria-label="Your name" />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="letter__seal">
            <JasmineGarland />
            <button className="seal" type="submit" disabled={sending} aria-label="Send wishes"><span>{sending ? '…' : 'Send'}</span></button>
          </div>
          <p className="letter__hint" aria-hidden="true">Tap the seal to send your wishes</p>
        </form>

        {wishes.length > 0 && <ul className="wishes__list">
          {wishes.map((w) => (
            <li className="wish" key={w.id}>
              <p className="wish__msg">“{w.message}”</p>
              <p className="wish__meta">— {w.name} <span>{when(w.createdAt)}</span></p>
            </li>
          ))}
        </ul>}
      </div>
    </section>
  );
}
