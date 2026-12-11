import React from 'react';

/**
 * Full-bleed atmospheric deep navy & institutional blue ambient canvas.
 * Animates exclusively via GPU-composited transform and opacity.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#102433] transform-gpu"
      style={{contain: 'strict'}}
    >
      {/* Base directional deep navy to intermediate blue gradient */}
      <div
        className="ambient-mesh-flow absolute -inset-[12%] opacity-90"
        style={{
          background:
            'radial-gradient(110% 80% at 50% 0%, #2B4962 0%, #102433 52%, #0B1924 100%)',
        }}
      />

      {/* Primary diffuse institutional blue light field (pure radial gradient, zero filter lag) */}
      <div
        className="ambient-orb-primary absolute left-1/2 top-[22%] h-[520px] w-[520px] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(54, 127, 172, 0.3) 0%, rgba(54, 127, 172, 0.14) 34%, rgba(43, 73, 98, 0.05) 58%, transparent 74%)',
        }}
      />

      {/* Secondary deeper luminous anchor near lower action zone */}
      <div
        className="ambient-orb-secondary absolute bottom-[2%] left-1/2 h-[460px] w-[560px] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(54, 127, 172, 0.22) 0%, rgba(43, 73, 98, 0.1) 38%, rgba(43, 73, 98, 0.03) 60%, transparent 76%)',
        }}
      />

      {/* Subtle architectural column framing on larger viewports */}
      <div
        className="hidden sm:block absolute inset-y-0 left-1/2 w-full max-w-[520px] -translate-x-1/2"
        style={{
          boxShadow:
            'inset 1px 0 0 rgba(233, 247, 255, 0.045), inset -1px 0 0 rgba(233, 247, 255, 0.045)',
          background:
            'linear-gradient(180deg, rgba(16, 36, 51, 0.05) 0%, rgba(16, 36, 51, 0.28) 100%)',
        }}
      />
    </div>
  );
}
