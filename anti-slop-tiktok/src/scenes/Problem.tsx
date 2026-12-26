import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Background } from '../components/Background';
import { KineticText } from '../components/KineticText';
import { tokens } from '../theme';

const slopPatterns = [
  { text: 'Generic blue-purple gradient' },
  { text: 'Excessive glassmorphism' },
  { text: 'Everything pill-shaped' },
  { text: 'Glow on everything' },
  { text: 'Background grid patterns' },
];

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitOpacity = interpolate(frame, [118, 130], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: exitOpacity,
        fontFamily: tokens.fontFamily,
      }}
    >
      <Background variant="warm" />
      {[20, 30, 40, 50, 60].map((f) => (
        <Sequence key={f} from={f}>
          <Audio src={staticFile('sfx/tick.wav')} volume={0.25} />
        </Sequence>
      ))}

      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          right: 60,
        }}
      >
        <KineticText
          text="Tanda-tanda AI Slop:"
          highlightWords={['Slop']}
          highlightColor={tokens.colors.accent}
          fontSize={tokens.type.title}
          startDelay={5}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 420,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {slopPatterns.map((pattern, i) => {
          const itemFrame = frame - 20 - i * 10;
          const opacity = interpolate(itemFrame, [0, 10], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const x = interpolate(itemFrame, [0, 15], [60, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: (t) => 1 - Math.pow(1 - t, 3),
          });

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: tokens.radius,
                padding: '24px 32px',
                opacity,
                transform: `translateX(${x}px)`,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: `${tokens.colors.accent}25`,
                  border: `1px solid ${tokens.colors.accent}60`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  fontWeight: 700,
                  color: tokens.colors.accent,
                  flexShrink: 0,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
              <span
                style={{
                  fontSize: tokens.type.body,
                  color: tokens.colors.text,
                  fontWeight: 500,
                }}
              >
                {pattern.text}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 320,
          left: 60,
          right: 60,
          textAlign: 'center',
          opacity: interpolate(frame, [80, 100], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <span style={{ fontSize: tokens.type.body, color: tokens.colors.textDim }}>
          Terlalu banyak? Itu yang disebut{' '}
          <span style={{ color: tokens.colors.accent, fontWeight: 700 }}>slop</span>.
        </span>
      </div>
    </div>
  );
};
