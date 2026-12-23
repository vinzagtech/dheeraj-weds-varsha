/** Gold line ornament that draws itself when scrolled into view. */
export function Divider() {
  return (
    <div className="divider reveal" aria-hidden="true">
      <svg viewBox="0 0 240 40" width="240" height="40">
        <path d="M4 20H92" />
        <path d="M148 20h88" />
        <path d="M120 6c6 6 6 22 0 28-6-6-6-22 0-28Z" />
        <path d="M120 20c8-8 20-8 26 0-6 8-18 8-26 0Z" />
        <path d="M120 20c-8-8-20-8-26 0 6 8 18 8 26 0Z" />
        <circle cx="120" cy="20" r="2.5" />
      </svg>
    </div>
  );
}

/** Native share sheet for the invitation link (falls back to WhatsApp). */
export function ShareButton({ names, className = 'btn' }) {
  const share = async () => {
    const url = window.location.origin + window.location.pathname;
    const text = `You're invited to the wedding of ${names.groom} & ${names.bride}`;
    if (navigator.share) {
      try { await navigator.share({ title: `${names.groom} & ${names.bride}`, text, url }); } catch { /* closed */ }
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, '_blank', 'noopener');
  };
  return (
    <button className={className} onClick={share}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7l-6.7 3.4a3 3 0 1 0 0 3.2L15 17a3 3 0 1 0 3-1Z" /></svg>
      Share invitation
    </button>
  );
}
