import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SERVICES, SITE_CONFIG } from '../data/siteConfig';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const year = CURRENT_YEAR;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill
  )}`;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link to="/" aria-label="SM IMPEX Home">
              <BrandLogo light size={40} />
            </Link>
            <p className="mt-3 text-sm" style={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.65 }}>
              {SITE_CONFIG.tagline} Professional manpower supply, contract-based staffing, and
              construction workforce coordination for businesses and project teams.
            </p>
            <div className="mt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/clients">Associated Organisations</Link></li>
              <li><Link to="/careers">Careers / Apply</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul className="footer-links">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to={`/services#${service.id}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Details</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={SITE_CONFIG.contact.phoneHref}>{SITE_CONFIG.contact.phoneDisplay}</a>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>
              </li>
              <li>
                <Clock size={16} aria-hidden="true" />
                <span>{SITE_CONFIG.contact.hours}</span>
              </li>
            </ul>
            <p className="mt-3" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>
              Placeholder contact details shown pending final confirmation from SM IMPEX.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {SITE_CONFIG.brandName}. All rights reserved.</span>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/privacy#terms">Disclaimer</Link>
            <Link to="/admin">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
