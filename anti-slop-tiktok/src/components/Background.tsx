import React from 'react';
import { useCurrentFrame, interpolate, random } from 'remotion';
import { tokens } from '../theme';

export const Background: React.FC<{ variant?: 'default' | 'warm' }> = ({ variant = 'default' }) => {
  const frame = useCurrentFrame();

  const orb1X = interpolate(frame, [0, 750], [100, 300]);
  const orb1Y = interpolate(frame, [0, 750], [200, 500]);
  const orb2X = interpolate(frame, [0, 750], [800, 600]);
  const orb2Y = interpolate(frame, [0, 750], [1400, 1100]);

  const orb1Color = variant === 'warm' ? 'rgba(212, 85, 58, 0.25)' : 'rgba(232, 180, 74, 0.18)';
  const orb2Color = variant === 'warm' ? 'rgba(232, 180, 74, 0.15)' : 'rgba(212, 85, 58, 0.15)';

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `linear-gradient(160deg, ${tokens.colors.bg} 0%, #1a1626 50%, ${tokens.colors.bg} 100%)`,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: orb1Color,
          filter: 'blur(120px)',
          left: orb1X - 350,
          top: orb1Y - 350,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: orb2Color,
          filter: 'blur(100px)',
          left: orb2X - 300,
          top: orb2Y - 300,
        }}
      />
      <NoiseOverlay />
    </div>
  );
};

const NoiseOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const noiseStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.05,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
    backgroundSize: '200px 200px',
    transform: `translate(${(frame * 7) % 200}px, ${(frame * 13) % 200}px)`,
  };
  return <div style={noiseStyle} />;
};

export const Particles: React.FC<{ count?: number }> = ({ count = 20 }) => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: random(`particle-x-${i}`) * 1080,
    y: random(`particle-y-${i}`) * 1920,
    size: 2 + random(`particle-size-${i}`) * 4,
    speed: 0.3 + random(`particle-speed-${i}`) * 0.7,
    opacity: 0.1 + random(`particle-opacity-${i}`) * 0.3,
  }));

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>
      {particles.map((p) => {
        const y = (p.y - frame * p.speed + 1920) % 1920;
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: tokens.colors.primary,
              opacity: p.opacity,
            }}
          />
        );
      })}
    </div>
  );
};
