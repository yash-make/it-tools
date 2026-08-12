import { defineThemes } from '../theme/theme.models';

// feature-card: white surface, hairline border, rounded 12px (rounded.lg).
export const { useTheme } = defineThemes({
  dark: {
    backgroundColor: '#232323',
    borderColor: '#2e2e2e',
  },
  light: {
    backgroundColor: '#ffffff',
    borderColor: '#e6e6e6',
  },
});
