import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#030611',
        foreground: '#f1f5f9',
      },
    },
  },
  plugins: [],
};

export default config;
