export const BPM = 127.45;
export const FPS = 30;
export const FIRST_BEAT_FRAME = 4.18;
export const BEAT_FRAMES = (60 * FPS) / BPM;
export const TRANSITION_FRAMES = 14;

export const beatPulse = (frame: number) => {
  const phase = (((frame - FIRST_BEAT_FRAME) % BEAT_FRAMES) + BEAT_FRAMES) % BEAT_FRAMES;
  return Math.exp(-phase * 0.42);
};
