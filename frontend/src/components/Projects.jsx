
import { usePreferences } from '../preferences';
import '../styles/Projets.css';
import projets from '../data/projets';

function Projets() {
  const { copy } = usePreferences();

  return (
    <section id="projets" className="projets-section">
      <div className="container">

        <div className="section-title">
          <p>{copy.projects.eyebrow}</p>
          <h2>{copy.projects.title}</h2>
          <span>{copy.projects.intro}</span>
        </div>

        <div className="row g-4">
          {projets.map((projet) => {
            const localizedProject = copy.projects.items[projet.id];

            return (
              <div className="col-md-6 col-lg-4" key={projet.id}>
                <article className="projet-card h-100">

                  <div className="projet-card-header">
                    <div className="projet-icon">
                      <i className="bi bi-code-square"></i>
                    </div>

                    <span
                      className={`projet-status ${
                        projet.statut === 'Réalisé'
                          ? 'status-done'
                          : 'status-progress'
                      }`}
                    >
                      {localizedProject.status}
                    </span>
                  </div>

                  <div className="projet-content">
                    <span className="projet-category">
                      {localizedProject.category}
                    </span>

                    <h3>{localizedProject.title}</h3>

                    <p>{localizedProject.description}</p>

                    <div className="projet-technologies">
                      {projet.technologies.map((tech, index) => (
                        <span key={index}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="projet-links">
                    {projet.github && (
                      <a href={projet.github} target="_blank" rel="noreferrer">
                        <i className="bi bi-github"></i> {copy.projects.source}
                      </a>
                    )}

                    {projet.demo && (
                      <a href={projet.demo} target="_blank" rel="noreferrer">
                        <i className="bi bi-box-arrow-up-right"></i>{' '}
                        {copy.projects.demo}
                      </a>
                    )}
                  </div>

                </article>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Projets;
