
import '../styles/Contact.css';

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get('website')) {
      form.reset();
      return;
    }

    const nom = formData.get('nom');
    const email = formData.get('email');
    const sujet = formData.get('sujet');
    const message = formData.get('message');
    const body = `Nom : ${nom}\nE-mail : ${email}\n\n${message}`;
    const mailto = `mailto:ehnobahinfiene@gmail.com?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">

        <div className="section-title">
          <p>RESTONS EN CONTACT</p>
          <h2>Me contacter</h2>
          <span>
            Vous avez un projet ou une opportunité à partager ?
            N'hésitez pas à me contacter.
          </span>
        </div>

        <div className="row g-4">

          {/* INFORMATIONS DE CONTACT */}
          <div className="col-lg-5">
            <div className="contact-info">

              <h3>Entrons en contact</h3>

              <p>
                Je reste disponible pour échanger autour de projets,
                de collaborations et d'opportunités professionnelles.
              </p>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-envelope"></i>
                </div>
                <div>
                  <h4>E-mail</h4>
                  <span>ehnobahinfiene@gmail.com</span>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-github"></i>
                </div>
                <div>
                  <h4>GitHub</h4>
                  <a href="https://github.com/EHNOBA-HINFIENE-KEBKIBA" target="_blank" rel="noopener noreferrer">
                    Voir mon profil
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-linkedin"></i>
                </div>
                <div>
                  <a href="https://www.linkedin.com/in/ehnoba-hinfiene-kebkiba-b078573a5/" target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-facebook"></i>
                </div>
                <div>
                  <h4>Facebook</h4>
                  <a href="https://www.facebook.com/kebkiba.ehnobahinfine" target="_blank" rel="noopener noreferrer">
                    Voir mon profil
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-whatsapp"></i>
                </div>
                <div>
                  <h4>WhatsApp</h4>
                  <a href="https://wa.me/23566822338" target="_blank" rel="noopener noreferrer">
                    Écrire sur WhatsApp
                  </a>
                </div>
              </div>


              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-telephone"></i>
                </div>
                <div>
                  <h4>Téléphone </h4>
                  <a href="tel:+23566822338">+235 66 82 23 38</a> <span>&</span> <a href="tel:+23599486157">+235 99 48 61 57</a>
                 </div>
              </div>


            </div>
          </div>

          {/* FORMULAIRE */}
          <div className="col-lg-7">
            <div className="contact-form">

              <h3>Envoyer un message</h3>

              <form onSubmit={handleSubmit}>
                <div className="contact-honeypot" aria-hidden="true">
                  <label htmlFor="website">Site web</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex="-1"
                    autoComplete="off"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="nom" className="form-label">
                    Votre nom
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="nom"
                    name="nom"
                    placeholder="Entrez votre nom"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Votre adresse e-mail
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    placeholder="exemple@email.com"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="sujet" className="form-label">
                    Sujet
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="sujet"
                    name="sujet"
                    placeholder="Objet de votre message"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    Votre message
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Écrivez votre message ici..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="contact-btn">
                  Envoyer le message
                  <i className="bi bi-send"></i>
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>

      <div className="floating-contact" aria-label="Contacts rapides">
        <a
          href="mailto:ehnobahinfiene@gmail.com"
          className="floating-contact-button floating-mail"
          aria-label="Envoyer un e-mail"
        >
          <i className="bi bi-envelope-fill" aria-hidden="true"></i>
          <span>E-mail</span>
        </a>

        <a
          href="https://wa.me/23566822338"
          className="floating-contact-button floating-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter via WhatsApp"
        >
          <i className="bi bi-whatsapp" aria-hidden="true"></i>
          <span>WhatsApp</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
