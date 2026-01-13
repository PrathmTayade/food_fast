/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        quicksand: ['Quicksand-Regular', 'sans-serif'],
        'quicksand-bold': ['Quicksand-Bold'],
        'quicksand-semibold': ['Quicksand-SemiBold', 'sans-serif'],
        'quicksand-light': ['Quicksand-Light', 'sans-serif'],
        'quicksand-medium': ['Quicksand-Medium', 'sans-serif'],
      },
      colors: {
        primary: '#FE8C00',
        white: {
          DEFAULT: '#ffffff',
          100: '#fafafa',
        },
        gray: {
          100: '#878787',
          200: '#d1d5db',
        },
        dark: {
          100: '#181C2E',
        },
        error: '#F14141',
        success: '#2F9B65',
      },
    },
  },
  plugins: [],
};
