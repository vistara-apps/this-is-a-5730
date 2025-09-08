/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 40% 20%)',
        accent: 'hsl(160 80% 40%)',
        bg: 'hsl(210 20% 10%)',
        surface: 'hsl(210 20% 15%)',
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1', fontWeight: '700' }],
        'heading': ['1.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.75', fontWeight: '400' }],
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
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
      },
    },
  },
  plugins: [],
}