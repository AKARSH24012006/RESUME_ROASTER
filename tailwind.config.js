/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        char: '#0B0B0F',
        charraise: '#131318',
        charline: '#232330',
        ember: '#FF5F1F',
        crimson: '#E11D48',
        gold: '#FFB020',
        muted: '#9797A6',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'flame-gradient': 'linear-gradient(135deg, #FFB020 0%, #FF5F1F 45%, #E11D48 100%)',
      },
    },
  },
  plugins: [],
};
