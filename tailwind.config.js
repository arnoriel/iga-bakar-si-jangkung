/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'jangkung-dark': '#1a1a1a',
        'jangkung-primary': '#d97706', // Amber-600 like (Fire/Grill)
        'jangkung-accent': '#f59e0b', // Gold (Premium)
        'jangkung-clay': '#78350f', // Brown (Cobek/Earth)
        'jangkung-cream': '#fdfbf7', // Background
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'grill-pattern': "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2574&auto=format&fit=crop')",
      }
    },
  },
  plugins: [],
}