import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useCopyToClipboard } from './useCopyToClipboard';

/** Ставит (или убирает) заглушку `navigator.clipboard.writeText` на один тест. */
function stubWriteText(writeText: ((text: string) => Promise<void>) | null) {
  Object.defineProperty(navigator, 'clipboard', {
    value: writeText ? { writeText } : undefined,
    configurable: true,
    writable: true,
  });
}

describe('useCopyToClipboard', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    Reflect.deleteProperty(navigator, 'clipboard');
  });

  it('выставляет флаг copied при успешной записи, затем автоматически сбрасывается по истечении задержки', async () => {
    stubWriteText(() => Promise.resolve());
    const { result } = renderHook(() => useCopyToClipboard(2500));

    expect(result.current.copied).toBe(false);

    await act(async () => {
      result.current.copy('https://example.com/invite');
    });
    expect(result.current.copied).toBe(true);

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(result.current.copied).toBe(false);
  });

  it('не сообщает об успехе, когда clipboard API недоступен', async () => {
    stubWriteText(null);
    const { result } = renderHook(() => useCopyToClipboard());

    await act(async () => {
      result.current.copy('https://example.com/invite');
    });
    expect(result.current.copied).toBe(false);
  });

  it('не сообщает об успехе, когда запись отклонена', async () => {
    stubWriteText(() => Promise.reject(new Error('not focused')));
    const { result } = renderHook(() => useCopyToClipboard());

    await act(async () => {
      result.current.copy('https://example.com/invite');
    });
    expect(result.current.copied).toBe(false);
  });
});
