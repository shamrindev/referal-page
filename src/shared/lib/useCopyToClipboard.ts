'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface UseCopyToClipboard {
  copied: boolean;
  copy: (text: string) => void;
}

/**
 * Флаг `copied` сбрасывается сам через `resetDelay`. Хук без привязки к UI —
 * компонент сам решает, как показать обратную связь (тост, иконка и т.п.).
 */
export function useCopyToClipboard(resetDelay = 2500): UseCopyToClipboard {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const flagCopied = useCallback(() => {
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), resetDelay);
  }, [resetDelay]);

  const copy = useCallback(
    (text: string) => {
      // Помечаем «скопировано» только когда запись реально прошла: не врём при
      // недоступном API или отклонённой/упавшей записи.
      try {
        const result = navigator.clipboard?.writeText(text);
        if (!result) return;
        result.then(flagCopied).catch(() => {});
      } catch {
        /* clipboard недоступен — молчим */
      }
    },
    [flagCopied],
  );

  return { copied, copy };
}
