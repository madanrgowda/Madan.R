import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function SideDecorations() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const bgScale = useTransform(smoothProgress, [0, 1], [1.02, 1.1]);
  const bgY = useTransform(smoothProgress, [0, 1], [0, -34]);
  const mobileOrbY = useTransform(smoothProgress, [0, 1], ['8%', '72%']);

  // Subtle ambient cursor light beam (desktop) + scroll-reactive glow (mobile/touch)
  const [cursorActive, setCursorActive] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const mx = useSpring(-500, { stiffness: 120, damping: 28 });
  const my = useSpring(-500, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    if (!fine) {
      setIsTouchDevice(true);
      return;
    }

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!cursorActive) setCursorActive(true);
    };
    const onLeave = () => setCursorActive(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorActive, mx, my]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FDFBF6]">
      <motion.img
        src="/bg-botanical-4k.svg"
        alt=""
        style={{ scale: bgScale, y: bgY }}
        className="h-full w-full object-cover object-center transform-gpu will-change-transform"
      />

      {/* Soft cinematic ambient light following pointer on desktop */}
      {!isTouchDevice && (
        <motion.div
          style={{
            x: mx,
            y: my,
            opacity: cursorActive ? 1 : 0,
            background:
              'radial-gradient(circle, rgba(159, 176, 144, 0.16) 0%, rgba(215, 221, 201, 0.08) 42%, transparent 72%)',
          }}
          className="fixed top-0 left-0 hidden h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300 md:block"
        />
      )}

      {/* Drifting scroll-driven studio ambient glow on touch / mobile viewports */}
      {isTouchDevice && (
        <motion.div
          style={{
            top: mobileOrbY,
            background:
              'radial-gradient(circle, rgba(159, 176, 144, 0.22) 0%, rgba(215, 221, 201, 0.1) 45%, transparent 72%)',
          }}
          animate={{ x: ['-15%', '20%', '-15%'], scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="fixed right-[-80px] h-[340px] w-[340px] rounded-full"
        />
      )}

      <div className="cinematic-vignette absolute inset-0" />
    </div>
  );
}
