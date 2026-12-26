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
        obsidian: '#131416',
        charcoal: '#1B1F22',
        paper: '#F4F3EF',
        sand: '#E8E7E2',
        line: {
          DEFAULT: '#D8D6CF',
          dark: '#2B2E33',
        },
        muted: {
          DEFAULT: '#5A5D63',
          dark: '#A6A9B0',
        },
        brand: {
          DEFAULT: '#FF812D',
          hover: '#E86E1D',
          deep: '#B85012',
          cta: '#FD832E',
          tint: '#FCE7D9',
        },
        primary: {
          500: '#131416',
          600: '#0E0F11',
        },
        secondary: {
          500: '#FF812D',
          600: '#E86E1D',
        },
        accent: {
          50: '#FCE7D9',
          100: '#FAD4BA',
          300: '#FFA566',
          400: '#FF8F45',
          500: '#FF812D',
          600: '#E86E1D',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
