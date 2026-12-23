import { Nilavilakku } from './Decor.jsx';

const parentName = (p) => (p?.name ? `${p.late ? 'Late ' : ''}${p.name}` : '');

function Person({ person, relation }) {
  const parents = [parentName(person.father), parentName(person.mother)].filter(Boolean);
  return (
    <div className="family reveal">
      <h2 className="family__name">{person.name}</h2>
      {parents.length > 0 && (
        <p className="family__parents"><span className="family__rel">{relation}</span>{parents.join(' & ')}</p>
      )}
    </div>
  );
}

export default function Invitation({ site, guest }) {
  const { bride = {}, groom = {} } = site;
  const text = site.invite?.text || 'Together with our families, we joyfully invite you to celebrate our wedding';

  return (
    <section className="section invitation" id="invitation">
      <div className="container">
        <div className="invocation reveal" aria-hidden="true">
          <Nilavilakku size={46} /><span>ॐ</span><Nilavilakku size={46} />
        </div>
        <p className="eyebrow reveal">{guest ? `Dear ${guest},` : 'With the blessings of the Almighty'}</p>
        <p className="invitation__text reveal">{text}</p>
        <div className="families">
          <Person person={groom} relation="Son of" />
          <span className="families__amp script reveal" aria-hidden="true">&amp;</span>
          <Person person={bride} relation="Daughter of" />
        </div>
        <p className="invitation__ml reveal" lang="ml">
          നിങ്ങളുടെ സാന്നിധ്യവും അനുഗ്രഹവും ഞങ്ങളുടെ വിവാഹത്തിന് ഏറ്റവും വലിയ സമ്മാനമാണ്.
        </p>
      </div>
    </section>
  );
}
