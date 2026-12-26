import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Background, Particles } from '../components/Background';
import { KineticText } from '../components/KineticText';
import { tokens } from '../theme';

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitOpacity = interpolate(frame, [65, 80], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const shakeX = frame < 30 ? Math.sin(frame * 2) * 4 * (1 - frame / 30) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: exitOpacity,
        transform: `translateX(${shakeX}px)`,
        fontFamily: tokens.fontFamily,
      }}
    >
      <Background />
      <Particles count={15} />
      <Sequence from={0}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.3} />
      </Sequence>
      <Sequence from={26}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.4} />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: 60,
          right: 60,
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 40,
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: tokens.colors.accent,
            fontWeight: 700,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            opacity: interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          AI-generated websites
        </div>

        <KineticText
          text="semua kelihatan SAMA?"
          highlightWords={['SAMA?']}
          highlightColor={tokens.colors.accent}
          fontSize={tokens.type.hero}
          startDelay={10}
          stagger={8}
        />

        <div
          style={{
            marginTop: 60,
            fontSize: tokens.type.body,
            color: tokens.colors.textDim,
            textAlign: 'center',
            opacity: interpolate(frame, [35, 50], [0, 1], { extrapolateRight: 'clamp' }),
            lineHeight: 1.5,
          }}
        >
          Gradient ungu-biru. Glassmorphism berlebihan.
          <br />
          Semua terlihat AI-made.
        </div>
      </div>
    </div>
  );
};
