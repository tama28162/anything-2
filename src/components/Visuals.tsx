import React from 'react';
import {AbsoluteFill, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const colors = {
  bg: '#07090f',
  primary: '#ffd800',
  accent: '#ff8205',
  hot: '#ff4d00',
  text: '#ffffff',
  dim: 'rgba(255,255,255,0.68)',
};

export const fontSans = 'Inter, sans-serif';
export const fontMono = '"JetBrains Mono", monospace';

export const sceneAbsolute: React.CSSProperties = {
  fontFamily: fontSans,
  color: colors.text,
};

export const BrandMark: React.FC<{size?: number}> = ({size = 44}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.26,
      background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent} 52%, ${colors.hot})`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#151005',
      fontWeight: 900,
      fontSize: size * 0.54,
      boxShadow: '0 12px 40px rgba(255,130,5,0.28)',
      flexShrink: 0,
    }}
  >
    M
  </div>
);

const NoiseOverlay: React.FC = () => {
  const noise = `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;
  return (
    <AbsoluteFill
      style={{
        backgroundImage: noise,
        opacity: 0.05,
        mixBlendMode: 'soft-light',
        pointerEvents: 'none',
      }}
    />
  );
};

const Particles: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden', pointerEvents: 'none'}}>
      {Array.from({length: 20}).map((_, index) => {
        const x = random(`particle-x-${index}`) * 1920;
        const y = random(`particle-y-${index}`) * 1080;
        const speed = 0.25 + random(`particle-speed-${index}`) * 0.65;
        const drift = (frame * speed + random(`particle-offset-${index}`) * 1200) % 1200;
        const size = 2 + random(`particle-size-${index}`) * 4;
        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: x,
              top: y - drift,
              width: size,
              height: size,
              borderRadius: '50%',
              background: index % 3 === 0 ? colors.primary : colors.accent,
              opacity: 0.12 + random(`particle-alpha-${index}`) * 0.24,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 95) * 55;
  const driftY = Math.cos(frame / 110) * 45;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 20%, #171021 0%, ${colors.bg} 58%, #05060a 100%)`,
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          backgroundPosition: `${frame * 0.08}px ${frame * 0.05}px`,
          maskImage: 'radial-gradient(circle at 50% 45%, black 0%, transparent 78%)',
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1100,
          height: 1100,
          left: -360 + driftX,
          top: -420 + driftY,
          background: 'radial-gradient(circle, rgba(255,216,0,0.20) 0%, rgba(255,216,0,0) 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1200,
          height: 1200,
          right: -420 - driftX,
          bottom: -520 - driftY,
          background: 'radial-gradient(circle, rgba(255,77,0,0.24) 0%, rgba(255,77,0,0) 70%)',
        }}
      />
      <Particles />
      <NoiseOverlay />
    </AbsoluteFill>
  );
};

export const GlassCard: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({
  children,
  style,
}) => (
  <div
    style={{
      background: 'rgba(255,255,255,0.055)',
      border: '1px solid rgba(255,255,255,0.14)',
      borderRadius: 28,
      boxShadow: '0 24px 80px rgba(0,0,0,0.28)',
      backdropFilter: 'blur(14px)',
      ...style,
    }}
  >
    {children}
  </div>
);

type KineticTextProps = {
  text: string;
  fontSize?: number;
  delay?: number;
  accentWords?: string[];
  color?: string;
  weight?: number;
  justifyContent?: 'flex-start' | 'center';
  letterSpacing?: number;
};

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  fontSize = 96,
  delay = 0,
  accentWords = [],
  color = colors.text,
  weight = 800,
  justifyContent = 'flex-start',
  letterSpacing = -3,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent,
        columnGap: '0.24em',
        rowGap: '0.08em',
        fontSize,
        fontWeight: weight,
        lineHeight: 1.04,
        letterSpacing,
      }}
    >
      {text.split(' ').map((word, index) => {
        const localFrame = frame - delay - index * 4;
        const progress =
          localFrame <= 0
            ? 0
            : spring({frame: localFrame, fps, config: {damping: 200}});
        const normalized = word.replace(/[.,×]/g, '').toUpperCase();
        const highlighted = accentWords.some((accent) => accent.toUpperCase() === normalized);
        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: 'inline-block',
              opacity: progress,
              transform: `translateY(${(1 - progress) * 52}px)`,
              color: highlighted ? colors.primary : color,
              textShadow: '0 8px 36px rgba(0,0,0,0.34)',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const SceneHeader: React.FC<{section: string}> = ({section}) => (
  <div
    style={{
      position: 'absolute',
      top: 72,
      left: 120,
      right: 120,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 5,
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <BrandMark />
      <div style={{fontSize: 24, fontWeight: 700, letterSpacing: 3}}>MISTRAL 5 NANO</div>
    </div>
    <div style={{fontFamily: fontMono, fontSize: 22, letterSpacing: 3, color: colors.dim}}>
      {section}
    </div>
  </div>
);
