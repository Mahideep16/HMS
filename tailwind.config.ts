import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          primary: '#167D55',
          dark: '#105B3E',
          light: '#E8F5EC',
          bg: '#F3FAF5',
          white: '#FFFFFF',
          text: '#20352B',
          'text-secondary': '#64756B',
          border: '#DFEAE2',
        },
      },
    },
  },
  plugins: [],
};

export default config;
