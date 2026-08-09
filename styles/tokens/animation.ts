export const animationTokens = {
  durations: {
    fast: 0.35,
    normal: 0.6,
    slow: 1.2,
    hero: 1.8,
  },
  easings: {
    power4Out: 'power4.out',
    expoOut: 'expo.out',
    circOut: 'circ.out',
    backOut: 'back.out(1.7)',
    luxuryEase: 'cubic-bezier(0.25, 1, 0.5, 1)',
    smoothInOut: 'power3.inOut',
  },
} as const;

export type AnimationTokens = typeof animationTokens;
