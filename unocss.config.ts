import {
  defineConfig,
  presetAttributify,
  presetTypography,
  presetUno,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss';

import { presetScrollbar } from 'unocss-preset-scrollbar';

// Design tokens sourced from DESIGN-notion.md (Notion design language).
export default defineConfig({
  presets: [presetUno(), presetAttributify({ ignoreAttributes: ['size'] }), presetTypography(), presetScrollbar()],
  transformers: [transformerDirectives(), transformerVariantGroup()],
  theme: {
    colors: {
      'primary': '#0075de',
      'primary-active': '#005bab',
      'secondary': '#213183',
      'on-primary': '#ffffff',
      'canvas': '#ffffff',
      'canvas-soft': '#f6f5f4',
      'surface': '#ffffff',
      'ink': '#000000',
      'ink-secondary': '#31302e',
      'ink-muted': '#615d59',
      'ink-faint': '#a39e98',
      'hairline': '#e6e6e6',
      'accent-sky': '#62aef0',
      'accent-purple': '#d6b6f6',
      'accent-purple-deep': '#391c57',
      'accent-pink': '#ff64c8',
      'accent-orange': '#dd5b00',
      'accent-orange-deep': '#793400',
      'accent-teal': '#2a9d99',
      'accent-green': '#1aae39',
      'accent-brown': '#523410',
    },
    fontFamily: {
      notion: 'Inter, "NotionInter", -apple-system, system-ui, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
    },
  },
  shortcuts: {
    'pretty-scrollbar': 'scrollbar scrollbar-rounded scrollbar-thumb-color-gray-300 scrollbar-track-color-gray-100 dark:scrollbar-thumb-color-#424242 dark:scrollbar-track-color-#686868',
    'divider': 'h-1px bg-current op-10',
    'bg-surface': 'bg-[var(--nt-app-surface)]',
    'bg-background': 'bg-[var(--nt-app-bg)]',
  },
});
