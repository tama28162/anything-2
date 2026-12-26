import React from 'react';
import { Composition } from 'remotion';
import { AntiSlopTikTok } from './videos/AntiSlopTikTok';
import { FPS, WIDTH, HEIGHT, TOTAL_FRAMES } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AntiSlopTikTok"
      component={AntiSlopTikTok}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
