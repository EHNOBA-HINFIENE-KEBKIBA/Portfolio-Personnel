
import { usePreferences } from '../preferences';
import '../styles/About.css';

function About() {
  const { copy } = usePreferences();

  return (
    <section id="apropos" className="about-section">
      <div className="container">

        <div className="section-title">
          <p>{copy.about.eyebrow}</p>
          <h2>{copy.about.title}</h2>
        </div>

        <div className="row align-items-stretch g-4">

          {/* PRESENTATION A GAUCHE */}
          <div className="col-lg-7">
            <div className="about-intro h-100">
              <span className="about-label">{copy.about.presentation}</span>

              <h3>
                {copy.about.headline}
                <span>{copy.about.headlineSuffix}</span>
              </h3>

              {copy.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <a href="#contact" className="btn btn-primary mt-3">
                {copy.about.contactButton}
              </a>
            </div>
          </div>

          {/* INFORMATIONS A DROITE */}
          <div className="col-lg-5">
            <div className="about-details h-100">
              <span className="about-label">{copy.about.journey}</span>

              <h4>{copy.about.detailsTitle}</h4>

              {copy.about.details.map(({ label, value }) => (
                <div className="about-info-item" key={label}>
                  <strong>{label}</strong>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
