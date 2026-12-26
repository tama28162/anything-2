import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Background } from '../components/Background';
import { KineticText } from '../components/KineticText';
import { tokens } from '../theme';

const features = [
  { number: '40', label: 'Rules dalam 3 tiers', color: tokens.colors.primary },
  { number: '7', label: 'Skills spesialis', color: tokens.colors.accent },
  { number: '0', label: 'Warna atau font yang dipaksakan', color: tokens.colors.text },
];

export const Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitOpacity = interpolate(frame, [238, 250], [1, 0], {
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
      {[25, 40, 55, 165].map((f) => (
        <Sequence key={f} from={f}>
          <Audio src={staticFile('sfx/pop.wav')} volume={f === 165 ? 0.3 : 0.35} />
        </Sequence>
      ))}

      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
        }}
      >
        <KineticText
          text="Apa isinya?"
          highlightWords={['isinya']}
          highlightColor={tokens.colors.primary}
          fontSize={tokens.type.title}
          startDelay={5}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 400,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 40,
        }}
      >
        {features.map((feature, i) => {
          const itemFrame = frame - 25 - i * 15;
          const scale = spring({
            frame: itemFrame,
            fps,
            config: { damping: 14, mass: 0.6 },
          });
          const opacity = interpolate(itemFrame, [0, 10], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 36,
                background: 'rgba(255,255,255,0.04)',
                border: `1px solid ${feature.color}30`,
                borderRadius: tokens.radius,
                padding: '36px 40px',
                opacity,
                transform: `scale(${0.9 + scale * 0.1})`,
              }}
            >
              <div
                style={{
                  fontSize: 88,
                  fontWeight: 900,
                  color: feature.color,
                  minWidth: 140,
                  textAlign: 'center',
                  fontFamily: tokens.fontFamily,
                  letterSpacing: '-0.03em',
                }}
              >
                {feature.number}
              </div>
              <div
                style={{
                  fontSize: tokens.type.body,
                  color: tokens.colors.text,
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                {feature.label}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 280,
          left: 60,
          right: 60,
          textAlign: 'center',
          opacity: interpolate(frame, [160, 180], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <div
          style={{
            display: 'inline-block',
            background: `${tokens.colors.primary}20`,
            border: `1px solid ${tokens.colors.primary}50`,
            borderRadius: 100,
            padding: '20px 40px',
          }}
        >
          <span style={{ fontSize: tokens.type.body, color: tokens.colors.primary, fontWeight: 600 }}>
            Filter, bukan style guide
          </span>
        </div>
      </div>
    </div>
  );
};
