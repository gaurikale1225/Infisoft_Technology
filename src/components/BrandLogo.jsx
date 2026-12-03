import React from 'react';

export default function BrandLogo({ light = false }) {
  return (
    <span className="d-inline-flex align-items-center gap-2 text-decoration-none">
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={light ? 'rgba(255,255,255,0.16)' : '#176B68'}
          stroke={light ? 'rgba(255,255,255,0.28)' : 'none'}
          strokeWidth="1.5"
        />
        <path
          d="M16 44C20 34 26 24 34 20C40 17 46 18 48 22C42 22 36 26 32 34C29 40 24 44 16 44Z"
          fill="#75BDB5"
        />
        <circle cx="44" cy="20" r="5" fill="#E7B64A" />
        <path
          d="M22 46H44C46.2091 46 48 44.2091 48 42V34C44 38 38 42 22 46Z"
          fill="#E98C75"
        />
        <rect x="18" y="20" width="6" height="18" rx="3" fill="#FAF7F0" />
        <circle cx="21" cy="14" r="3" fill="#FAF7F0" />
      </svg>
      <span className="d-flex flex-column lh-1">
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.18rem',
            letterSpacing: '-0.02em',
            color: light ? '#FFFFFF' : '#172C35',
          }}
        >
          Infisoft
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: light ? '#75BDB5' : '#176B68',
            marginTop: '2px',
          }}
        >
          Technologies
        </span>
      </span>
    </span>
  );
}
