import LivingPainting from './LivingPainting.jsx';

/** Brass Kerala lamp with flickering flames. */
export function Nilavilakku({ size = 64, className = '' }) {
  return (
    <svg className={`lamp ${className}`} viewBox="0 0 80 150" width={size} height={size * 1.875} aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="0" x2="1">
          <stop offset="0" stopColor="#7a5412" />
          <stop offset=".35" stopColor="#e9c46a" />
          <stop offset=".55" stopColor="#fff1c1" />
          <stop offset=".75" stopColor="#c8962e" />
          <stop offset="1" stopColor="#6e4a10" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff7a00" />
          <stop offset=".45" stopColor="#ffc93c" />
          <stop offset="1" stopColor="#fff6d5" />
        </linearGradient>
      </defs>
      {/* glow + flames (5 wicks; 3 visible from the front) */}
      <circle className="lamp__glow" cx="40" cy="22" r="30" fill="url(#glow)" />
      {[[22, 30, 0.85], [40, 22, 1], [58, 30, 0.85]].map(([x, y, s], i) => (
        <path
          key={i}
          className="lamp__flame"
          style={{ animationDelay: `${i * -0.37}s`, transformOrigin: `${x}px ${y + 12}px` }}
          d={`M${x} ${y - 14 * s} C ${x + 7 * s} ${y - 2 * s}, ${x + 6 * s} ${y + 10 * s}, ${x} ${y + 12 * s} C ${x - 6 * s} ${y + 10 * s}, ${x - 7 * s} ${y - 2 * s}, ${x} ${y - 14 * s} Z`}
          fill="url(#flame)"
        />
      ))}
      {/* wick dish with spouts */}
      <path d="M6 44 Q40 62 74 44 L70 40 Q40 52 10 40 Z" fill="url(#brass)" />
      <path d="M16 41 l-4 -5 h8 Z M64 41 l4 -5 h-8 Z M40 47 l-3 -6 h6 Z" fill="url(#brass)" />
      {/* finial + stem with knobs */}
      <rect x="37" y="56" width="6" height="66" rx="2" fill="url(#brass)" />
      <ellipse cx="40" cy="60" rx="10" ry="4" fill="url(#brass)" />
      <ellipse cx="40" cy="78" rx="8" ry="5" fill="url(#brass)" />
      <ellipse cx="40" cy="96" rx="11" ry="5" fill="url(#brass)" />
      <ellipse cx="40" cy="112" rx="7" ry="4" fill="url(#brass)" />
      {/* base */}
      <path d="M14 140 Q40 116 66 140 Z" fill="url(#brass)" />
      <ellipse cx="40" cy="141" rx="28" ry="5" fill="url(#brass)" />
    </svg>
  );
}

/** Open lotus in gold line and blush petals. */
export function Lotus({ size = 80, className = '' }) {
  const petal = 'M60 58 C46 44 46 22 60 6 C74 22 74 44 60 58Z';
  return (
    <svg className={`lotus ${className}`} viewBox="0 0 120 66" width={size} height={size * 0.55} aria-hidden="true">
      <g fill="#f7e3cf" stroke="#a87a22" strokeWidth="1.4">
        {[-78, 78, -54, 54, -28, 28, 0].map((r) => <path key={r} d={petal} transform={`rotate(${r} 60 58)`} />)}
      </g>
      <g fill="none" stroke="#a63a2c" strokeWidth=".9" opacity=".7">
        {[-54, 54, -28, 28, 0].map((r) => <path key={r} d="M60 52 V24" transform={`rotate(${r} 60 58)`} />)}
      </g>
    </svg>
  );
}

