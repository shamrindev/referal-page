// Токены из Figma (точные hex). Лежат в `shared`, чтобы любой слой мог взять
// фирменные оттенки; тема MUI собирается из них. Компоненты предпочитают палитру
// темы и обращаются к `tokens` только за оттенками, которых в палитре нет.
export const tokens = {
  // primary — фирменный зелёный; secondary — фон бейджа «оплачено»; paidText — текст «оплачено».
  green: { primary: '#24A78B', secondary: '#CCF0E8', tertiary: '#31BEA0', paidText: '#329A85' },
  // primary — фон инпута/QR; line — контур невыбранного контрола; icon — приглушённый глиф; dark — приглушённый текст.
  grey: { primary: '#F6F6F6', line: '#D5D5D5', icon: '#BDBDBD', dark: '#828282' },
  red: { primary: '#BE2525', tertiary: '#FAE2E2' },
  black: { primary: '#272626', secondary: '#4A4A4A' },
  orange: '#F7931A',
  background: '#FDFDFD',
  white: '#FFFFFF',
  border: '#EFEFEF',
  // Дорожки прогресс-баров (блок статистики): мягкий зелёный против нейтрального серого.
  progress: { track: '#E9F6F0', trackInk: '#EFEFEF' },
} as const;
