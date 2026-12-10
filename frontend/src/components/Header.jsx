import { useEffect, useRef, useState } from 'react';
import '../styles/Header.css';

const navigationItems = [
  { label: 'Accueil', href: '#accueil', icon: 'bi-house-door-fill', active: true },
  { label: 'À propos', href: '#apropos', icon: 'bi-person-fill' },
  { label: 'Éducation', href: '#education', icon: 'bi-mortarboard-fill' },
  { label: 'Compétences', href: '#competences', icon: 'bi-lightning-charge-fill' },
  { label: 'Services', href: '#services', icon: 'bi-briefcase-fill' },
  { label: 'Projets', href: '#projets', icon: 'bi-folder-fill' },
  { label: 'Contact', href: '#contact', icon: 'bi-envelope-fill' },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      menuButton?.focus();
    };
  }, [isMenuOpen]);

  const renderNavigationLinks = (onNavigate, showIcons = false) =>
    navigationItems.map(({ label, href, icon, active }) => (
      <li className="nav-item" key={href}>
        <a
          className={`nav-link${active ? ' active' : ''}`}
          aria-current={active ? 'page' : undefined}
          href={href}
          onClick={onNavigate}
        >
          <span>{label}</span>
          {showIcons && <i className={`bi ${icon}`} aria-hidden="true"></i>}
        </a>
      </li>
    ));

  return (
    <>
      <header className="header-section">
        <nav className="navbar navbar-expand-lg navbar-dark">
          <div className="container">
            <a className="navbar-brand fw-bold" href="#accueil">
              Keb<span>.Dev</span>
            </a>

            <button
              ref={menuButtonRef}
              className="navbar-toggler"
              type="button"
              aria-controls="mobileNavigation"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="navbar-collapse desktop-navigation">
              <ul className="navbar-nav ms-auto">
                {renderNavigationLinks()}
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <div
        className={`mobile-drawer-layer${isMenuOpen ? ' is-open' : ''}`}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <button
          className="mobile-drawer-backdrop"
          type="button"
          aria-label="Fermer le menu"
          tabIndex={-1}
          onClick={() => setIsMenuOpen(false)}
        />
        <aside
          className="mobile-drawer"
          id="mobileNavigation"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
        >
          <button
            ref={closeButtonRef}
            className="mobile-drawer-close"
            type="button"
            aria-label="Fermer le menu"
            onClick={() => setIsMenuOpen(false)}
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>
          <nav aria-label="Navigation principale">
            <ul className="navbar-nav">
              {renderNavigationLinks(() => setIsMenuOpen(false), true)}
            </ul>
          </nav>
        </aside>
      </div>
    </>
  );
}

export default Header;
