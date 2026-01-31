import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#d4af37',
          50: '#faf8f0',
          100: '#f5f0db',
          200: '#ebe0b8',
          300: '#e0cd8f',
          400: '#d4af37',
          500: '#b8941f',
          600: '#9a7a19',
          700: '#7c6214',
          800: '#5e4a10',
          900: '#40320b',
        },
      },
    },
  },
  plugins: [],
}
export default config
