export const tokens = {
  green: { primary: '#24A78B', secondary: '#CCF0E8', tertiary: '#31BEA0', paidText: '#329A85' },
  grey: { primary: '#F6F6F6', line: '#D5D5D5', icon: '#BDBDBD', dark: '#828282' },
  red: { primary: '#BE2525', tertiary: '#FAE2E2' },
  black: { primary: '#272626', secondary: '#4A4A4A' },
  orange: '#F7931A',
  background: '#FDFDFD',
  white: '#FFFFFF',
  border: '#EFEFEF',
  progress: { track: '#E9F6F0', trackInk: '#EFEFEF' },
  // Единственная тень в приложении — всплывающая карточка фильтра/меню.
  shadow: { popover: '0 12px 24px -8px rgba(16, 24, 40, 0.12)' },
} as const;
