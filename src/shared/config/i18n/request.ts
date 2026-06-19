import { getRequestConfig } from 'next-intl/server';
import { resolveLocale } from './resolveLocale';

// «Без i18n-роутинга»: сегмент URL игнорируем, локаль на каждый запрос
// берём из cookie + Accept-Language.
export default getRequestConfig(async () => {
  const locale = await resolveLocale();

  return {
    locale,
    messages: (await import(`../../../../messages/${locale}.json`)).default,
  };
});
