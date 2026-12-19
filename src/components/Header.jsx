import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Lock, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SITE_CONFIG } from '../data/siteConfig';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Clients', to: '/clients' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuOpen = menuOpenPath === location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill
  )}`;

  return (
    <>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>{SITE_CONFIG.subtitle}</span>
          <div className="top-strip-links">
            <a className="top-strip-link" href={SITE_CONFIG.contact.phoneHref}>
              <Phone size={13} aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a className="top-strip-link" href={`mailto:${SITE_CONFIG.contact.email}`}>
              <Mail size={13} aria-hidden="true" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
            <a
              className="top-strip-link"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={13} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" aria-label="SM IMPEX Home">
            <BrandLogo />
          </Link>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/admin" className="btn btn-ghost btn-sm" title="Admin Dashboard">
              <Lock size={14} aria-hidden="true" />
              <span>Admin</span>
            </Link>
            <Link to="/contact#enquiry" className="btn btn-primary btn-sm">
              Request Manpower
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpenPath((prev) => (prev === location.pathname ? null : location.pathname))}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
          <nav aria-label="Mobile Navigation">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink to="/admin" className="mobile-nav-link">
                  Admin Dashboard
                </NavLink>
              </li>
            </ul>
            <Link to="/contact#enquiry" className="btn btn-primary" style={{ width: '100%' }}>
              Request Manpower
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
