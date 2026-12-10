
import '../styles/Projets.css';
import projets from '../data/projets';

function Projets() {
  return (
    <section id="projets" className="projets-section">
      <div className="container">

        <div className="section-title">
          <p>MES RÉALISATIONS</p>
          <h2>Mes projets</h2>
          <span>
            Découvrez quelques projets réalisés dans le cadre de mon
            parcours académique et personnel.
          </span>
        </div>

        <div className="row g-4">
          {projets.map((projet) => (
            <div className="col-md-6 col-lg-4" key={projet.id}>
              <article className="projet-card h-100">

                <div className="projet-card-header">
                  <div className="projet-icon">
                    <i className="bi bi-code-square"></i>
                  </div>

                  <span
                    className={`projet-status ${
                      projet.statut === 'Réalisé' ? 'status-done' : 'status-progress'
                    }`}
                  >
                    {projet.statut}
                  </span>
                </div>

                <div className="projet-content">
                  <span className="projet-category">
                    {projet.categorie}
                  </span>

                  <h3>{projet.titre}</h3>

                  <p>{projet.description}</p>

                  <div className="projet-technologies">
                    {projet.technologies.map((tech, index) => (
                      <span key={index}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="projet-links">
                  {projet.github && (
                    <a href={projet.github} target="_blank" rel="noreferrer">
                      <i className="bi bi-github"></i> Code source
                    </a>
                  )}

                  {projet.demo && (
                    <a href={projet.demo} target="_blank" rel="noreferrer">
                      <i className="bi bi-box-arrow-up-right"></i> Démo
                    </a>
                  )}
                </div>

              </article>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projets;
