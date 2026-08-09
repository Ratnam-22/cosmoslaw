export const typography = {
  fonts: {
    heading: 'var(--font-playfair), "Playfair Display", "Cormorant Garamond", serif',
    body: 'var(--font-inter), "Inter", "Manrope", sans-serif',
  },
  sizes: {
    hero: 'clamp(2.5rem, 5vw + 1rem, 4.5rem)', // 40px to 72px desktop
    h1: 'clamp(2rem, 3.5vw + 0.8rem, 3.25rem)',  // 32px to 52px
    h2: 'clamp(1.75rem, 2.5vw + 0.5rem, 2.5rem)',// 28px to 40px
    h3: 'clamp(1.25rem, 1.5vw + 0.4rem, 1.75rem)',// 20px to 28px
    bodyLarge: '1.125rem', // 18px
    body: '1rem',          // 16px
    small: '0.875rem',     // 14px
    tiny: '0.75rem',       // 12px
  },
  weights: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeights: {
    tight: 1.1,
    heading: 1.25,
    body: 1.6,
    loose: 1.8,
  },
  letterSpacings: {
    tight: '-0.02em',
    normal: '0',
    wide: '0.05em',
    wider: '0.1em',
    widest: '0.2em',
  },
} as const;

export type Typography = typeof typography;
