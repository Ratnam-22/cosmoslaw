export const radius = {
  none: '0px',
  sm: '6px',
  md: '12px',
  lg: '16px',
  xl: '18px',
  '2xl': '24px',
  full: '9999px',
  card: '18px',
  button: '8px',
} as const;

export type Radius = typeof radius;
