import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../preferences';
import '../styles/Header.css';

const navigationItems = [
  { key: 'home', href: '#accueil', icon: 'bi-house-door-fill' },
  { key: 'about', href: '#apropos', icon: 'bi-person-fill' },
  { key: 'education', href: '#education', icon: 'bi-mortarboard-fill' },
  { key: 'skills', href: '#competences', icon: 'bi-lightning-charge-fill' },
  { key: 'services', href: '#services', icon: 'bi-briefcase-fill' },
  { key: 'projects', href: '#projets', icon: 'bi-folder-fill' },
  { key: 'contact', href: '#contact', icon: 'bi-envelope-fill' },
];

function Header() {
  const { language, setLanguage, theme, setTheme, copy } = usePreferences();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#accueil');
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    let frameId;

    const updateActiveSection = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = undefined;
        const marker = window.innerHeight * 0.35;
        let currentHref = navigationItems[0].href;

        for (const { href } of navigationItems) {
          const section = document.getElementById(href.slice(1));
          if (section && section.getBoundingClientRect().top <= marker) {
            currentHref = href;
          }
        }

        const isAtPageBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
        if (isAtPageBottom) {
          currentHref = navigationItems[navigationItems.length - 1].href;
        }

        setActiveHref(currentHref);
      });
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        return;
      }

      if (event.key === 'Tab') {
        const focusableElements = [
          ...drawerRef.current.querySelectorAll('a[href], button:not([disabled])'),
        ].filter((element) => element.tabIndex >= 0 && !element.hidden);
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (
          event.shiftKey &&
          (document.activeElement === firstElement ||
            !drawerRef.current.contains(document.activeElement))
        ) {
          event.preventDefault();
          lastElement?.focus();
        } else if (
          !event.shiftKey &&
          (document.activeElement === lastElement ||
            !drawerRef.current.contains(document.activeElement))
        ) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (menuButton?.getClientRects().length) {
        menuButton.focus();
      } else {
        document.querySelector('.desktop-navigation a')?.focus();
      }
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const desktopBreakpoint = window.matchMedia('(min-width: 992px)');
    const closeMenuOnDesktop = (event) => {
      if (event.matches) setIsMenuOpen(false);
    };

    desktopBreakpoint.addEventListener('change', closeMenuOnDesktop);
    return () => {
      desktopBreakpoint.removeEventListener('change', closeMenuOnDesktop);
    };
  }, []);

  const renderPreferenceControls = (className) => (
    <div className={`header-preferences ${className}`}>
      <button
        className="preference-button language-button"
        type="button"
        aria-label={copy.controls.switchLanguage}
        aria-pressed={language === 'en'}
        onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
      >
        {language === 'fr' ? 'EN' : 'FR'}
      </button>
      <button
        className="preference-button theme-button"
        type="button"
        aria-label={theme === 'dark' ? copy.controls.switchTheme : copy.controls.themeDark}
        aria-pressed={theme === 'light'}
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      >
        <i
          className={`bi ${theme === 'dark' ? 'bi-sun' : 'bi-moon-stars'}`}
          aria-hidden="true"
        ></i>
      </button>
    </div>
  );

  const renderNavigationLinks = (onNavigate, showIcons = false) =>
    navigationItems.map(({ key, href, icon }) => {
      const isActive = activeHref === href;

      return (
        <li className="nav-item" key={href}>
          <a
            className={`nav-link${isActive ? ' active' : ''}`}
            aria-current={isActive ? 'location' : undefined}
            href={href}
            onClick={onNavigate}
          >
            <span>{copy.nav[key]}</span>
            {showIcons && <i className={`bi ${icon}`} aria-hidden="true"></i>}
          </a>
        </li>
      );
    });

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
              aria-label={
                isMenuOpen ? copy.controls.closeMenu : copy.controls.openMenu
              }
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="navbar-collapse desktop-navigation">
              <ul className="navbar-nav ms-auto">
                {renderNavigationLinks()}
              </ul>
            </div>
            {renderPreferenceControls('desktop-preferences')}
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
          aria-label={copy.controls.closeMenu}
          tabIndex={-1}
          onClick={() => setIsMenuOpen(false)}
        />
        <aside
          ref={drawerRef}
          className="mobile-drawer"
          id="mobileNavigation"
          role="dialog"
          aria-modal="true"
          aria-label={copy.controls.menuDialog}
        >
          <button
            ref={closeButtonRef}
            className="mobile-drawer-close"
            type="button"
            aria-label={copy.controls.closeMenu}
            onClick={() => setIsMenuOpen(false)}
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>
          <nav aria-label={copy.controls.navigation}>
            <ul className="navbar-nav">
              {renderNavigationLinks(() => setIsMenuOpen(false), true)}
            </ul>
          </nav>
          {renderPreferenceControls('mobile-preferences')}
        </aside>
      </div>
    </>
  );
}

export default Header;
