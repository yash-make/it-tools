import type { GlobalThemeOverrides } from 'naive-ui';

// Notion design language — light mode rides the warm paper canvas (#f6f5f4),
// one structural blue (#0075de) for primary actions and focus/active signals.
const primary = '#0075de';
const primaryHover = '#1a84e4';
const primaryPressed = '#005bab';

const commonLight = {
  primaryColor: `${primary}FF`,
  primaryColorHover: `${primaryHover}FF`,
  primaryColorPressed: `${primaryPressed}FF`,
  primaryColorSuppl: `${primaryHover}FF`,
  borderRadius: '8px',
  fontFamily:
    '\'Inter\', \'NotionInter\', -apple-system, system-ui, \'Segoe UI\', \'Helvetica Neue\', Arial, sans-serif',
};

export const lightThemeOverrides: GlobalThemeOverrides = {
  common: commonLight,

  Menu: {
    itemHeight: '32px',
    itemColorHover: 'rgba(0, 0, 0, 0.04)',
    itemTextColor: '#31302e',
    itemTextColorActive: primary,
    itemIconColorActive: primary,
    arrowColor: '#615d59',
  },

  Layout: {
    color: '#f6f5f4',
    siderColor: '#ffffff',
    siderBorderColor: '#e6e6e6',
  },

  Card: {
    color: '#ffffff',
    borderColor: '#e6e6e6',
  },

  Table: {
    tdColor: '#ffffff',
    thColor: '#f6f5f4',
    thTextColor: '#615d59',
    borderColor: '#e6e6e6',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px' },
    },
  },
};

export const darkThemeOverrides: GlobalThemeOverrides = {
  common: {
    ...commonLight,
  },

  Notification: {
    color: '#333333',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px', color: '#1e1e1e' },
    },
  },

  Menu: {
    itemHeight: '32px',
    itemTextColorActive: primary,
    itemIconColorActive: primary,
  },

  Layout: {
    color: '#1c1c1c',
    siderColor: '#232323',
    siderBorderColor: 'transparent',
  },

  Card: {
    color: '#232323',
    borderColor: '#282828',
  },

  Table: {
    tdColor: '#232323',
    thColor: '#353535',
  },
};
