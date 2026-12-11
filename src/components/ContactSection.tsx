import React from 'react';
import {motion} from 'motion/react';
import {CLINIC_LOCATION_URL, WHATSAPP_BOOKING_URL} from './ActionCards';
import {trackBioInteraction} from '../utils/analytics';

const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Compact, direct contact summary below the two primary glass cards.
 */
export function ContactSection() {
  return (
    <motion.section
      aria-label="Informações de contato"
      initial={{opacity: 0, y: 14}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.3}}
      transition={{duration: 0.7, ease: EASE_LUXURY}}
      className="relative z-10 mt-7 px-6 text-center"
    >
      <div className="mx-auto max-w-[340px] space-y-3">
        {/* Clickable WhatsApp Number */}
        <div>
          <a
            href={WHATSAPP_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackBioInteraction(
                'whatsapp_contact_click',
                'WhatsApp Contato Direto',
              )
            }
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2 text-[13.5px] font-medium tracking-[0.02em] text-[#E9F7FF] transition-colors duration-200 hover:bg-[#367FAC]/18 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9F7FF]/70 tabular-nums"
          >
            WhatsApp: (64) 99646-6010
          </a>
        </div>

        {/* Hairline separator */}
        <div
          aria-hidden="true"
          className="mx-auto h-px w-20 bg-gradient-to-r from-transparent via-[#E9F7FF]/18 to-transparent"
        />

        {/* Clickable Clinic Address */}
        <div>
          <a
            href={CLINIC_LOCATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackBioInteraction(
                'clinic_address_contact_click',
                'Endereço Contato Direto',
              )
            }
            className="inline-block min-h-[44px] rounded-xl px-4 py-2 text-[12.5px] leading-relaxed text-[#E9F7FF]/75 transition-colors duration-200 hover:bg-[#367FAC]/15 hover:text-[#E9F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9F7FF]/70"
          >
            <span className="block font-medium text-[#E9F7FF]/95">
              VIVSTAR – Centro Clínico
            </span>
            <span className="block font-light">
              Avenida 1, nº 187 – Solar Campestre
            </span>
            <span className="block font-light">Rio Verde – GO</span>
          </a>
        </div>
      </div>
    </motion.section>
  );
}
