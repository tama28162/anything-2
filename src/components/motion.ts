import {Easing, interpolate, spring} from 'remotion';

export const settle = (frame: number, from = 0.96, frames = 12) =>
  interpolate(frame, [0, frames], [from, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

export const rise = (frame: number, fps: number, delay = 0) =>
  spring({frame: frame - delay, fps, config: {damping: 200}});
