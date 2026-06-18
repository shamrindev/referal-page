/**
 * Проверка полноты: вызов в `default` ветке switch по закрытому union — новый
 * член union станет ошибкой компиляции здесь (и бросит исключение в рантайме).
 */
export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${String(value)}`);
}
