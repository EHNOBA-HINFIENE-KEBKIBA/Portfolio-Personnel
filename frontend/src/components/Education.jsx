
import { usePreferences } from '../preferences';
import '../styles/Education.css';

const formations = [
  {
    numero: '01',
    periode: '2009 – 2016',
    etablissement: 'École évangélique Bourninbé',
  },
  {
    numero: '02',
    periode: '2016 – 2019',
    etablissement: 'Complexe Lycée-Collège évangélique Bourninbé',
  },
  {
    numero: '03',
    periode: '2019 – 2024',
    etablissement: 'Lycée-Collège protestant Kaardal',
  },
  {
    numero: '04',
    periode: '2024 – 2027',
    etablissement: 'Institut National des Sciences et Techniques d’Abéché (INSTA)',
  },
];

function Education() {
  const { copy } = usePreferences();

  return (
    <section id="education" className="education-section">
      <div className="container">

        <div className="section-title">
          <p>{copy.education.eyebrow}</p>
          <h2>{copy.education.title}</h2>
          <span>{copy.education.intro}</span>
        </div>

        <div className="education-grid">
          {formations.map((formation, index) => {
            const item = copy.education.items[index];

            return (
              <article
                className="education-card"
                key={formation.numero}
                aria-label={`${item.level}, ${formation.periode}`}
              >
                <div className="education-card-top">
                  <span className="education-number">
                    {formation.numero}
                  </span>
                  <span className="education-status">
                    {item.status}
                  </span>
                </div>

                <span className="education-period">
                  {formation.periode}
                </span>

                <h3>{item.level}</h3>

                <h4>{formation.etablissement}</h4>

                <p className="education-location">
                  <i className="bi bi-geo-alt" aria-hidden="true"></i>
                  <span>{item.location}</span>
                </p>

                <p className="education-description">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Education;
