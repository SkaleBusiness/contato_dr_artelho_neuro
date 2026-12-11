import React from 'react';
import {motion} from 'motion/react';

const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Centered editorial medical credentials directly integrated into the portrait fade.
 */
export function DoctorIdentity() {
  return (
    <header className="relative z-10 -mt-12 px-5 text-center">
      {/* Doctor Name */}
      <motion.h1
        initial={{opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, delay: 0.04, ease: EASE_LUXURY}}
        className="text-[21px] sm:text-[24px] font-semibold tracking-[0.09em] text-white uppercase leading-tight [text-wrap:balance]"
        style={{
          textShadow: '0 2px 18px rgba(16, 36, 51, 0.85)',
        }}
      >
        DR. ARTELHO GUIMARÃES
      </motion.h1>

      {/* Specialty */}
      <motion.p
        initial={{opacity: 0, y: 8}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, delay: 0.08, ease: EASE_LUXURY}}
        className="mt-1 text-[12px] sm:text-[13px] font-semibold tracking-[0.28em] text-[#E9F7FF] uppercase"
      >
        NEUROLOGISTA
      </motion.p>

      {/* Registration Numbers (Tabular numerals, clean separator) */}
      <motion.p
        initial={{opacity: 0, y: 8}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, delay: 0.12, ease: EASE_LUXURY}}
        className="mt-1.5 text-[12px] font-normal tracking-[0.08em] text-[#E9F7FF]/80 tabular-nums"
      >
        CRM-GO 23.455 <span className="mx-1.5 text-[#367FAC]">|</span> RQE 21.452
      </motion.p>

      {/* Subspecialty & City */}
      <motion.div
        initial={{opacity: 0, y: 8}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, delay: 0.16, ease: EASE_LUXURY}}
        className="mt-1 space-y-0.5 text-[12.5px] sm:text-[13px] font-light tracking-[0.02em] text-[#E9F7FF]/90"
      >
        <p>Atuação em Distúrbios do Movimento · Rio Verde – GO</p>
      </motion.div>

      {/* Subtle architectural divider */}
      <motion.div
        initial={{opacity: 0, scaleX: 0.6}}
        animate={{opacity: 1, scaleX: 1}}
        transition={{duration: 0.45, delay: 0.18, ease: EASE_LUXURY}}
        aria-hidden="true"
        className="mx-auto mt-2.5 h-px w-14 bg-gradient-to-r from-transparent via-[#367FAC]/75 to-transparent"
      />

      {/* Discreet institutional statement */}
      <motion.p
        initial={{opacity: 0, y: 6}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, delay: 0.2, ease: EASE_LUXURY}}
        className="mx-auto mt-2 max-w-[330px] text-[12px] sm:text-[12.5px] font-light leading-relaxed tracking-[0.01em] text-[#E9F7FF]/75 [text-wrap:balance]"
      >
        Precisão no diagnóstico. Ciência no tratamento. Cuidado em cada etapa.
      </motion.p>
    </header>
  );
}
