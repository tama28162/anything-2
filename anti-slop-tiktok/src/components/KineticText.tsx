import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { tokens } from '../theme';

interface KineticTextProps {
  text: string;
  highlightWords?: string[];
  highlightColor?: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  stagger?: number;
  startDelay?: number;
  textAlign?: 'left' | 'center' | 'right';
  lineHeight?: number;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  highlightWords = [],
  highlightColor = tokens.colors.primary,
  fontSize = tokens.type.title,
  fontWeight = 800,
  color = tokens.colors.text,
  stagger = 6,
  startDelay = 0,
  textAlign = 'center',
  lineHeight = 1.15,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: textAlign === 'center' ? 'center' : textAlign === 'right' ? 'flex-end' : 'flex-start',
        gap: `0 ${Math.round(fontSize * 0.25)}px`,
        textAlign,
      }}
    >
      {words.map((word, i) => {
        const isHighlight = highlightWords.some((hw) => word.toLowerCase().includes(hw.toLowerCase()));
        const wordFrame = frame - startDelay - i * stagger;
        const scale = spring({
          frame: wordFrame,
          fps,
          config: { damping: 14, mass: 0.6 },
        });
        const opacity = interpolate(wordFrame, [0, 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const y = interpolate(wordFrame, [0, 12], [40, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              fontSize,
              fontWeight,
              color: isHighlight ? highlightColor : color,
              opacity,
              transform: `translateY(${y}px) scale(${0.8 + scale * 0.2})`,
              lineHeight,
              fontFamily: tokens.fontFamily,
              letterSpacing: '-0.02em',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
