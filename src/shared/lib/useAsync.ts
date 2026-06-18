'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type AsyncStatus = 'loading' | 'success' | 'error';

export interface AsyncResult<T> {
  status: AsyncStatus;
  data: T | undefined;
  error: Error | undefined;
  isLoading: boolean;
  isError: boolean;
  reload: () => void;
}

/**
 * `status` стартует с `'loading'`, поэтому mount-эффект только запускает запрос,
 * а обновления состояния идут в async-колбэках. Каждый запуск помечается id,
 * коммитит только последний — это делает безопасными двойной вызов StrictMode и
 * резолв после размонтирования. Fetcher читается через ref, чтобы новая замыкание
 * на каждый рендер не перезапускало эффект и не устаревало при `reload()`.
 */
export function useAsync<T>(fetcher: () => Promise<T>): AsyncResult<T> {
  const [status, setStatus] = useState<AsyncStatus>('loading');
  const [data, setData] = useState<T>();
  const [error, setError] = useState<Error>();

  const runIdRef = useRef(0);
  const fetcherRef = useRef(fetcher);
  // Держим ref на актуальном fetcher, не делая его зависимостью эффекта.
  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  const dispatch = useCallback(() => {
    const runId = (runIdRef.current += 1);
    fetcherRef
      .current()
      .then((result) => {
        if (runId !== runIdRef.current) return;
        setData(result);
        setStatus('success');
      })
      .catch((cause: unknown) => {
        if (runId !== runIdRef.current) return;
        setError(cause instanceof Error ? cause : new Error(String(cause)));
        setStatus('error');
      });
  }, []);

  const reload = useCallback(() => {
    setStatus('loading');
    setError(undefined);
    dispatch();
  }, [dispatch]);

  useEffect(() => {
    dispatch();
    // Инвалидируем текущий запрос при размонтировании, чтобы он не закоммитил поздно.
    return () => {
      runIdRef.current += 1;
    };
  }, [dispatch]);

  return {
    status,
    data,
    error,
    isLoading: status === 'loading',
    isError: status === 'error',
    reload,
  };
}
