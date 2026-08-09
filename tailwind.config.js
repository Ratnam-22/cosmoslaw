/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
    './styles/**/*.{js,ts,jsx,tsx,mdx}',
    './animations/**/*.{js,ts,jsx,tsx,mdx}',
    './store/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1F3A',
          deep: '#0B1F3A',
          dark: '#081421',
          light: '#112D4E',
        },
        gold: {
          DEFAULT: '#C8A24C',
          light: '#E5C158',
          dark: '#A68233',
          gradient: 'linear-gradient(135deg, #C8A24C 0%, #E5C158 50%, #A68233 100%)',
        },
        body: {
          bg: '#F8F9FB',
          text: '#1B1B1B',
          muted: '#5B6470',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Playfair Display', 'Cormorant Garamond', 'serif'],
        sans: ['var(--font-inter)', 'Inter', 'Manrope', 'sans-serif'],
      },
      borderRadius: {
        luxury: '16px',
        card: '18px',
      },
      boxShadow: {
        luxury: '0 20px 40px -15px rgba(11, 31, 58, 0.07)',
        gold: '0 10px 30px -10px rgba(200, 162, 76, 0.25)',
        card: '0 4px 20px rgba(0, 0, 0, 0.04)',
        hover: '0 20px 50px rgba(11, 31, 58, 0.12)',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float-gentle': 'floatGentle 6s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.03)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
