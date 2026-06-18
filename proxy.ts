import createMiddleware from 'next-intl/middleware';
import { routing } from './src/shared/config/i18n/routing';

// Next.js 16 renamed the `middleware` convention to `proxy`. next-intl's
// `createMiddleware` returns a request handler that works as the default export.
export default createMiddleware(routing);

export const config = {
  // Match all pathnames except API routes, Next internals and files with an extension.
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
