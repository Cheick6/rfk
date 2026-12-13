/**
 * Jetons de design partagés entre Tailwind (classes) et le code (icônes, dégradés).
 * Fichier CommonJS car il est lu par tailwind.config.js.
 */
const colors = {
  background: '#060c14',
  card: '#0d1520',
  raised: '#18212d',
  line: '#212932',
  field: '#6b7a8a',
  ink: '#f0f4f9',
  muted: '#9ba8b6',
  primary: '#1563b0',
  'primary-hover': '#1a6dc0',
  glow: '#42aafb',
  danger: '#ff8a80',
};

/** Sur natif, chaque graisse est une famille distincte : on n'utilise jamais font-bold. */
const fonts = {
  display: 'BarlowCondensed_600SemiBold',
  sans: 'Manrope_400Regular',
  medium: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
};

module.exports = { colors, fonts };
