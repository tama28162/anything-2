import React from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill, interpolate, Series, staticFile, useCurrentFrame} from 'remotion';
import type {Konten} from '../data/types';
import {CtaScene} from '../scenes/CtaScene';
import {HookScene} from '../scenes/HookScene';
import {ResolutionScene} from '../scenes/ResolutionScene';
import {SetupScene} from '../scenes/SetupScene';

const Bgm: React.FC<{src: string}> = ({src}) => {
  const frame = useCurrentFrame();
  const volume = interpolate(frame, [0, 15, 420, 450], [0, 0.74, 0.74, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return <Audio src={staticFile(src)} volume={volume} />;
};

export const NewYearNewMe: React.FC<{konten: Konten}> = ({konten}) => (
  <AbsoluteFill>
    <Series>
      <Series.Sequence durationInFrames={90}>
        <HookScene konten={konten} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={60}>
        <SetupScene konten={konten} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={60}>
        <ResolutionScene point={konten.poin[0]} index={0} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={75}>
        <ResolutionScene point={konten.poin[1]} index={1} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={75}>
        <ResolutionScene point={konten.poin[2]} index={2} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={90}>
        <CtaScene konten={konten} />
      </Series.Sequence>
    </Series>
    <Bgm src={konten.audio.bgm} />
  </AbsoluteFill>
);
