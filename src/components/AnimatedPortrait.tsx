import { useEffect, useRef, useState, type PointerEvent } from 'react';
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
    initialX: dx * 48 + (idx % 2 === 0 ? 12 : -12),
    initialY: dy * 48 + (idx % 3 === 0 ? -12 : 12),
    initialRotate: (dx + dy) * 7,
    delay: 1.18 + (row + col) * 0.06,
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

  const rotateY = useTransform(smoothX, [0, 1], [-9, 9]);
  const rotateX = useTransform(smoothY, [0, 1], [9, -9]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx} ${gy}, rgba(255, 255, 255, 0.3), transparent 55%)`
  );

  useEffect(() => {
    const timer = setTimeout(() => setJoined(true), 2050);
    return () => clearTimeout(timer);
  }, []);

  const updateTiltFromPointer = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    updateTiltFromPointer(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setHovered(true);
    updateTiltFromPointer(e.clientX, e.clientY);
  };

  const handlePointerEnd = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={containerRef}
      onPointerEnter={() => setHovered(true)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handlePointerEnd}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className="relative aspect-square w-full touch-pan-y overflow-hidden rounded-[24px] bg-[#EBEDDE] transform-gpu will-change-transform"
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
        animate={{ x: '140%', opacity: [0, 0.5, 0] }}
        transition={{ duration: 1.05, delay: 1.9, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
      />
    </motion.div>
  );
}
