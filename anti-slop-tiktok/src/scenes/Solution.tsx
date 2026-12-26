import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Background, Particles } from '../components/Background';
import { KineticText } from '../components/KineticText';
import { tokens } from '../theme';

export const Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitOpacity = interpolate(frame, [118, 130], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const logoScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  const ringRotation = frame * 0.5;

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
      <Background />
      <Particles count={25} />
      <Sequence from={10}>
        <Audio src={staticFile('sfx/boom.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={22}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.35} />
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
          gap: 50,
        }}
      >
        <div
          style={{
            width: 180,
            height: 180,
            borderRadius: 40,
            background: `linear-gradient(135deg, ${tokens.colors.primary}, ${tokens.colors.accent})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${logoScale}) rotate(${ringRotation * 0.1}deg)`,
            boxShadow: `0 0 80px ${tokens.colors.primary}40`,
          }}
        >
          <span style={{ fontSize: 90, fontWeight: 900, color: tokens.colors.bg }}>A</span>
        </div>

        <KineticText
          text="anti-slop"
          highlightWords={['slop']}
          highlightColor={tokens.colors.accent}
          fontSize={120}
          startDelay={20}
          stagger={4}
        />

        <div
          style={{
            fontSize: tokens.type.heading,
            color: tokens.colors.text,
            fontWeight: 600,
            textAlign: 'center',
            opacity: interpolate(frame, [40, 55], [0, 1], { extrapolateRight: 'clamp' }),
            lineHeight: 1.4,
          }}
        >
          Rulebook untuk AI Coding Agents
        </div>

        <div
          style={{
            fontSize: tokens.type.body,
            color: tokens.colors.textDim,
            textAlign: 'center',
            opacity: interpolate(frame, [55, 70], [0, 1], { extrapolateRight: 'clamp' }),
            lineHeight: 1.5,
            maxWidth: 800,
          }}
        >
          Menghentikan generic UI dan AI-shaped code.
          <br />
          Design harus terasa <span style={{ color: tokens.colors.primary }}>crafted</span>, bukan generated.
        </div>
      </div>
    </div>
  );
};
