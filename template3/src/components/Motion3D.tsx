import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
}

/**
 * Interactive 3D perspective card with spring-damped mouse tilt and specular glare.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  intensity = 10,
  glare = true,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.6 });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22), transparent 60%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set((px - 0.5) * intensity * 2);
    mouseY.set((0.5 - py) * intensity * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="perspective-1200">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -3 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`relative preserve-3d ${className}`}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
          />
        )}
      </motion.div>
    </div>
  );
};

/**
 * Ambient 3D floating geometric pharmacy emblem with concentric orbital rings.
 */
export const FloatingPharmacyOrb3D: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`relative w-24 h-24 perspective-1200 select-none ${className}`}
    >
      <motion.div
        animate={{ rotateY: 360, rotateX: [14, -14, 14] }}
        transition={{
          rotateY: { duration: 16, repeat: Infinity, ease: 'linear' },
          rotateX: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="w-full h-full relative preserve-3d flex items-center justify-center"
      >
        {/* Outer orbital ring */}
        <div
          className="absolute inset-0 rounded-full border-2 border-cyan-400/40"
          style={{ transform: 'rotateX(68deg)' }}
        />
        {/* Inner orbital ring */}
        <div
          className="absolute inset-2 rounded-full border border-indigo-400/45"
          style={{ transform: 'rotateY(68deg)' }}
        />
        {/* 3D Core Pill / Cross Badge */}
        <div
          className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-400 shadow-[0_0_28px_rgba(14,165,233,0.45)] flex items-center justify-center"
          style={{ transform: 'translateZ(12px)' }}
        >
          <div className="w-5 h-1.5 bg-white rounded-full absolute" />
          <div className="h-5 w-1.5 bg-white rounded-full absolute" />
        </div>
      </motion.div>
    </div>
  );
};

interface FlipCard3DProps {
  flipped: boolean;
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
}

/**
 * Smooth 180-degree Y-axis 3D flip container for the Digital Licence <-> Counter QR card.
 */
export const FlipCard3D: React.FC<FlipCard3DProps> = ({
  flipped,
  front,
  back,
  className = '',
}) => {
  return (
    <div className={`perspective-1200 ${className}`}>
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22, mass: 0.9 }}
        className="relative w-full h-full preserve-3d"
      >
        <div className="backface-hidden w-full h-full">{front}</div>
        <div className="backface-hidden rotate-y-180 absolute inset-0 w-full h-full">
          {back}
        </div>
      </motion.div>
    </div>
  );
};
