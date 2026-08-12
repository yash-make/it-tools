import { defineThemes } from '../theme/theme.models';

// text-input: white surface, 1px #ddd border, tight 4px radius (rounded.xs).
export const { useTheme } = defineThemes({
  dark: {
    backgroundColor: '#232323',
    borderColor: '#3a3a3a',

    focus: {
      backgroundColor: '#0075de14',
    },
  },
  light: {
    backgroundColor: '#ffffff',
    borderColor: '#dddddd',

    focus: {
      backgroundColor: '#ffffff',
    },
  },
});
