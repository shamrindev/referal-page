'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { ReferralsStore } from './referralsStore';

const ReferralStoreContext = createContext<ReferralsStore | null>(null);

export function ReferralStoreProvider({
  children,
  store,
}: {
  children: ReactNode;
  /** Готовый стор для тестов / Storybook. По умолчанию создаётся новый. */
  store?: ReferralsStore;
}) {
  // Один стабильный инстанс на маунт (ленивый инициализатор срабатывает однажды),
  // никогда не модульный синглтон — он протёк бы состоянием между SSR-запросами.
  const [instance] = useState(() => store ?? new ReferralsStore());

  // `load` мутирует через MobX-экшен, поэтому это не setState-в-эффекте.
  useEffect(() => {
    void instance.load();
  }, [instance]);

  return <ReferralStoreContext.Provider value={instance}>{children}</ReferralStoreContext.Provider>;
}

export function useReferralsStore(): ReferralsStore {
  const store = useContext(ReferralStoreContext);
  if (store === null) {
    throw new Error('useReferralsStore must be used within <ReferralStoreProvider>.');
  }
  return store;
}
