import React from 'react';
import {Composition} from 'remotion';
import {ClaudeEditMotion} from './ClaudeEditMotion';
import {DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH} from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ClaudeEditMotion"
      component={ClaudeEditMotion}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
