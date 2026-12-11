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
        initial={{opacity: 0, y: 14}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.72, delay: 0.16, ease: EASE_LUXURY}}
        className="text-[22px] sm:text-[25px] font-semibold tracking-[0.09em] text-white uppercase leading-tight [text-wrap:balance]"
        style={{
          textShadow: '0 2px 18px rgba(16, 36, 51, 0.85)',
        }}
      >
        DR. ARTELHO GUIMARÃES
      </motion.h1>

      {/* Specialty */}
      <motion.p
        initial={{opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.7, delay: 0.28, ease: EASE_LUXURY}}
        className="mt-1.5 text-[12px] sm:text-[13px] font-semibold tracking-[0.28em] text-[#E9F7FF] uppercase"
      >
        NEUROLOGISTA
      </motion.p>

      {/* Registration Numbers (Tabular numerals, clean separator) */}
      <motion.p
        initial={{opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.68, delay: 0.38, ease: EASE_LUXURY}}
        className="mt-2 text-[12px] font-normal tracking-[0.08em] text-[#E9F7FF]/80 tabular-nums"
      >
        CRM-GO 23.455 <span className="mx-1.5 text-[#367FAC]">|</span> RQE 21.452
      </motion.p>

      {/* Subspecialty & City */}
      <motion.div
        initial={{opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.68, delay: 0.46, ease: EASE_LUXURY}}
        className="mt-1.5 space-y-0.5 text-[13px] sm:text-[13.5px] font-light tracking-[0.02em] text-[#E9F7FF]/90"
      >
        <p>Atuação em Distúrbios do Movimento</p>
        <p className="text-[#E9F7FF]/75">Rio Verde – GO</p>
      </motion.div>

      {/* Subtle architectural divider */}
      <motion.div
        initial={{opacity: 0, scaleX: 0.5}}
        animate={{opacity: 1, scaleX: 1}}
        transition={{duration: 0.75, delay: 0.54, ease: EASE_LUXURY}}
        aria-hidden="true"
        className="mx-auto mt-3.5 h-px w-14 bg-gradient-to-r from-transparent via-[#367FAC]/75 to-transparent"
      />

      {/* Discreet institutional statement */}
      <motion.p
        initial={{opacity: 0, y: 8}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.7, delay: 0.6, ease: EASE_LUXURY}}
        className="mx-auto mt-3 max-w-[330px] text-[12.5px] sm:text-[13px] font-light leading-relaxed tracking-[0.01em] text-[#E9F7FF]/75 [text-wrap:balance]"
      >
        Precisão no diagnóstico. Ciência no tratamento. Cuidado em cada etapa.
      </motion.p>
    </header>
  );
}
