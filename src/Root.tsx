import React from 'react';
import {loadFont} from '@remotion/google-fonts/Archivo';
import {Composition} from 'remotion';
import konten from './data/konten.json';
import {NewYearNewMe} from './videos/NewYearNewMe';

loadFont('normal', {weights: ['500', '700'], subsets: ['latin']});

export const RemotionRoot: React.FC = () => (
  <Composition
    id="NewYearNewMe"
    component={NewYearNewMe}
    durationInFrames={450}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{konten}}
  />
);
