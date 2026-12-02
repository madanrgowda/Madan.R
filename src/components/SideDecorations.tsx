import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function SideDecorations() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const bgScale = useTransform(smoothProgress, [0, 1], [1.02, 1.08]);
  const bgY = useTransform(smoothProgress, [0, 1], [0, -24]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FDFBF6]">
      <motion.img
        src="/bg-botanical-4k.svg"
        alt=""
        style={{ scale: bgScale, y: bgY }}
        className="h-full w-full object-cover object-center transform-gpu will-change-transform"
      />
      <div className="cinematic-vignette absolute inset-0" />
    </div>
  );
}
