import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {HighlightedLines} from '../components/HighlightedLines';
import {settle} from '../components/motion';
import {Stage} from '../components/Stage';
import type {Konten} from '../data/types';
import {theme} from '../theme';

const barWidths = ['90%', '76%', '84%', '35%'];

export const SetupScene: React.FC<{konten: Konten}> = ({konten}) => {
  const frame = useCurrentFrame();

  return (
    <Stage dark>
      <div
        style={{
          position: 'absolute',
          top: 400,
          left: theme.safe.side,
          right: theme.safe.right,
          transform: `scale(${settle(frame, 1.03, 10)})`,
          transformOrigin: 'left bottom',
        }}
      >
        <HighlightedLines
          lines={konten.setupLines}
          accent={konten.setupAccent}
          color={theme.color.paper}
          accentColor={theme.color.accent}
          fontSize={96}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: theme.safe.side,
          right: theme.safe.right,
          bottom: 400,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {barWidths.map((width, index) => {
          const start = 18 + index * 4;
          const end = start + 12;
          const opacity = index === 3
            ? 1
            : interpolate(frame, [start, end], [0.55, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
          const translateX = index === 3
            ? 0
            : interpolate(frame, [start, end], [0, -120], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
          return (
            <div
              key={width}
              style={{
                width,
                height: 14,
                backgroundColor: theme.color.paper,
                opacity,
                transform: `translateX(${translateX}px)`,
              }}
            />
          );
        })}
      </div>
    </Stage>
  );
};
