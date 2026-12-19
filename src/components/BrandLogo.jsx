import React from 'react';

export default function BrandLogo({ light = false, size = 38 }) {
  return (
    <span className={`brand-mark${light ? ' light' : ''}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="12"
          fill={light ? '#FFFFFF' : '#0A1F3B'}
        />
        <path
          d="M14 45V19h8l10 13.5L42 19h8v26h-7.5V31L32 44.5 21.5 31v14H14Z"
          fill={light ? '#0A1F3B' : '#FFFFFF'}
        />
        <rect x="14" y="49.5" width="36" height="4" rx="2" fill="#D97706" />
      </svg>
      <span className="brand-text">
        <span className="brand-name">SM IMPEX</span>
        <span className="brand-sub">Workforce Solutions</span>
      </span>
    </span>
  );
}
