import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {HighlightedLines} from '../components/HighlightedLines';
import {rise, settle} from '../components/motion';
import {ProgressRail} from '../components/ProgressRail';
import {Stage} from '../components/Stage';
import type {ResolutionPoint} from '../data/types';
import {theme} from '../theme';

type Props = {
  point: ResolutionPoint;
  index: number;
};

export const ResolutionScene: React.FC<Props> = ({point, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const titleIn = rise(frame, fps, 4);
  const captionIn = rise(frame, fps, 10);

  return (
    <Stage>
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: theme.safe.side,
          right: theme.safe.right,
        }}
      >
        <div
          style={{
            fontSize: theme.size.caption,
            fontWeight: theme.font.weight.strong,
            transform: `scale(${settle(frame, 1.08, 10)})`,
            transformOrigin: 'left bottom',
          }}
        >
          {point.nomor}
        </div>
        <div
          style={{
            marginTop: 72,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 32}px)`,
          }}
        >
          <HighlightedLines
            lines={point.lines}
            accent={point.accent}
            color={theme.color.ink}
            accentColor={theme.color.accent}
            fontSize={theme.size.headline}
          />
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: theme.size.body,
            fontWeight: theme.font.weight.body,
            lineHeight: 1.3,
            opacity: captionIn,
            transform: `translateY(${(1 - captionIn) * 24}px)`,
          }}
        >
          {point.caption}
        </div>
      </div>
      <ProgressRail active={index} />
    </Stage>
  );
};
