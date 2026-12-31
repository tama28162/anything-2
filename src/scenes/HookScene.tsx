import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CalendarRail} from '../components/CalendarRail';
import {HighlightedLines} from '../components/HighlightedLines';
import {rise, settle} from '../components/motion';
import {Stage} from '../components/Stage';
import type {Konten} from '../data/types';
import {theme} from '../theme';

export const HookScene: React.FC<{konten: Konten}> = ({konten}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const captionIn = rise(frame, fps, 18);

  return (
    <Stage>
      <CalendarRail />
      <div
        style={{
          position: 'absolute',
          top: 360,
          left: theme.safe.side,
          right: theme.safe.right,
        }}
      >
        <div
          style={{
            transform: `scale(${settle(frame, 1.04, 12)})`,
            transformOrigin: 'left bottom',
          }}
        >
          <HighlightedLines
            lines={konten.hookLines}
            accent={konten.hookAccent}
            color={theme.color.ink}
            accentColor={theme.color.accent}
            fontSize={theme.size.hook}
          />
        </div>
        <div
          style={{
            marginTop: 56,
            maxWidth: 760,
            fontSize: theme.size.body,
            fontWeight: theme.font.weight.body,
            lineHeight: 1.3,
            opacity: captionIn,
            transform: `translateY(${(1 - captionIn) * 24}px)`,
          }}
        >
          {konten.hookCaption}
        </div>
      </div>
    </Stage>
  );
};
