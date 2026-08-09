export const shadows = {
  subtle: '0 2px 10px rgba(0, 0, 0, 0.04)',
  card: '0 10px 30px -10px rgba(11, 31, 58, 0.06)',
  cardHover: '0 20px 40px -10px rgba(11, 31, 58, 0.12)',
  goldGlow: '0 10px 30px -5px rgba(200, 162, 76, 0.3)',
  modal: '0 25px 50px -12px rgba(8, 20, 33, 0.25)',
  glass: '0 8px 32px 0 rgba(11, 31, 58, 0.08)',
} as const;

export type Shadows = typeof shadows;
