
import '../styles/Header.css';

function Header() {
  return (
    <header className="header-section">
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">

          {/* Logo */}
          <a className="navbar-brand fw-bold" href="#accueil">
            EHK-<span>EHNOBA</span>
          </a>

          {/* Bouton du menu mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarPortfolio"
            aria-controls="navbarPortfolio"
            aria-expanded="false"
            aria-label="Ouvrir le menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation */}
          <div className="collapse navbar-collapse" id="navbarPortfolio">
            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <a className="nav-link active"
                   aria-current="page" href="#accueil">
                  Accueil
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#apropos">
                  À propos
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#education">
                  Éducation
                </a>
                </li>
              <li className="nav-item">
                <a className="nav-link" href="#competences">
                  Compétences
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#services">
                  Services
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#projets">
                  Projets
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </header>
  );
}

export default Header;
