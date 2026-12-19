import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageBanner({ title, subtitle, breadcrumb }) {
  return (
    <section className="page-banner">
      <div className="container page-banner-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{breadcrumb}</span>
        </nav>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}
