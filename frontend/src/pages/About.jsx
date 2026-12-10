
import '../styles/About.css';

function About() {
  return (
    <section id="apropos" className="about-section">
      <div className="container">

        <div className="section-title">
          <p>QUI SUIS-JE ?</p>
          <h2>À propos de moi</h2>
        </div>

        <div className="row align-items-stretch g-4">

          {/* PRESENTATION A GAUCHE */}
          <div className="col-lg-7">
            <div className="about-intro h-100">
              <span className="about-label">MA PRESENTATION</span>

              <h3>
                Étudiant en génie logiciel
                <span> & Développeur Full-Stack</span>
              </h3>

              <p>
                Je suis EHNOBA HINFIENE KEBKIBA, étudiant en informatique,
                spécialisé en génie logiciel à l'Institut National des
                Sciences et Techniques d'Abéché (INSTA). Je suis actuellement
                en Licence 3, en cours de finalisation.
              </p>

              <p>
                Passionné par le développement informatique, je m'intéresse
                particulièrement à la conception et au développement
                d'applications web et de solutions numériques. Je porte
                également un intérêt particulier à l'intelligence artificielle
                et aux nouvelles technologies.
              </p>

              <p>
                À travers mes projets personnels et mes apprentissages,
                je cherche continuellement à renforcer mes compétences
                techniques et à relever de nouveaux défis. Mon ambition
                est de concevoir des solutions modernes, utiles et
                performantes, capables de répondre à des besoins réels.
              </p>

              <a href="#contact" className="btn btn-primary mt-3">
                Me contacter
              </a>
            </div>
          </div>

          {/* INFORMATIONS A DROITE */}
          <div className="col-lg-5">
            <div className="about-details h-100">
              <span className="about-label">MON PARCOURS</span>

              <h4>Informations personnelles</h4>

              <div className="about-info-item">
                <strong>Nom complet</strong>
                <span>EHNOBA HINFIENE KEBKIBA</span>
              </div>

              <div className="about-info-item">
                <strong>Établissement</strong>
                <span>INSTA - Abéché</span>
              </div>

              <div className="about-info-item">
                <strong>Département</strong>
                <span>Informatique</span>
              </div>

              <div className="about-info-item">
                <strong>Filière</strong>
                <span>Génie logiciel</span>
              </div>

              <div className="about-info-item">
                <strong>Niveau d'études</strong>
                <span>Licence 3 en cours de finalisation</span>
              </div>

              <div className="about-info-item">
                <strong>Profil</strong>
                <span>Développeur Full-Stack</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
