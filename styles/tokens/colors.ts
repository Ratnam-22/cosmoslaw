export const colors = {
  primary: {
    deepNavy: '#0B1F3A',
    navy800: '#0E2748',
    navy700: '#112D4E',
  },
  secondary: {
    midnightBlue: '#112D4E',
    darkSection: '#081421',
  },
  accent: {
    gold: '#C8A24C',
    goldLight: '#E5C158',
    goldDark: '#A68233',
    goldGradient: 'linear-gradient(135deg, #C8A24C 0%, #E5C158 50%, #A68233 100%)',
  },
  background: {
    light: '#F8F9FB',
    card: '#FFFFFF',
    dark: '#081421',
    glass: 'rgba(255, 255, 255, 0.75)',
    glassDark: 'rgba(11, 31, 58, 0.85)',
  },
  text: {
    primary: '#1B1B1B',
    secondary: '#5B6470',
    muted: '#8C94A0',
    light: '#FFFFFF',
    gold: '#C8A24C',
  },
  border: {
    subtle: 'rgba(0, 0, 0, 0.08)',
    light: 'rgba(255, 255, 255, 0.12)',
    gold: 'rgba(200, 162, 76, 0.3)',
    goldActive: '#C8A24C',
  },
  status: {
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
} as const;

export type Colors = typeof colors;
