import React from 'react';
import {motion} from 'motion/react';
import {ArrowRightIcon, LocationPinIcon, WhatsAppIcon} from './Icons';
import {trackBioInteraction} from '../utils/analytics';

export const WHATSAPP_BOOKING_URL =
  'https://wa.me/5564996466010?text=Ol%C3%A1%2C%20vim%20pelo%20Instagram%20e%20quero%20agendar%20uma%20consulta%20com%20o%20doutor%20Artelho%20Guimar%C3%A3es.';

export const CLINIC_LOCATION_URL = 'https://share.google/b808w4beU0kEGxeuX';

const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Primary Blue Liquid Glass WhatsApp CTA + Secondary Smoked Chroma Glass Location Card.
 */
export function ActionCards() {
  return (
    <nav
      aria-label="Ações principais de atendimento"
      className="relative z-10 mt-4 space-y-3 px-5"
    >
      {/* 1. Primary CTA — Agende sua consulta (Blue Liquid Glass + Shimmer) */}
      <motion.div
        initial={{opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, delay: 0.22, ease: EASE_LUXURY}}
      >
        <a
          href={WHATSAPP_BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackBioInteraction('whatsapp_schedule_click', 'Agende sua consulta')
          }
          className="liquid-glass-primary group block w-full px-4.5 py-3.5 sm:px-5 sm:py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9F7FF]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102433]"
        >
          {/* Specular top edge & spaced shimmer sweep */}
          <span aria-hidden="true" className="glass-specular-edge" />
          <span aria-hidden="true" className="liquid-shimmer-beam" />

          {/* Subtle internal radial glow response on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(85% 120% at 25% 50%, rgba(233, 247, 255, 0.12) 0%, transparent 70%)',
            }}
          />

          <div className="relative flex items-center gap-3.5 sm:gap-4">
            {/* Monochromatic official WhatsApp icon */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#E9F7FF]/28 bg-[#E9F7FF]/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] transition-transform duration-200 group-hover:scale-[1.04]">
              <WhatsAppIcon className="h-5.5 w-5.5" />
            </div>

            {/* Copy */}
            <div className="min-w-0 flex-1">
              <h2 className="text-[15.5px] sm:text-[16.5px] font-semibold tracking-[0.01em] text-white leading-snug">
                Agende sua consulta
              </h2>
              <p className="mt-0.5 text-[12.5px] sm:text-[13px] font-normal text-[#E9F7FF]/85 leading-snug">
                Entre em contato pelo WhatsApp.
              </p>
              <p className="mt-0.5 text-[12px] sm:text-[12.5px] font-medium tracking-[0.04em] text-[#E9F7FF] tabular-nums">
                (64) 99646-6010
              </p>
            </div>

            {/* Directional indicator */}
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E9F7FF]/18 bg-white/[0.06] text-[#E9F7FF] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#E9F7FF]/35 group-hover:bg-white/[0.12]">
              <ArrowRightIcon className="h-4 w-4" />
            </div>
          </div>
        </a>
      </motion.div>

      {/* 2. Secondary CTA — Localização do consultório (Smoked Navy Chroma Glass) */}
      <motion.div
        initial={{opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, delay: 0.28, ease: EASE_LUXURY}}
      >
        <a
          href={CLINIC_LOCATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackBioInteraction(
              'clinic_location_card_click',
              'Localização do consultório',
            )
          }
          className="chroma-glass-surface group block w-full px-4.5 py-3.5 sm:px-5 sm:py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9F7FF]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102433]"
        >
          <span aria-hidden="true" className="glass-specular-edge opacity-70" />

          <div className="relative flex items-start gap-3.5 sm:gap-4">
            {/* Minimalist Location icon with subtle vertical micro-lift */}
            <div className="mt-0.5 flex h-10.5 w-10.5 shrink-0 items-center justify-center rounded-[13px] border border-[#E9F7FF]/18 bg-[#367FAC]/18 text-[#E9F7FF] shadow-[inset_0_1px_0_rgba(233,247,255,0.2)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-white">
              <LocationPinIcon className="h-5 w-5" />
            </div>

            {/* Copy & Full Clinic Address */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-[15px] sm:text-[15.5px] font-semibold tracking-[0.01em] text-white leading-snug">
                    Localização do consultório
                  </h2>
                  <p className="mt-0.5 text-[12.5px] font-normal text-[#E9F7FF]/80 leading-snug">
                    Veja como chegar.
                  </p>
                </div>

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E9F7FF]/14 bg-white/[0.04] text-[#E9F7FF]/80 transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#E9F7FF]/28 group-hover:text-white">
                  <ArrowRightIcon className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-2.5 border-t border-[#E9F7FF]/10 pt-2 text-[12px] leading-snug text-[#E9F7FF]/75">
                <p className="font-medium text-[#E9F7FF]/95">
                  VIVSTAR – Centro Clínico
                </p>
                <p className="font-light">
                  Avenida 1, Quadra 9, Lotes 9 e 10, nº 187
                </p>
                <p className="font-light tabular-nums">
                  Solar Campestre – Rio Verde – GO · CEP 75907-453
                </p>
              </div>
            </div>
          </div>
        </a>
      </motion.div>
    </nav>
  );
}
