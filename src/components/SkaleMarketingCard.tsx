import React, {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRightIcon, InstagramIcon} from './Icons';
import {trackBioInteraction} from '../utils/analytics';

export const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';
const SKALE_LOGO_SRC = '/assets/aistudio/logomarca_skale_ef9afbc7.png';

const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Exclusive institutional showcase card for Skale Marketing.
 * Entire surface is clickable and navigates to @skale.business on Instagram.
 */
export function SkaleMarketingCard() {
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.footer
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.25}}
      transition={{duration: 0.78, ease: EASE_LUXURY}}
      className="relative z-10 mt-8 px-5 pb-10"
    >
      <a
        href={SKALE_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackBioInteraction(
            'skale_marketing_click',
            'Skale Marketing Instagram',
          )
        }
        aria-label="Gestão de tráfego pago e marketing por Skale Marketing — Conheça nosso trabalho no Instagram @skale.business"
        className="skale-glass-card group block w-full px-5 py-5 sm:px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9F7FF]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102433]"
      >
        {/* Top specular refraction highlight */}
        <span aria-hidden="true" className="glass-specular-edge opacity-60" />

        {/* Subtle luminous institutional reflection on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(54, 127, 172, 0.55) 0%, transparent 72%)',
          }}
        />

        <div className="relative flex flex-col">
          {/* Two-column lockup: bold white text on left | thin vertical line | Skale logo on right */}
          <div className="flex items-center justify-between gap-4 sm:gap-5">
            <p className="flex-1 text-left text-[13.5px] sm:text-[15px] font-bold leading-snug tracking-[0.01em] text-white [text-wrap:balance]">
              Gestão de tráfego pago e marketing por:
            </p>

            {/* Thin, light vertical divider */}
            <span
              aria-hidden="true"
              className="w-px self-stretch my-1 shrink-0 bg-gradient-to-b from-transparent via-[#E9F7FF]/28 to-transparent"
            />

            {/* Official Skale Marketing logo */}
            <div className="flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-[1.03]">
              {!logoError ? (
                <img
                  src={SKALE_LOGO_SRC}
                  alt="Logomarca Skale Marketing"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setLogoError(true)}
                  className="h-[52px] sm:h-[60px] w-auto max-w-[155px] sm:max-w-[185px] object-contain select-none"
                />
              ) : (
                <span className="text-[14px] font-bold tracking-[0.14em] text-white uppercase">
                  SKALE
                </span>
              )}
            </div>
          </div>

          {/* Handle + Instagram icon + Action label */}
          <div className="mt-4 flex w-full items-center justify-between border-t border-[#E9F7FF]/10 pt-3.5 text-[12px]">
            <span className="inline-flex items-center gap-1.5 font-medium tracking-[0.02em] text-[#E9F7FF]/88">
              <InstagramIcon className="h-4 w-4 text-[#E9F7FF]/80 transition-colors duration-200 group-hover:text-white" />
              <span>@skale.business</span>
            </span>

            <span className="inline-flex items-center gap-1.5 font-medium tracking-[0.02em] text-[#E9F7FF]/90 transition-colors duration-200 group-hover:text-white">
              <span>Conheça nosso trabalho</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </a>
    </motion.footer>
  );
}
