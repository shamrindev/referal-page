import type { routing } from '@/shared/config/i18n/routing';
import type messages from '../../../messages/ru.json';

// Типобезопасный i18n: ключи `t('...')` и локаль проверяются типами.
// next-intl реэкспортирует ядровой интерфейс `AppConfig` из `use-intl`.
declare module 'use-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
