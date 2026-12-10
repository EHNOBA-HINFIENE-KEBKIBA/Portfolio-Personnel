
import '../styles/Education.css';

const formations = [
  {
    numero: '01',
    periode: '2009 – 2016',
    niveau: 'Études primaires',
    etablissement: 'École évangélique Bourninbé',
    lieu: 'Léré, Tchad',
    description: 'Cycle d’enseignement primaire.',
    statut: 'Terminé',
  },
  {
    numero: '02',
    periode: '2016 – 2019',
    niveau: 'Études secondaires – Collège',
    etablissement: 'Complexe Lycée-Collège évangélique Bourninbé',
    lieu: 'Léré, Tchad',
    description: 'Formation au cycle secondaire.',
    statut: 'Terminé',
  },
  {
    numero: '03',
    periode: '2019 – 2024',
    niveau: 'Études secondaires – Lycée',
    etablissement: 'Lycée-Collège protestant Kaardal',
    lieu: 'Léré, Tchad',
    description: 'Obtention du Baccalauréat scientifique en 2024.',
    statut: 'Diplôme obtenu',
  },
  {
    numero: '04',
    periode: '2024 – 2027',
    niveau: 'Études universitaires',
    etablissement: 'Institut National des Sciences et Techniques d’Abéché (INSTA)',
    lieu: 'Abéché, Tchad',
    description: 'Génie informatique, option Génie logiciel. Licence 3 en cours de finalisation.',
    statut: 'En cours',
  },
];

function Education() {
  return (
    <section id="education" className="education-section">
      <div className="container">

        <div className="section-title">
          <p>MON PARCOURS</p>
          <h2>Parcours éducatif</h2>
          <span>
            De mes premières années scolaires à ma formation
            universitaire, découvrez les étapes de mon parcours.
          </span>
        </div>

        <div className="education-grid">
          {formations.map((formation) => (
            <article
              className="education-card"
              key={formation.numero}
              aria-label={`${formation.niveau}, ${formation.periode}`}
            >

              <div className="education-card-top">
                <span className="education-number">
                  {formation.numero}
                </span>
                <span className="education-status">
                  {formation.statut}
                </span>
              </div>

              <span className="education-period">
                {formation.periode}
              </span>

              <h3>{formation.niveau}</h3>

              <h4>{formation.etablissement}</h4>

              <p className="education-location">
                <i className="bi bi-geo-alt" aria-hidden="true"></i>
                <span>{formation.lieu}</span>
              </p>

              <p className="education-description">
                {formation.description}
              </p>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;
