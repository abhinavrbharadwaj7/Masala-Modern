/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-pink': '#FF007F',
        'deep-charcoal': '#121212',
        'gold-chai': '#D4AF37', // Adding a gold color for the thread
      },
      fontFamily: {
        heading: ['"Rozha One"', 'serif'],
        body: ['"Outfit"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "url('/assets/hero-bg.jpg')", // Placeholder
      }
    },
  },
  plugins: [],
}
