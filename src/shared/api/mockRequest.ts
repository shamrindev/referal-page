/**
 * Бэкенда нет — это его заглушка, чтобы UI прогонял реальные async-состояния.
 * Каждый запрос имитирует задержку, а падает запрос ТОЛЬКО когда ресурс указан в
 * детерминированном dev-тогле (не случайно): ревьюер видит стабильный успех и сам
 * включает путь ошибки.
 *
 *   - URL query:  ?fail=referrals  ·  ?fail=stats  ·  ?fail=all  (через запятую)
 *   - env var:    NEXT_PUBLIC_MOCK_FAIL=referrals,stats
 */

/** Бросается из {@link mockRequest}, когда у ресурса включён тогл падения. */
export class ApiError extends Error {
  constructor(public readonly resource: string) {
    super(`Request for "${resource}" failed`);
    this.name = 'ApiError';
  }
}

const MIN_LATENCY_MS = 400;
const MAX_LATENCY_MS = 900;

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Детерминированная задержка по имени ресурса (без `Math.random`, поэтому
 * SSR-безопасна и стабильна в тестах), разбросанная по окну латентности.
 */
function latencyFor(resource: string): number {
  let hash = 0;
  for (let i = 0; i < resource.length; i += 1) {
    hash = (hash * 31 + resource.charCodeAt(i)) | 0;
  }
  const span = MAX_LATENCY_MS - MIN_LATENCY_MS;
  return MIN_LATENCY_MS + (Math.abs(hash) % (span + 1));
}

/** Ресурсы с включённым тоглом падения (URL `?fail=` ∪ `NEXT_PUBLIC_MOCK_FAIL`). */
function failingResources(): Set<string> {
  const flags = new Set<string>();
  const add = (raw: string | undefined) => {
    for (const part of (raw ?? '').split(',')) {
      const trimmed = part.trim();
      if (trimmed) flags.add(trimmed);
    }
  };
  add(process.env.NEXT_PUBLIC_MOCK_FAIL);
  if (typeof window !== 'undefined') {
    add(new URLSearchParams(window.location.search).get('fail') ?? undefined);
  }
  return flags;
}

/**
 * Резолвит глубокой копией `data` после имитации round-trip либо реджектит
 * {@link ApiError} при включённом тогле. Копия не даёт мутировать общий seed.
 */
export async function mockRequest<T>(resource: string, data: T): Promise<T> {
  await delay(latencyFor(resource));
  const failing = failingResources();
  if (failing.has(resource) || failing.has('all')) {
    throw new ApiError(resource);
  }
  return structuredClone(data);
}
