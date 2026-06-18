import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useAsync } from './useAsync';

describe('useAsync', () => {
  it("начинает с загрузки, затем переходит в 'success' с данными", async () => {
    const { result } = renderHook(() => useAsync(() => Promise.resolve(42)));

    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.data).toBe(42);
    expect(result.current.isError).toBe(false);
  });

  it('перехватывает отклонение как ошибку', async () => {
    const { result } = renderHook(() => useAsync(() => Promise.reject(new Error('boom'))));

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error?.message).toBe('boom');
    expect(result.current.data).toBeUndefined();
  });

  it('reload() заново запускает фетчер', async () => {
    let calls = 0;
    const { result } = renderHook(() =>
      useAsync(() => {
        calls += 1;
        return Promise.resolve(calls);
      }),
    );

    await waitFor(() => expect(result.current.data).toBe(1));
    act(() => result.current.reload());
    await waitFor(() => expect(result.current.data).toBe(2));
  });
});
