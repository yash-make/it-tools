import { defineThemes } from './theme.models';

// Notion design language (DESIGN-notion.md): warm paper canvas, near-black ink,
// a single structural blue for actions, and a barely-there elevation system.
export const { themes: appThemes, useTheme: useAppTheme } = defineThemes({
  light: {
    background: '#f6f5f4',
    text: {
      baseColor: '#31302e',
      mutedColor: '#615d59',
    },
    default: {
      color: 'rgba(0, 0, 0, 0.05)',
      colorHover: 'rgba(0, 0, 0, 0.09)',
      colorPressed: 'rgba(0, 0, 0, 0.16)',
    },
    primary: {
      color: '#0075de',
      colorHover: '#1a84e4',
      colorPressed: '#005bab',
      colorFaded: '#0075de1f',
    },
    warning: {
      color: '#dd5b00',
      colorHover: '#e56f1c',
      colorPressed: '#793400',
      colorFaded: '#dd5b0024',
    },
    success: {
      color: '#1aae39',
      colorHover: '#2fc04e',
      colorPressed: '#12852c',
      colorFaded: '#1aae3924',
    },
    error: {
      color: '#d03050',
      colorHover: '#de576d',
      colorPressed: '#ab1f3f',
      colorFaded: '#d030502a',
    },
  },
  dark: {
    background: '#1c1c1c',
    text: {
      baseColor: '#ffffffd1',
      mutedColor: '#ffffff80',
    },
    default: {
      color: 'rgba(255, 255, 255, 0.08)',
      colorHover: 'rgba(255, 255, 255, 0.12)',
      colorPressed: 'rgba(255, 255, 255, 0.24)',
    },
    primary: {
      color: '#3d92e4',
      colorHover: '#62aef0',
      colorPressed: '#0075de',
      colorFaded: '#0075de2e',
    },
    warning: {
      color: '#e8854a',
      colorHover: '#f09a64',
      colorPressed: '#dd5b00',
      colorFaded: '#dd5b002e',
    },
    success: {
      color: '#3ec55b',
      colorHover: '#55d071',
      colorPressed: '#1aae39',
      colorFaded: '#1aae392e',
    },
    error: {
      color: '#e88080',
      colorHover: '#e98b8b',
      colorPressed: '#e57272',
      colorFaded: '#e8808029',
    },
  },
});
