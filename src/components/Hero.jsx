import { dotDate, longDate } from '../lib/format.js';
import { HangingLamp, JasmineStrings, KasavuBand, TempleArch } from './Decor.jsx';

/** Radha Krishna on a swaying swing in a temple arch on kasavu cream, between jasmine strings and hanging lamps. */
export default function Hero({ site, names }) {
  return (
    <section className="hero" id="home">
      <JasmineStrings />
      <HangingLamp className="hanging--l" />
      <HangingLamp className="hanging--r" />
      <div className="hero__content">
        <TempleArch className="hero__arch reveal" src={site.photos?.hero} video={site.photos?.heroVideo} alt="Radha and Krishna together on a flower-decked swing beside a lotus pond" />
        <div className="hero__text">
          <p className="hero__ml reveal" lang="ml" style={{ '--d': '.5s' }}>ശുഭ വിവാഹം</p>
          <p className="eyebrow reveal" style={{ '--d': '.6s' }}>We're getting married</p>
          <h1 className="script hero__names">
            <span className="reveal" style={{ '--d': '.7s' }}>{names.groom}</span>
            <span className="amp reveal" style={{ '--d': '.9s' }}>&amp;</span>
            <span className="reveal" style={{ '--d': '1.1s' }}>{names.bride}</span>
          </h1>
          <div className="ornament reveal" style={{ '--d': '1.3s' }} aria-hidden="true"><span>❖</span></div>
          <p className="hero__date reveal" style={{ '--d': '1.4s' }}>{dotDate(site.wedding?.date)}</p>
          <p className="hero__sub reveal" style={{ '--d': '1.5s' }}>{longDate(site.wedding?.date)}</p>
        </div>
      </div>
      <KasavuBand className="hero__band" />
    </section>
  );
}
