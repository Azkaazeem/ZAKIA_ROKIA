import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface IntroLoaderProps {
  onComplete: () => void;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  // Stages matching the luxury salon opening sequence:
  // 'horizon' (0 - 300ms): Soft warm spotlight + glowing center thread
  // 'emblem'  (300 - 2700ms): Official transparent Zakia Rukia Salon & Spa logo reveal + gold progress line
  // 'seam'    (2700 - 3200ms): Full-width horizontal center split beam
  // 'split'   (3200 - 3900ms): Top and bottom velvet shutters glide apart to reveal the Hero
  const [stage, setStage] = useState<'horizon' | 'emblem' | 'seam' | 'split'>('horizon');

  useEffect(() => {
    const isHoldMode =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('intro') === 'hold';

    const t1 = window.setTimeout(() => setStage('emblem'), 280);
    if (isHoldMode) {
      return () => window.clearTimeout(t1);
    }

    const t2 = window.setTimeout(() => setStage('seam'), 2700);
    const t3 = window.setTimeout(() => setStage('split'), 3200);
    const t4 = window.setTimeout(() => onComplete(), 3900);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  const showEmblem = stage === 'emblem' || stage === 'seam' || stage === 'split';

  const renderCenterPiece = () => (
    <div className="relative w-full max-w-[760px] flex flex-col items-center justify-center px-6 select-none">
      {/* Warm Luxury Radial Spotlight Behind Official Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] sm:w-[640px] sm:h-[640px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(223, 195, 157, 0.18) 0%, rgba(196, 32, 50, 0.12) 38%, rgba(16, 11, 9, 0) 70%)',
        }}
      />

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Official Transparent Zakia Rukia Salon & Spa Logo with Smooth Zoom-Settle & Gold Shimmer Sweep */}
        <motion.div
          initial={{ opacity: 0, scale: 1.16, filter: 'blur(8px)', y: 8 }}
          animate={{
            opacity: showEmblem ? 1 : 0,
            scale: showEmblem ? 1 : 1.16,
            filter: showEmblem ? 'blur(0px)' : 'blur(8px)',
            y: showEmblem ? 0 : 8,
          }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden py-3 px-4 flex items-center justify-center"
        >
          <img
            src="/assets/aistudio/image_fd6b2183.png"
            alt="Zakia Rukia Salon & Spa"
            className="w-[270px] sm:w-[400px] md:w-[460px] h-auto object-contain drop-shadow-[0_10px_32px_rgba(0,0,0,0.75)]"
          />

          {/* Subtle Diagonal Champagne-Gold Light Sweep Across Logo */}
          <motion.div
            aria-hidden="true"
            initial={{ left: '-35%', opacity: 0 }}
            animate={{
              left: showEmblem ? '125%' : '-35%',
              opacity: showEmblem ? [0, 0.9, 0] : 0,
            }}
            transition={{ duration: 1.45, delay: 0.3, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-24 -skew-x-24"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,244,224,0.22) 50%, rgba(255,255,255,0) 100%)',
            }}
          />
        </motion.div>

        {/* Animated Gold Loading Progress Bar Below Logo */}
        <div className="w-56 sm:w-80 h-[1.5px] bg-[#FAF3E8]/12 rounded-full overflow-hidden my-5 relative">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: showEmblem ? 1 : 0 }}
            transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left"
            style={{
              background:
                'linear-gradient(90deg, #C8A97E 0%, #FFF2DA 55%, #E13748 100%)',
              boxShadow: '0 0 12px rgba(223, 195, 157, 0.8)',
            }}
          />
        </div>

        {/* Clean, Spaced Luxury Salon Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{
            opacity: showEmblem ? 1 : 0,
            y: showEmblem ? 0 : 6,
          }}
          transition={{ duration: 0.65, delay: 0.35, ease: 'easeOut' }}
          className="text-[10px] sm:text-[12px] tracking-[0.38em] uppercase text-[#DFC39D] font-medium text-center"
        >
          WHERE ELEGANCE MEETS ARTISTRY <span className="mx-2 text-[#E13748]">•</span> TARIQ ROAD
        </motion.p>
      </div>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[60] pointer-events-auto overflow-hidden"
      aria-label="Zakia Rukia Salon Intro Screen"
    >
      {/* Top Half Shutter */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{
          y: stage === 'split' ? '-100%' : stage === 'seam' ? '-3px' : '0%',
        }}
        transition={{
          duration: stage === 'split' ? 0.72 : 0.25,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#0E0A08] overflow-hidden"
      >
        <div className="w-screen h-screen flex items-center justify-center">
          {renderCenterPiece()}
        </div>
      </motion.div>

      {/* Bottom Half Shutter */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{
          y: stage === 'split' ? '100%' : stage === 'seam' ? '3px' : '0%',
        }}
        transition={{
          duration: stage === 'split' ? 0.72 : 0.25,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#0E0A08] overflow-hidden"
      >
        <div className="w-screen h-screen -translate-y-1/2 flex items-center justify-center">
          {renderCenterPiece()}
        </div>
      </motion.div>

      {/* Full-Width Horizontal Center Split Seam */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{
          scaleX: stage === 'seam' || stage === 'split' ? 1 : 0,
          opacity: stage === 'seam' ? 1 : 0,
        }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[2.5px] z-20"
        style={{
          background:
            'linear-gradient(90deg, rgba(212,175,122,0.2) 0%, rgba(255,244,228,1) 50%, rgba(212,175,122,0.2) 100%)',
          boxShadow: '0 0 22px rgba(245, 222, 188, 0.95)',
        }}
      />

      {/* SKIP Button at bottom-right */}
      {stage !== 'split' && (
        <button
          type="button"
          onClick={onComplete}
          aria-label="Skip intro animation"
          className="fixed bottom-6 right-24 sm:right-28 z-30 px-5 py-1.5 rounded-full border border-[#C8A97E]/45 bg-[#1B1210]/85 text-[10px] font-semibold tracking-[0.26em] uppercase text-[#EAD8C0] hover:border-[#FAF3E8] hover:text-white transition-colors cursor-pointer"
        >
          SKIP
        </button>
      )}
    </div>
  );
};
