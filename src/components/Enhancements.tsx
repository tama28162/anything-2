import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudioWaveform} from '@remotion/media-utils';
import {colors} from './Visuals';
import {beatPulse} from '../beat';

const clamp = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

export const MusicVisualizer: React.FC<{src: string}> = ({src}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audioData = useAudioData(src);

  if (!audioData) {
    return null;
  }

  const pulse = beatPulse(frame);
  const amplitudes = visualizeAudioWaveform({
    fps,
    frame,
    audioData,
    numberOfSamples: 128,
    windowInSeconds: 2,
    normalize: true,
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: 240,
        right: 240,
        bottom: 92,
        height: 76,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        opacity: 0.42 + pulse * 0.18,
        transform: `scaleY(${1 + pulse * 0.12})`,
        transformOrigin: 'center',
        pointerEvents: 'none',
      }}
    >
      {amplitudes.map((amplitude, index) => {
        const height = Math.max(4, Math.abs(amplitude) * 64);
        return (
          <div
            key={index}
            style={{
              width: 6,
              height,
              background: `linear-gradient(180deg, ${colors.primary}, ${colors.hot})`,
              borderRadius: 999,
            }}
          />
        );
      })}
    </div>
  );
};

export const BeatDot: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = beatPulse(frame);
  const size = 10 + pulse * 10;
  return (
    <div
      style={{
        position: 'absolute',
        right: 120,
        bottom: 82,
        width: size,
        height: size,
        borderRadius: '50%',
        background: colors.primary,
        opacity: 0.35 + pulse * 0.65,
        boxShadow: `0 0 ${12 + pulse * 18}px rgba(255,216,0,${0.25 + pulse * 0.45})`,
        pointerEvents: 'none',
      }}
    />
  );
};

const iconProps = {
  width: 36,
  height: 36,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export const CapabilityIcon: React.FC<{index: number}> = ({index}) => {
  if (index === 0) {
    return (
      <svg {...iconProps}>
        <path d="M8 6 2 12l6 6" />
        <path d="m16 6 6 6-6 6" />
        <path d="m13 4-2 16" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg {...iconProps}>
        <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
        <path d="m13 7 4 4" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 8 6 4-6 4V8Z" />
      </svg>
    );
  }
  return (
    <svg {...iconProps}>
      <circle cx="6" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="7" r="2" />
      <path d="M6 7v10" />
      <path d="M18 9c0 5-12 3-12 8" />
    </svg>
  );
};

export const TerminalCursor: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: 16,
        height: 30,
        marginTop: 10,
        borderRadius: 3,
        background: colors.primary,
        opacity: frame % 30 < 15 ? 1 : 0,
      }}
    />
  );
};

export const ConfettiBurst: React.FC = () => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - 18);
  const opacity = interpolate(frame, [18, 28, 95, 135], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      {Array.from({length: 42}).map((_, index) => {
        const angle = random(`confetti-angle-${index}`) * Math.PI * 2;
        const velocity = 5 + random(`confetti-speed-${index}`) * 9;
        const x = 960 + Math.cos(angle) * velocity * t;
        const y = 360 + Math.sin(angle) * velocity * t + 0.16 * t * t;
        const rotation = t * (random(`confetti-rotation-${index}`) * 18 - 9);
        const color = [colors.primary, colors.accent, colors.hot, '#ffffff'][index % 4];
        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 8 + random(`confetti-width-${index}`) * 6,
              height: 14 + random(`confetti-height-${index}`) * 10,
              background: color,
              borderRadius: 2,
              opacity,
              transform: `translate(${x}px, ${y}px) rotate(${rotation}deg)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
