
import '../styles/Home.css';

function Home() {
  return (
    <section id="accueil" className="home-section">
      <div className="container">
        <div className="row align-items-center">

          {/* Présentation */}
          <div className="col-lg-7 order-2 order-lg-1">
            <p className="intro-text">
              BIENVENUE SUR MON PORTFOLIO
            </p>

            <h1>
              Bonjour, je suis{' '}
              <span>EHNOBA HINFIENE KEBKIBA</span>
            </h1>

            <h2>Développeur full-stack</h2>

            <p className="description">
              Passionné par le développement logiciel, les nouvelles
              technologies et l’intelligence artificielle, je conçois
              des solutions numériques innovantes pour répondre aux
              défis du quotidien. Curieux et toujours animé par l'envie
              d'apprendre, j'explore constamment de nouvelles
              technologies afin d'améliorer mes compétences et de
              transformer mes idées en projets concrets. Mon objectif
              est de créer des applications utiles, modernes et
              performantes, tout en contribuant à l'évolution du monde
              numérique.
            </p>

            <div className="home-buttons">
              <a href="#projets" className="btn btn-primary">
                Découvrir mes projets
                <i className="bi bi-arrow-down-right"></i>
              </a>

              <a href="#contact" className="btn btn-outline-info">
                Me contacter
                <i className="bi bi-envelope"></i>
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="col-lg-5 text-center order-1 order-lg-2">
            <div className="home-portrait" aria-label="Développeur Full-Stack">
              <div className="portrait-glow"></div>
              <div className="portrait-initials">
                <img
                  src={`${import.meta.env.BASE_URL}images/profile.webp`}
                  alt="EHNOBA HINFIENE KEBKIBA"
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
