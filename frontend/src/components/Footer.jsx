
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">

        <div className="row g-4">

          {/* IDENTITÉ */}
          <div className="col-lg-3 col-md-6">
            <a href="#accueil" className="footer-brand">
              EHK-<span>EHNOBA</span>
            </a>

            <p className="footer-description">
              Développeur Full-Stack passionné par le développement
              informatique, la Data et l'intelligence artificielle.
              Je conçois des solutions numériques modernes et utiles.
            </p>
          </div>

          {/* NAVIGATION EN DEUX COLONNES */}
          <div className="col-lg-3 col-md-6">
            <h4 className="footer-title">Navigation</h4>

            <div className="footer-navigation">
              <div className="footer-links">
                <a href="#accueil">Accueil</a>
                <a href="#apropos">À propos</a>
                <a href="#education">Formation</a>
                <a href="#competences">Compétences</a>
              </div>

              <div className="footer-links">
                <a href="#services">Services</a>
                <a href="#projets">Projets</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
          </div>

          {/* CONTACT */}
          <div className="col-lg-3 col-md-6">
            <h4 className="footer-title">Me contacter</h4>

            <div className="footer-contact">

              <a href="mailto:ehnobahinfiene@gmail.com">
                <i className="bi bi-envelope"></i>
                <span>ehnobahinfiene@gmail.com</span>
              </a>

              <a href="tel:+23566822338">
                <i className="bi bi-telephone"></i>
                <span>+235 66 82 23 38</span>
              </a>

              <a href="tel:+23599486157">
                <i className="bi bi-telephone"></i>
                <span>+235 99 48 61 57</span>
              </a>

              <a
                href="https://wa.me/23566822338"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-whatsapp"></i>
                <span>WhatsApp</span>
              </a>

            </div>

          </div>

          {/* RÉSEAUX SOCIAUX */}
          <div className="col-lg-3 col-md-6">
            <h4 className="footer-title">Réseaux sociaux</h4>

            <div className="footer-socials">
              <a
                href="https://github.com/EHNOBA-HINFIENE-KEBKIBA"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>

              <a
                href="https://www.linkedin.com/in/ehnoba-hinfiene-kebkiba-b078573a5/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>

              <a
                href="https://www.facebook.com/kebkiba.ehnobahinfine"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook"></i>
              </a>
            </div>
          </div>

        </div>

        <hr className="footer-divider" />

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} EHK-EHNOBA.
            Tous droits réservés.
          </p>

          <a href="#accueil" className="footer-back-top">
            Retour en haut
            <i className="bi bi-arrow-up"></i>
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
