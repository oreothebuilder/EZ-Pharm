import React from 'react';
import { motion } from 'framer-motion';

interface KineticHeadingProps {
  lines: Array<{
    text: string;
    className?: string;
  }>;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * Word-by-word blur + Y-slide kinetic typography reveal inspired by editorial motion studios.
 */
export const KineticHeading: React.FC<KineticHeadingProps> = ({
  lines,
  className = '',
  as = 'h1',
}) => {
  const Tag = motion[as];

  return (
    <Tag className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.text.split(' ');
        return (
          <span key={lineIdx} className={`block ${line.className ?? ''}`}>
            {words.map((word, wordIdx) => {
              const delay = lineIdx * 0.14 + wordIdx * 0.055;
              return (
                <motion.span
                  key={`${lineIdx}-${wordIdx}-${word}`}
                  initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.48,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-[0.26em] last:mr-0"
                >
                  {word}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
};
