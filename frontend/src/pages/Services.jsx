import '../styles/Services.css';

const services = [
  {
    icon: 'bi bi-code-slash',
    title: 'Développement web',
    description:
      'Création de sites web modernes, responsives et adaptés aux besoins des utilisateurs.',
  },
  {
    icon: 'bi bi-window-stack',
    title: "Développement d'applications",
    description:
      'Conception d’applications web pour faciliter la gestion et automatiser certaines tâches.',
  },
  {
    icon: 'bi bi-palette',
    title: 'Conception UI/UX',
    description:
      'Création de maquettes et de prototypes d’interfaces modernes avec Figma.',
  },
  {
    icon: 'bi bi-database',
    title: 'Gestion de bases de données',
    description:
      'Conception, organisation et gestion de bases de données pour les applications.',
  },
];

function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">

        <div className="section-title">
          <p>CE QUE JE PROPOSE</p>
          <h2>Mes services</h2>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="service-card h-100">

                <div className="service-icon">
                  <i className={service.icon}></i>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;