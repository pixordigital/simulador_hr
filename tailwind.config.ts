import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        hr: {
          blue: {
            900: '#073b68',
            800: '#0b508c',
          },
          orange: {
            500: '#f47116',
            600: '#df6815',
          },
        },
      },
      fontFamily: {
        abel: ['var(--font-abel)'],
        squada: ['var(--font-squada)'],
      },
    },
  },
  plugins: [],
};

export default config;
