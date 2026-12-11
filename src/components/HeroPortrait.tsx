import React, {useState} from 'react';
import {motion, useScroll, useTransform} from 'motion/react';

interface HeroPortraitProps {
  imageSrc: string;
  altText: string;
}

/**
 * Full-bleed protagonist portrait with cinematic entrance zoom/fade,
 * scroll-driven GPU parallax, cool edge lighting, and seamless fade into #102433.
 */
export function HeroPortrait({imageSrc, altText}: HeroPortraitProps) {
  const [imageError, setImageError] = useState(false);
  const {scrollY} = useScroll();

  // Gentle vertical parallax and subtle scale shift during scroll
  const parallaxY = useTransform(scrollY, [0, 380], [0, 46]);
  const parallaxScale = useTransform(scrollY, [0, 380], [1, 1.045]);

  return (
    <section
      aria-label="Retrato profissional do Dr. Artelho Guimarães"
      className="relative w-full overflow-hidden bg-[#102433]"
    >
      <div className="relative h-[43svh] min-h-[320px] max-h-[450px] w-full overflow-hidden">
        {/* Styled fallback container (Zero-Broken-Image Policy) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#2B4962]/50 via-[#102433] to-[#102433]"
        >
          {imageError && (
            <span className="text-sm font-medium tracking-[0.22em] text-[#E9F7FF]/60 uppercase">
              Dr. Artelho Guimarães
            </span>
          )}
        </div>

        {/* Parallax + Cinematic entrance wrapper */}
        {!imageError && (
          <motion.div
            style={{y: parallaxY, scale: parallaxScale}}
            className="relative h-full w-full will-change-transform"
          >
            <motion.img
              src={imageSrc}
              alt={altText}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onError={() => setImageError(true)}
              initial={{opacity: 0, scale: 1.07}}
              animate={{opacity: 1, scale: 1}}
              transition={{
                opacity: {duration: 0.95, ease: [0.16, 1, 0.3, 1]},
                scale: {duration: 1.5, ease: [0.16, 1, 0.3, 1]},
              }}
              className="h-full w-full object-cover object-[50%_15%] select-none will-change-transform"
            />
          </motion.div>
        )}

        {/* Subtle blue edge lighting for cool medical-luxury integration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(16, 36, 51, 0.52) 0%, rgba(54, 127, 172, 0.08) 14%, rgba(54, 127, 172, 0) 32%, rgba(54, 127, 172, 0) 68%, rgba(54, 127, 172, 0.1) 86%, rgba(16, 36, 51, 0.56) 100%)',
          }}
        />

        {/* Delicate top ambient vignette for mobile status bar legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 36, 51, 0.45) 0%, rgba(16, 36, 51, 0) 100%)',
          }}
        />

        {/* Seamless multi-stop bottom gradient melting into #102433 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 36, 51, 0) 0%, rgba(16, 36, 51, 0.22) 34%, rgba(16, 36, 51, 0.68) 64%, rgba(16, 36, 51, 0.94) 86%, #102433 100%)',
          }}
        />

        {/* Subtle luminous institutional blue mist at the transition horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-60"
          style={{
            background:
              'radial-gradient(80% 100% at 50% 100%, rgba(54, 127, 172, 0.22) 0%, rgba(16, 36, 51, 0) 75%)',
          }}
        />
      </div>
    </section>
  );
}
