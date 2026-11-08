import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#020D26',
        'slate-deep': '#172B42',
        brand: {
          DEFAULT: '#289DD2',
          light: '#8ED1FC',
          accent: '#0693E3',
        },
        offwhite: '#F4F7FA',
        'on-dark': {
          DEFAULT: '#FFFFFF',
          muted: 'rgba(255, 255, 255, 0.68)',
        },
        background: '#FFFFFF',
        foreground: '#020D26',
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#020D26',
        },
        popover: {
          DEFAULT: '#FFFFFF',
          foreground: '#020D26',
        },
        primary: {
          DEFAULT: '#0693E3',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#F4F7FA',
          foreground: '#020D26',
        },
        muted: {
          DEFAULT: '#F4F7FA',
          foreground: '#707A8A',
        },
        accent: {
          DEFAULT: '#289DD2',
          foreground: '#FFFFFF',
          hover: '#2563EB',
          light: '#8ED1FC',
        },
        destructive: {
          DEFAULT: '#EF4444',
          foreground: '#FFFFFF',
        },
        border: '#E2E8F0',
        input: '#E2E8F0',
        ring: '#289DD2',
        safety: {
          DEFAULT: '#F97316',
          hover: '#EA580C',
        },
      },
      fontFamily: {
        display: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: '0.5rem',
        md: '0.375rem',
        sm: '0.25rem',
      },
    },
  },
  plugins: [],
};

export default config;
