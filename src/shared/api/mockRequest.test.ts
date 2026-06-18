import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError, mockRequest } from './mockRequest';

describe('mockRequest', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it('разрешается глубокой копией после имитации задержки', async () => {
    const data = { a: 1, nested: { b: 2 } };
    const promise = mockRequest('referrals', data);
    await vi.runAllTimersAsync();
    const result = await promise;

    expect(result).toEqual(data);
    expect(result).not.toBe(data);
    expect(result.nested).not.toBe(data.nested);
  });

  it('падает с ApiError, когда флаг для ресурса включён', async () => {
    vi.stubEnv('NEXT_PUBLIC_MOCK_FAIL', 'referrals');
    // Вешаем обработчик реджекта до прокрутки таймеров, чтобы реджект ни на миг
    // не остался необработанным.
    const assertion = expect(mockRequest('referrals', { a: 1 })).rejects.toBeInstanceOf(ApiError);
    await vi.runAllTimersAsync();
    await assertion;
  });

  it('не затрагивает другие ресурсы при точечном флаге', async () => {
    vi.stubEnv('NEXT_PUBLIC_MOCK_FAIL', 'referrals');
    const assertion = expect(mockRequest('stats', { ok: true })).resolves.toEqual({ ok: true });
    await vi.runAllTimersAsync();
    await assertion;
  });

  it('роняет все запросы, когда флаг равен "all"', async () => {
    vi.stubEnv('NEXT_PUBLIC_MOCK_FAIL', 'all');
    const assertion = expect(mockRequest('stats', { ok: true })).rejects.toBeInstanceOf(ApiError);
    await vi.runAllTimersAsync();
    await assertion;
  });
});