/** Hanging brass lamp (thookku vilakku) on its chain. */
export function HangingLamp({ className = '' }) {
  return (
    <svg className={`hanging ${className}`} viewBox="0 0 90 420" aria-hidden="true">
      <defs>
        <linearGradient id="brass-h" x1="0" x2="1">
          <stop offset="0" stopColor="#7a5412" /><stop offset=".35" stopColor="#e9c46a" />
          <stop offset=".55" stopColor="#fff1c1" /><stop offset=".75" stopColor="#c8962e" /><stop offset="1" stopColor="#6e4a10" />
        </linearGradient>
        <radialGradient id="glow-h"><stop offset="0" stopColor="#ffd98a" stopOpacity=".75" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
      </defs>
      <path d="M45 0 V268" stroke="#a87a22" strokeWidth="4" strokeDasharray="7 3" />
      <circle className="lamp__glow" cx="45" cy="326" r="44" fill="url(#glow-h)" />
      <g fill="url(#brass-h)">
        <path d="M45 262 C58 270 62 280 60 288 H30 C28 280 32 270 45 262Z" />
        <rect x="42" y="286" width="6" height="62" />
        <ellipse cx="45" cy="300" rx="9" ry="4" /><ellipse cx="45" cy="318" rx="7" ry="4" />
        <path d="M6 342 Q45 356 84 342 Q76 372 45 374 Q14 372 6 342Z" />
        <path d="M38 373 h14 l-3 10 q-4 8 -8 0Z" /><circle cx="45" cy="394" r="5" />
      </g>
      {[14, 32, 58, 76].map((x) => <path key={x} className="lamp__flame" style={{ transformOrigin: `${x}px 344px`, animationDelay: `${x * -0.03}s` }} d={`M${x} 324 C${x + 6} 334 ${x + 5} 344 ${x} 345 C${x - 5} 344 ${x - 6} 334 ${x} 324Z`} fill="#ffb52e" />)}
    </svg>
  );
}

/** Jasmine (mulla poo) strings ending in a marigold, hung at both sides. */
export function JasmineStrings() {
  return (
    <div className="jasmine" aria-hidden="true">
      {['l1', 'l2', 'r1', 'r2'].map((k) => <span key={k} className={`jasmine__str jasmine__str--${k}`}><b /></span>)}
    </div>
  );
}

/** Cream band with the gold stripes of a kasavu saree border. */
export function KasavuBand({ className = '' }) {
  return <div className={`kasavu ${className}`} aria-hidden="true"><span /></div>;
}

const ARCH = 'M60 800 V330 A92 74 0 0 1 107 226 A98 78 0 0 1 195 142 A105 84 0 0 1 312 98 Q382 88 410 44 Q438 88 508 98 A105 84 0 0 1 625 142 A98 78 0 0 1 713 226 A92 74 0 0 1 760 330 V800 Z';
const MASK = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 820 850'><path d='${ARCH}'/></svg>`)}")`;

/** Cusped temple arch: moving painting inside, layered gold / kumkum / ivory border, kalasam on top. */
export function TempleArch({ src, alt, className = '' }) {
  return (
    <div className={`temple ${className}`} role="img" aria-label={alt}>
      <svg viewBox="0 0 820 850" aria-hidden="true">
        <defs>
          <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8f6216" /><stop offset=".3" stopColor="#f0d28a" /><stop offset=".5" stopColor="#b8862b" />
            <stop offset=".72" stopColor="#f6dfa2" /><stop offset="1" stopColor="#8f6216" />
          </linearGradient>
        </defs>
        <g fill="none" strokeLinejoin="round">
          <path d={ARCH} stroke="url(#leaf)" strokeWidth="78" />
          <path d={ARCH} stroke="#fffaf0" strokeWidth="72" />
          <path d={ARCH} stroke="url(#leaf)" strokeWidth="54" />
          <path d={ARCH} stroke="#7a1d1a" strokeWidth="46" />
          <path d={ARCH} stroke="url(#leaf)" strokeWidth="16" />
        </g>
      </svg>
      <div className="temple__window" style={{ WebkitMaskImage: MASK, maskImage: MASK }}>
        <LivingPainting src={src} />
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} className="temple__petal" style={{ left: `${10 + ((i * 29) % 80)}%`, animationDuration: `${9 + (i % 4) * 2}s`, animationDelay: `${i * -2.3}s`, scale: `${0.7 + (i % 3) * 0.25}` }} />
        ))}
      </div>
      <svg viewBox="0 0 820 850" aria-hidden="true">
        <path d={ARCH} fill="none" stroke="#fff3cf" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 12" />
        <g fill="url(#leaf)" transform="translate(70)">
          <path d="M322 26 Q316 8 330 2 H350 Q364 8 358 26 Z" /><rect x="331" y="-6" width="18" height="8" rx="3" /><path d="M340 -34 Q350 -16 344 -6 H336 Q330 -16 340 -34Z" />
        </g>
      </svg>
    </div>
  );
}
