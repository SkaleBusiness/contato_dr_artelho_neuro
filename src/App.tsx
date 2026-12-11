/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {MotionConfig} from 'motion/react';
import {AmbientBackdrop} from './components/AmbientBackdrop';
import {HeroPortrait} from './components/HeroPortrait';
import {DoctorIdentity} from './components/DoctorIdentity';
import {ActionCards} from './components/ActionCards';
import {ContactSection} from './components/ContactSection';
import {SkaleMarketingCard} from './components/SkaleMarketingCard';

const DOCTOR_PORTRAIT_SRC = '/assets/aistudio/foto_artelho_d097ea0d.png';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#102433] text-white">
        {/* Animated Deep Navy & Institutional Blue Backdrop */}
        <AmbientBackdrop />

        {/* Mobile-first editorial column (centered 480px–520px max on desktop) */}
        <main className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[500px] flex-col">
          {/* Protagonist Portrait */}
          <HeroPortrait
            imageSrc={DOCTOR_PORTRAIT_SRC}
            altText="Dr. Artelho Guimarães, Neurologista em Rio Verde – GO"
          />

          {/* Professional Credentials */}
          <DoctorIdentity />

          {/* Blue Liquid Glass & Chroma Glass Action Cards */}
          <ActionCards />

          {/* Compact Contact Details */}
          <ContactSection />

          {/* Exclusive Skale Marketing Showcase */}
          <div className="mt-auto">
            <SkaleMarketingCard />
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
