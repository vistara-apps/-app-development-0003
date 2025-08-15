/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(214.3 31.8% 91.4%)',
        input: 'hsl(214.3 31.8% 91.4%)',
        ring: 'hsl(222.2 84% 4.9%)',
        background: 'hsl(220 20% 98%)',
        foreground: 'hsl(222.2 84% 4.9%)',
        surface: 'hsl(0 0% 100%)',
        'muted-foreground': 'hsl(215.4 16.3% 46.9%)',
        muted: 'hsl(210 40% 98%)',
        primary: {
          50: 'hsl(220 70% 95%)',
          100: 'hsl(220 70% 90%)',
          200: 'hsl(220 70% 80%)',
          300: 'hsl(220 70% 70%)',
          400: 'hsl(220 70% 60%)',
          500: 'hsl(220 70% 50%)',
          600: 'hsl(220 70% 40%)',
          700: 'hsl(220 70% 30%)',
          800: 'hsl(220 70% 20%)',
          900: 'hsl(220 70% 10%)',
          DEFAULT: 'hsl(220 70% 50%)',
          foreground: 'hsl(0 0% 100%)',
        },
        accent: {
          50: 'hsl(145 70% 95%)',
          100: 'hsl(145 70% 90%)',
          200: 'hsl(145 70% 80%)',
          300: 'hsl(145 70% 70%)',
          400: 'hsl(145 70% 60%)',
          500: 'hsl(145 70% 50%)',
          600: 'hsl(145 70% 40%)',
          700: 'hsl(145 70% 30%)',
          800: 'hsl(145 70% 20%)',
          900: 'hsl(145 70% 10%)',
          DEFAULT: 'hsl(145 70% 50%)',
          foreground: 'hsl(0 0% 100%)',
        },
        card: {
          DEFAULT: 'hsl(0 0% 100%)',
          foreground: 'hsl(222.2 84% 4.9%)',
        },
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(0, 0%, 0%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-up': 'slideUp 300ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}