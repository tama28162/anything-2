import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from '../theme';

type Props = {
  active: number;
  dark?: boolean;
};

export const ProgressRail: React.FC<Props> = ({active, dark = false}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const current = spring({frame: frame - 4, fps, config: {damping: 200}});

  return (
    <div
      style={{
        position: 'absolute',
        left: theme.safe.side,
        right: theme.safe.right,
        bottom: 260,
        display: 'flex',
        gap: 16,
      }}
    >
      {[0, 1, 2].map((index) => {
        const progress = index < active ? 1 : index === active ? current : 0;
        return (
          <div
            key={index}
            style={{
              flex: 1,
              height: 8,
              overflow: 'hidden',
              backgroundColor: dark ? 'rgba(243, 240, 232, 0.18)' : 'rgba(25, 25, 25, 0.16)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: dark ? theme.color.paper : theme.color.ink,
                transform: `scaleX(${progress})`,
                transformOrigin: 'left center',
              }}
            />
          </div>
        );
      })}
    </div>
  );
};
