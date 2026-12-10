
import { usePreferences } from '../preferences';
import '../styles/Footer.css';

function Footer() {
  const { copy } = usePreferences();

  return (
    <footer className="footer-section">
      <div className="container">

        <div className="row g-4">

          {/* IDENTITÉ */}
          <div className="col-lg-3 col-md-6">
            <a href="#accueil" className="footer-brand">
              Keb<span>.Dev</span>
            </a>

            <p className="footer-description">{copy.footer.description}</p>
          </div>

          {/* NAVIGATION EN DEUX COLONNES */}
          <div className="col-lg-3 col-md-6">
            <h4 className="footer-title">{copy.footer.navigation}</h4>

            <div className="footer-navigation">
              <div className="footer-links">
                <a href="#accueil">{copy.nav.home}</a>
                <a href="#apropos">{copy.nav.about}</a>
                <a href="#education">{copy.nav.education}</a>
                <a href="#competences">{copy.nav.skills}</a>
              </div>

              <div className="footer-links">
                <a href="#services">{copy.nav.services}</a>
                <a href="#projets">{copy.nav.projects}</a>
                <a href="#contact">{copy.nav.contact}</a>
              </div>
            </div>
          </div>

          {/* CONTACT */}
          <div className="col-lg-3 col-md-6">
            <h4 className="footer-title">{copy.footer.contact}</h4>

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
            <h4 className="footer-title">{copy.footer.social}</h4>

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
            {copy.footer.rights}
          </p>

          <a href="#accueil" className="footer-back-top">
            {copy.footer.backToTop}
            <i className="bi bi-arrow-up"></i>
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
