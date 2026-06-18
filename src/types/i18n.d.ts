import type { routing } from '@/shared/config/i18n/routing';
import type messages from '../../messages/ru.json';

// Typed i18n: makes `t('...')` keys and the active locale type-checked.
// next-intl re-exports the core `AppConfig` interface from `use-intl`.
declare module 'use-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
