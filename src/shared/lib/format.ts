/**
 * Намеренно без учёта локали: USD всегда показываем в одном фирменном стиле
 * (`$20 000.20`). Даты и относительное время, зависящие от локали, идут через
 * `useFormatter` из next-intl.
 */
export function formatMoney(value: number): string {
  const fixed = value.toFixed(2);
  const dot = fixed.indexOf('.');
  const grouped = fixed.slice(0, dot).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `$${grouped}${fixed.slice(dot)}`;
}
