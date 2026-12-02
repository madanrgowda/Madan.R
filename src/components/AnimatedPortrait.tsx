import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const GRID_SIZE = 4; // 4x4 = 16 pieces that join cleanly into one seamless portrait

interface PieceSpec {
  id: number;
  row: number;
  col: number;
  initialX: number;
  initialY: number;
  initialRotate: number;
  delay: number;
}

const PIECES: PieceSpec[] = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, idx) => {
  const row = Math.floor(idx / GRID_SIZE);
  const col = idx % GRID_SIZE;
  const center = (GRID_SIZE - 1) / 2;
  const dx = col - center;
  const dy = row - center;

  return {
    id: idx,
    row,
    col,
    initialX: dx * 44 + (idx % 2 === 0 ? 10 : -10),
    initialY: dy * 44 + (idx % 3 === 0 ? -10 : 10),
    initialRotate: (dx + dy) * 6,
    delay: 0.05 + (row + col) * 0.055,
  };
});

export function AnimatedPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [joined, setJoined] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx} ${gy}, rgba(255, 255, 255, 0.28), transparent 55%)`
  );

  useEffect(() => {
    const timer = setTimeout(() => setJoined(true), 880);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className="relative aspect-square w-full overflow-hidden rounded-[24px] bg-[#EBEDDE] transform-gpu will-change-transform"
    >
      {/* Seamless full portrait fades in once pieces finish joining and stays crisp on hover */}
      <motion.img
        src="/madan-photo.jpg"
        alt="Madan R. — Power Platform & Full Stack Developer"
        initial={{ opacity: 0 }}
        animate={{
          opacity: joined ? 1 : 0,
          scale: hovered ? 1.04 : 1,
        }}
        transition={{ duration: 0.32, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover contrast-[1.05] saturate-[1.07] brightness-[1.01]"
      />

      {/* 4x4 Animated Photo Pieces that fly in and join seamlessly (hidden once joined) */}
      {!joined && (
        <div className="relative z-10 grid h-full w-full grid-cols-4 grid-rows-4">
          {PIECES.map((piece) => {
            const posX = (piece.col / (GRID_SIZE - 1)) * 100;
            const posY = (piece.row / (GRID_SIZE - 1)) * 100;

            return (
              <motion.div
                key={piece.id}
                initial={{
                  opacity: 0,
                  x: piece.initialX,
                  y: piece.initialY,
                  rotate: piece.initialRotate,
                  scale: 0.72,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  rotate: 0,
                  scale: 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 165,
                  damping: 19,
                  delay: piece.delay,
                }}
                className="h-full w-full transform-gpu will-change-transform contrast-[1.05] saturate-[1.07]"
                style={{
                  backgroundImage: 'url(/madan-photo.jpg)',
                  backgroundSize: `${GRID_SIZE * 100}% ${GRID_SIZE * 100}%`,
                  backgroundPosition: `${posX}% ${posY}%`,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Interactive Pointer Glare */}
      <motion.div
        aria-hidden="true"
        style={{
          background: glareBackground,
          opacity: hovered ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
      />

      {/* Initial Studio Light Sweep */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '-120%', opacity: 0 }}
        animate={{ x: '140%', opacity: [0, 0.45, 0] }}
        transition={{ duration: 1.05, delay: 0.72, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
      />
    </motion.div>
  );
}
