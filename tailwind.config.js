const { colors, fonts } = require('./src/theme/tokens');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors,
      fontFamily: Object.fromEntries(Object.entries(fonts).map(([name, family]) => [name, [family]])),
      maxWidth: { page: '1280px', prose: '680px' },
    },
  },
  plugins: [],
};
