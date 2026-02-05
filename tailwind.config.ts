import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        notion: {
          DEFAULT: '#000000',
          light: '#2f3437',
          border: '#373b3e',
          hover: '#2a2d2f',
          accent: '#2eaadc',
          bg: '#191919',
          card: '#202020',
          surface: '#252525',
          muted: '#9b9a97',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
