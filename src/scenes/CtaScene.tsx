import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {HighlightedLines} from '../components/HighlightedLines';
import {rise, settle} from '../components/motion';
import {ProgressRail} from '../components/ProgressRail';
import {Stage} from '../components/Stage';
import type {Konten} from '../data/types';
import {theme} from '../theme';

export const CtaScene: React.FC<{konten: Konten}> = ({konten}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const captionIn = rise(frame, fps, 12);

  return (
    <Stage dark>
      <div
        style={{
          position: 'absolute',
          top: 420,
          left: theme.safe.side,
          right: theme.safe.right,
        }}
      >
        <div
          style={{
            transform: `scale(${settle(frame, 1.03, 12)})`,
            transformOrigin: 'left bottom',
          }}
        >
          <HighlightedLines
            lines={konten.ctaLines}
            accent={konten.ctaAccent}
            color={theme.color.paper}
            accentColor={theme.color.accent}
            fontSize={theme.size.cta}
          />
        </div>
        <div
          style={{
            marginTop: 56,
            fontSize: theme.size.body,
            fontWeight: theme.font.weight.body,
            lineHeight: 1.3,
            color: theme.color.paper,
            opacity: captionIn * 0.78,
            transform: `translateY(${(1 - captionIn) * 24}px)`,
          }}
        >
          {konten.ctaCaption}
        </div>
      </div>
      <ProgressRail active={3} dark />
    </Stage>
  );
};
