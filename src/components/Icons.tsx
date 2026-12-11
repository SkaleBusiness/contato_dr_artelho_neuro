import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Official WhatsApp silhouette in clean monochromatic vector styling.
 */
export function WhatsAppIcon({className = 'w-6 h-6'}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.04 2C6.52 2 2.04 6.48 2.04 12C2.04 13.76 2.5 15.48 3.38 17L2 22L7.14 20.65C8.62 21.46 10.31 21.9 12.04 21.9C17.56 21.9 22.04 17.42 22.04 11.9C22.04 6.48 17.56 2 12.04 2ZM12.04 20.16C10.54 20.16 9.07 19.75 7.79 18.99L7.49 18.81L4.44 19.61L5.26 16.64L5.06 16.32C4.23 15 3.79 13.51 3.79 12C3.79 7.45 7.49 3.75 12.04 3.75C16.59 3.75 20.29 7.45 20.29 12C20.29 16.55 16.59 20.16 12.04 20.16ZM16.56 14.01C16.31 13.89 15.09 13.29 14.87 13.21C14.64 13.12 14.48 13.08 14.31 13.33C14.15 13.58 13.67 14.13 13.53 14.29C13.38 14.46 13.24 14.48 12.99 14.36C12.74 14.23 11.94 13.97 10.99 13.12C10.25 12.46 9.75 11.65 9.61 11.4C9.46 11.15 9.59 11.02 9.72 10.89C9.83 10.78 9.97 10.6 10.09 10.45C10.21 10.31 10.26 10.2 10.34 10.03C10.42 9.87 10.38 9.72 10.32 9.6C10.26 9.48 9.77 8.27 9.56 7.77C9.36 7.29 9.16 7.36 9.01 7.35C8.86 7.34 8.7 7.34 8.53 7.34C8.37 7.34 8.1 7.4 7.87 7.65C7.64 7.9 7.01 8.49 7.01 9.7C7.01 10.91 7.89 12.08 8.02 12.25C8.14 12.41 9.75 14.9 12.22 15.96C12.81 16.22 13.27 16.37 13.62 16.48C14.21 16.67 14.75 16.64 15.17 16.58C15.64 16.51 16.63 15.98 16.84 15.41C17.04 14.83 17.04 14.34 16.98 14.23C16.92 14.13 16.81 14.07 16.56 14.01Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Minimalist architectural location pin icon.
 */
export function LocationPinIcon({className = 'w-5 h-5'}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 21C15.5 17.4 19 14.1764 19 10.2C19 6.22355 15.866 3 12 3C8.13401 3 5 6.22355 5 10.2C5 14.1764 8.5 17.4 12 21Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="10.2"
        r="2.4"
        stroke="currentColor"
        strokeWidth="1.65"
      />
    </svg>
  );
}

/**
 * Subtle right arrow icon for interactive affordances.
 */
export function ArrowRightIcon({className = 'w-4 h-4'}: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Minimalist Instagram icon for Skale Marketing card.
 */
export function InstagramIcon({className = 'w-4 h-4'}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.65" />
      <circle cx="17.25" cy="6.75" r="1" fill="currentColor" />
    </svg>
  );
}

/**
 * Institutional geometric vector logomark + wordmark for Skale Marketing.
 * Crafted in high-resolution SVG matching the brand's clean digital authority.
 */
export function SkaleMarketingLogo({className = 'h-8 w-auto'}: IconProps) {
  return (
    <svg
      viewBox="0 0 232 44"
      fill="none"
      role="img"
      aria-label="Logomarca Skale Marketing"
      className={className}
    >
      {/* Geometric ascending precision emblem */}
      <g>
        <rect
          x="1"
          y="4"
          width="36"
          height="36"
          rx="10"
          fill="#367FAC"
          fillOpacity="0.18"
          stroke="#E9F7FF"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        <path
          d="M11.5 28.5L17.8 22.2L21.5 25.8L27.5 16.5"
          stroke="#E9F7FF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23.2 16.5H27.5V20.8"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Wordmark: SKALE MARKETING */}
      <text
        x="48"
        y="22.5"
        fill="#FFFFFF"
        fontSize="16.5"
        fontWeight="700"
        letterSpacing="0.16em"
        fontFamily="'Indivisible Sans', 'Indivisible', 'Plus Jakarta Sans', sans-serif"
      >
        SKALE
      </text>
      <text
        x="48.5"
        y="34.5"
        fill="#E9F7FF"
        fillOpacity="0.78"
        fontSize="8.5"
        fontWeight="500"
        letterSpacing="0.32em"
        fontFamily="'Indivisible Sans', 'Indivisible', 'Plus Jakarta Sans', sans-serif"
      >
        MARKETING
      </text>
    </svg>
  );
}
