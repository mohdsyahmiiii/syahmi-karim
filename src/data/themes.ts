import { Theme, ThemeName } from '@/types';

export const themes: Record<ThemeName, Theme> = {
  dark: {
    name: 'dark',
    displayName: 'Dark Terminal',
    colors: {
      background: '#0a0a0a',
      foreground: '#ffffff',
      accent: '#00ff00',
      secondary: '#888888',
      success: '#00ff00',
      error: '#ff0000',
      warning: '#ffff00',
      cursor: '#ffffff',
      selection: '#333333',
    },
    font: {
      family: '"Fira Code", "JetBrains Mono", "Consolas", monospace',
      size: '14px',
    },
  },
  hacker: {
    name: 'hacker',
    displayName: 'Hacker Green',
    colors: {
      background: '#000000',
      foreground: '#00ff00',
      accent: '#00ff41',
      secondary: '#008f11',
      success: '#00ff41',
      error: '#ff0000',
      warning: '#ffff00',
      cursor: '#00ff00',
      selection: '#003300',
    },
    font: {
      family: '"Fira Code", "JetBrains Mono", "Consolas", monospace',
      size: '14px',
    },
  },
  cyberpunk: {
    name: 'cyberpunk',
    displayName: 'Cyberpunk',
    colors: {
      background: '#0f0f23',
      foreground: '#ff00ff',
      accent: '#00ffff',
      secondary: '#9966cc',
      success: '#00ffff',
      error: '#ff0066',
      warning: '#ffff00',
      cursor: '#ff00ff',
      selection: '#330033',
    },
    font: {
      family: '"Fira Code", "JetBrains Mono", "Consolas", monospace',
      size: '14px',
    },
  },
  retro: {
    name: 'retro',
    displayName: 'Retro Amber',
    colors: {
      background: '#1a1a00',
      foreground: '#ffb000',
      accent: '#ffd700',
      secondary: '#cc8800',
      success: '#ffd700',
      error: '#ff4400',
      warning: '#ffff00',
      cursor: '#ffb000',
      selection: '#332200',
    },
    font: {
      family: '"Fira Code", "JetBrains Mono", "Consolas", monospace',
      size: '14px',
    },
  },
  vscode: {
    name: 'vscode',
    displayName: 'VS Code Dark',
    colors: {
      background: '#1e1e1e',
      foreground: '#d4d4d4',
      accent: '#007acc',
      secondary: '#808080',
      success: '#4ec9b0',
      error: '#f44747',
      warning: '#ffcc02',
      cursor: '#d4d4d4',
      selection: '#264f78',
    },
    font: {
      family: '"Fira Code", "JetBrains Mono", "Consolas", monospace',
      size: '14px',
    },
  },
};

export const defaultTheme: ThemeName = 'dark';

export const getTheme = (themeName: ThemeName): Theme => {
  return themes[themeName] || themes[defaultTheme];
};
