import { usePreferences } from '../preferences';
import '../styles/Services.css';

const services = [
  { icon: 'bi bi-code-slash' },
  { icon: 'bi bi-window-stack' },
  { icon: 'bi bi-palette' },
  { icon: 'bi bi-database' },
];

function Services() {
  const { copy } = usePreferences();

  return (
    <section id="services" className="services-section">
      <div className="container">

        <div className="section-title">
          <p>{copy.services.eyebrow}</p>
          <h2>{copy.services.title}</h2>
        </div>

        <div className="row g-4">
          {services.map((service, index) => {
            const item = copy.services.items[index];

            return (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="service-card h-100">

                  <div className="service-icon">
                    <i className={service.icon}></i>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Services;