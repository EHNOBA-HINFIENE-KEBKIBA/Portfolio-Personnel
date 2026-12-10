
import { usePreferences } from '../preferences';
import '../styles/Competences.css';

function Competences() {
  const { copy } = usePreferences();

  return (
    <section id="competences" className="competences-section">
      <div className="container">

        <div className="section-title">
          <p>{copy.skills.eyebrow}</p>
          <h2>{copy.skills.title}</h2>
        </div>

        <div className="row g-4">

          {/* DEVELOPPEMENT WEB */}
          <div className="col-md-6 col-lg-3">
            <div className="competence-card">
              <h3>{copy.skills.web}</h3>

              <div className="competence-list">
                <div className="competence-item">
                  <i className="devicon-html5-plain colored"></i>
                  <span>HTML5</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-css3-plain colored"></i>
                  <span>CSS3</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-javascript-plain colored"></i>
                  <span>JavaScript</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-react-original colored"></i>
                  <span>React</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-bootstrap-plain colored"></i>
                  <span>Bootstrap</span>
                </div>
              </div>
            </div>
          </div>

          {/* BACKEND */}
          <div className="col-md-6 col-lg-3">
            <div className="competence-card">
              <h3>Backend</h3>

              <div className="competence-list">
                <div className="competence-item">
                  <i className="devicon-python-plain colored"></i>
                  <span>Python</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-django-plain colored"></i>
                  <span>Django</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-php-plain colored"></i>
                  <span>PHP</span>
                </div>
              </div>
            </div>
          </div>

          {/* BASES DE DONNEES */}
          <div className="col-md-6 col-lg-3">
            <div className="competence-card">
              <h3>{copy.skills.databases}</h3>

              <div className="competence-list">
                <div className="competence-item">
                  <i className="devicon-mysql-plain colored"></i>
                  <span>MySQL</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-mariadb-original colored"></i>
                  <span>MariaDB</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-azuresqldatabase-plain colored"></i>
                  <span>SQL</span>
                </div>
              </div>
            </div>
          </div>

          {/* OUTILS ET TECHNOLOGIES */}
          <div className="col-md-6 col-lg-3">
            <div className="competence-card">
              <h3>{copy.skills.tools}</h3>

              <div className="competence-list">
                <div className="competence-item">
                  <i className="devicon-git-plain colored"></i>
                  <span>Git</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-github-original"></i>
                  <span>GitHub</span>
                </div>

                <div className="competence-item">
                  <i className="devicon-flutter-plain colored"></i>
                  <span>Flutter</span>
                  <small>{copy.skills.learning}</small>
                </div>

                <div className="competence-item">
                  <i className="devicon-dart-plain colored"></i>
                  <span>Dart</span>
                  <small>{copy.skills.learning}</small>
                </div>
                <div className="competence-item">
                    <i className="devicon-figma-plain colored"></i>
                    <span>Figma</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Competences;
