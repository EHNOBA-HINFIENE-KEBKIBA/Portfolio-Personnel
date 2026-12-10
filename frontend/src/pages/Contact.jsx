
import { usePreferences } from '../preferences';
import '../styles/Contact.css';

function Contact() {
  const { copy } = usePreferences();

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
    const body = `${copy.contact.emailBodyName}: ${nom}\n${copy.contact.emailBodyEmail}: ${email}\n\n${message}`;
    const mailto = `mailto:ehnobahinfiene@gmail.com?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">

        <div className="section-title">
          <p>{copy.contact.eyebrow}</p>
          <h2>{copy.contact.title}</h2>
          <span>{copy.contact.intro}</span>
        </div>

        <div className="row g-4">

          {/* INFORMATIONS DE CONTACT */}
          <div className="col-lg-5">
            <div className="contact-info">

              <h3>{copy.contact.invitation}</h3>

              <p>{copy.contact.availability}</p>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-envelope"></i>
                </div>
                <div>
                  <h4>{copy.contact.email}</h4>
                  <span>ehnobahinfiene@gmail.com</span>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-github"></i>
                </div>
                <div>
                  <h4>{copy.contact.github}</h4>
                  <a href="https://github.com/EHNOBA-HINFIENE-KEBKIBA" target="_blank" rel="noopener noreferrer">
                    {copy.contact.viewProfile}
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-linkedin"></i>
                </div>
                <div>
                  <a href="https://www.linkedin.com/in/ehnoba-hinfiene-kebkiba-b078573a5/" target="_blank" rel="noopener noreferrer">
                    {copy.contact.linkedin}
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-facebook"></i>
                </div>
                <div>
                  <h4>{copy.contact.facebook}</h4>
                  <a href="https://www.facebook.com/kebkiba.ehnobahinfine" target="_blank" rel="noopener noreferrer">
                    {copy.contact.viewProfile}
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-whatsapp"></i>
                </div>
                <div>
                  <h4>{copy.contact.whatsapp}</h4>
                  <a href="https://wa.me/23566822338" target="_blank" rel="noopener noreferrer">
                    {copy.contact.writeWhatsapp}
                  </a>
                </div>
              </div>


              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-telephone"></i>
                </div>
                <div>
                  <h4>{copy.contact.phone}</h4>
                  <a href="tel:+23566822338">+235 66 82 23 38</a> <span>&</span> <a href="tel:+23599486157">+235 99 48 61 57</a>
                 </div>
              </div>


            </div>
          </div>

          {/* FORMULAIRE */}
          <div className="col-lg-7">
            <div className="contact-form">

              <h3>{copy.contact.formTitle}</h3>

              <form onSubmit={handleSubmit}>
                <div className="contact-honeypot" aria-hidden="true">
                  <label htmlFor="website">{copy.contact.website}</label>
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
                    {copy.contact.name}
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="nom"
                    name="nom"
                    placeholder={copy.contact.namePlaceholder}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    {copy.contact.emailLabel}
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    placeholder={copy.contact.emailPlaceholder}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="sujet" className="form-label">
                    {copy.contact.subject}
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="sujet"
                    name="sujet"
                    placeholder={copy.contact.subjectPlaceholder}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    {copy.contact.message}
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="5"
                    placeholder={copy.contact.messagePlaceholder}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="contact-btn">
                  {copy.contact.send}
                  <i className="bi bi-send"></i>
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>

      <div className="floating-contact" aria-label={copy.contact.quickContacts}>
        <a
          href="mailto:ehnobahinfiene@gmail.com"
          className="floating-contact-button floating-mail"
          aria-label={copy.contact.sendEmail}
        >
          <i className="bi bi-envelope-fill" aria-hidden="true"></i>
          <span>{copy.contact.email}</span>
        </a>

        <a
          href="https://wa.me/23566822338"
          className="floating-contact-button floating-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.contact.contactWhatsapp}
        >
          <i className="bi bi-whatsapp" aria-hidden="true"></i>
          <span>WhatsApp</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
