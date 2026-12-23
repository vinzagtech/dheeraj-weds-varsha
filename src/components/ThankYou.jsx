import { Lotus } from './Decor.jsx';

const parentName = (p) => (p?.name ? `${p.late ? 'Late ' : ''}${p.name}` : '');

/** Thanks to both families. Data: site.thanks + parents from bride/groom. */
export default function ThankYou({ site }) {
  const t = site.thanks;
  if (!t) return null;
  const sides = [['bride', "Bride's Family"], ['groom', "Groom's Family"]].map(([key, label]) => ({
    key,
    label: t[key]?.label || label,
    parents: [parentName(site[key]?.father), parentName(site[key]?.mother)].filter(Boolean),
    members: t[key]?.members || []
  }));

  return (
    <section className="section thanks" id="thanks">
      <div className="container thanks__card reveal">
        {['tl', 'tr', 'bl', 'br'].map((c) => <span key={c} className={`corner corner--${c}`} aria-hidden="true" />)}
        <Lotus size={90} />
        <p className="eyebrow">Thank you</p>
        <h2 className="section__title script">{t.title || 'With Love & Gratitude'}</h2>
        <p className="thanks__ml" lang="ml">ഹൃദയം നിറഞ്ഞ നന്ദി</p>
        {t.message && <p className="lead">{t.message}</p>}
        <div className="thanks__families">
          {sides.map((s) => (
            <div className="thanks__side" key={s.key}>
              <h3>{s.label}</h3>
              {s.parents.length > 0 && <p className="thanks__parents">{s.parents.join(' & ')}</p>}
              {s.members.length > 0 && <ul>{s.members.map((m) => <li key={m}>{m}</li>)}</ul>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
