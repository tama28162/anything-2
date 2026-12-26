import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Background, Particles } from '../components/Background';
import { KineticText } from '../components/KineticText';
import { tokens } from '../theme';

export const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const pulseScale = 1 + Math.sin(frame * 0.08) * 0.03;

  const cmdOpacity = interpolate(frame, [30, 45], [0, 1], { extrapolateRight: 'clamp' });
  const githubOpacity = interpolate(frame, [55, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: enterOpacity,
        fontFamily: tokens.fontFamily,
      }}
    >
      <Background />
      <Particles count={30} />
      <Sequence from={0}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.25} />
      </Sequence>
      <Sequence from={35}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={60}>
        <Audio src={staticFile('sfx/tick.wav')} volume={0.25} />
      </Sequence>
      <Sequence from={85}>
        <Audio src={staticFile('sfx/chime.wav')} volume={0.45} />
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
        <KineticText
          text="Siap build tanpa slop?"
          highlightWords={['tanpa', 'slop?']}
          highlightColor={tokens.colors.primary}
          fontSize={tokens.type.title}
          startDelay={5}
        />

        <div
          style={{
            marginTop: 40,
            background: 'rgba(0,0,0,0.4)',
            border: `1px solid ${tokens.colors.primary}40`,
            borderRadius: tokens.radius,
            padding: '32px 48px',
            opacity: cmdOpacity,
            transform: `scale(${pulseScale})`,
          }}
        >
          <code
            style={{
              fontSize: 44,
              color: tokens.colors.primary,
              fontFamily: tokens.fontFamily,
              fontWeight: 700,
            }}
          >
            npx antislop-ai
          </code>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            opacity: githubOpacity,
          }}
        >
          <span
            style={{
              fontSize: tokens.type.body,
              color: tokens.colors.textDim,
              fontFamily: tokens.fontFamily,
            }}
          >
            github.com/miqdadbadjuber/anti-slop
          </span>
        </div>

        <div
          style={{
            marginTop: 60,
            fontSize: tokens.type.caption,
            color: tokens.colors.textDim,
            textAlign: 'center',
            opacity: interpolate(frame, [80, 95], [0, 1], { extrapolateRight: 'clamp' }),
            lineHeight: 1.5,
          }}
        >
          antislop.ai.id
        </div>
      </div>
    </div>
  );
};
