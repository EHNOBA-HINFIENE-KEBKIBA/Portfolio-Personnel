
import { usePreferences } from '../preferences';
import '../styles/Home.css';

function Home() {
  const { copy } = usePreferences();

  return (
    <section id="accueil" className="home-section">
      <div className="container">
        <div className="row align-items-center">

          {/* Présentation */}
          <div className="col-lg-7 order-2 order-lg-1">
            <p className="intro-text">{copy.home.intro}</p>

            <h1>
              {copy.home.greeting}{' '}
              <span>EHNOBA HINFIENE KEBKIBA</span>
            </h1>

            <h2>{copy.home.role}</h2>

            <p className="description">{copy.home.description}</p>

            <div className="home-buttons">
              <a href="#projets" className="btn btn-primary">
                {copy.home.projectsButton}
                <i className="bi bi-arrow-down-right"></i>
              </a>

              <a href="#contact" className="btn btn-outline-info">
                {copy.home.contactButton}
                <i className="bi bi-envelope"></i>
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="col-lg-5 text-center order-1 order-lg-2">
            <div className="home-portrait" aria-label={copy.home.role}>
              <div className="portrait-glow"></div>
              <div className="portrait-initials">
                <img
                  src={`${import.meta.env.BASE_URL}images/profile.webp`}
                  alt={copy.home.portraitAlt}
                />
              </div>
              <span className="tech-badge tech-badge-react">
                <i className="devicon-react-original"></i>
              </span>
              <span className="tech-badge tech-badge-python">
                <i className="devicon-python-plain"></i>
              </span>
              <span className="tech-badge tech-badge-git">
                <i className="devicon-git-plain"></i>
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Home;
