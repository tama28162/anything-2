import React from 'react';
import {Composition} from 'remotion';
import {MistralNano, mistralNanoSchema} from './videos/MistralNano';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MistralNano"
      component={MistralNano}
      schema={mistralNanoSchema}
      durationInFrames={1800}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{title: 'Mistral 5 Nano'}}
    />
  );
};
