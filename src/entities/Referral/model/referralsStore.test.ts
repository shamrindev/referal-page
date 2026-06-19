import { describe, expect, it } from 'vitest';
import { ReferralsStore } from './referralsStore';
import { ActionStatus, PaymentStatus, type Referral } from './types';

function makeReferral(overrides: Partial<Referral> = {}): Referral {
  return {
    id: '1',
    name: 'Test',
    avatarUrl: null,
    line: 1,
    registeredAt: '2026-01-01',
    actionStatus: ActionStatus.Active,
    paymentStatus: PaymentStatus.Paid,
    monthsOnPro: 0,
    creditedAt: null,
    commissionPercent: 20,
    monthlyAmount: 7.8,
    ...overrides,
  };
}

async function storeWith(items: Referral[]): Promise<ReferralsStore> {
  const store = new ReferralsStore(() => Promise.resolve(items));
  await store.load();
  return store;
}

const ids = (items: Referral[]) => items.map((r) => r.id);

describe('ReferralsStore', () => {
  describe('жизненный цикл загрузки', () => {
    it('начинает с состояния загрузки до завершения любого запроса', () => {
      const store = new ReferralsStore(() => new Promise(() => {}));
      expect(store.isLoading).toBe(true);
      expect(store.isError).toBe(false);
      expect(store.items).toEqual([]);
    });

    it('успешный load() заполняет items и переходит в success', async () => {
      const store = await storeWith([makeReferral({ id: 'a' })]);
      expect(store.status).toBe('success');
      expect(store.isLoading).toBe(false);
      expect(ids(store.items)).toEqual(['a']);
    });

    it('ошибка load() записывает ошибку и переходит в error', async () => {
      const store = new ReferralsStore(() => Promise.reject(new Error('network down')));
      await store.load();
      expect(store.isError).toBe(true);
      expect(store.error).toBe('network down');
      expect(store.items).toEqual([]);
    });

    it('reload() перезапускает фетчер', async () => {
      let calls = 0;
      const store = new ReferralsStore(() => {
        calls += 1;
        return Promise.resolve([makeReferral({ id: String(calls) })]);
      });
      await store.load();
      await store.reload();
      expect(calls).toBe(2);
      expect(ids(store.items)).toEqual(['2']);
    });
  });

  it('возвращает все элементы в исходном порядке по умолчанию', async () => {
    const store = await storeWith([
      makeReferral({ id: 'a' }),
      makeReferral({ id: 'b' }),
      makeReferral({ id: 'c' }),
    ]);
    expect(ids(store.visibleItems)).toEqual(['a', 'b', 'c']);
  });

  describe('поиск', () => {
    it('ищет по имени без учёта регистра и по подстроке', async () => {
      const store = await storeWith([
        makeReferral({ id: 'a', name: 'Инна' }),
        makeReferral({ id: 'b', name: 'Иван' }),
        makeReferral({ id: 'c', name: 'Олег' }),
      ]);
      store.setSearchQuery('ин');
      expect(ids(store.visibleItems)).toEqual(['a']);
    });

    it('ищет по id', async () => {
      const store = await storeWith([makeReferral({ id: '50884' }), makeReferral({ id: '12345' })]);
      store.setSearchQuery('508');
      expect(ids(store.visibleItems)).toEqual(['50884']);
    });

    it('игнорирует пробелы по краям и возвращает все при пустом запросе', async () => {
      const store = await storeWith([makeReferral({ id: 'a' }), makeReferral({ id: 'b' })]);
      store.setSearchQuery('   ');
      expect(ids(store.visibleItems)).toEqual(['a', 'b']);
    });
  });

  describe('фильтры', () => {
    it('фильтрует по статусу действия', async () => {
      const store = await storeWith([
        makeReferral({ id: 'a', actionStatus: ActionStatus.Active }),
        makeReferral({ id: 'b', actionStatus: ActionStatus.Inactive }),
      ]);
      store.setActionStatusFilter(ActionStatus.Inactive);
      expect(ids(store.visibleItems)).toEqual(['b']);
    });

    it('оплата "paid" оставляет только Paid', async () => {
      const store = await storeWith([
        makeReferral({ id: 'a', paymentStatus: PaymentStatus.Paid }),
        makeReferral({ id: 'b', paymentStatus: PaymentStatus.NoAction }),
        makeReferral({ id: 'c', paymentStatus: PaymentStatus.Churned }),
      ]);
      store.setPaymentStatusFilter(PaymentStatus.Paid);
      expect(ids(store.visibleItems)).toEqual(['a']);
    });

    it('оплата "unpaid" оставляет всё, кроме Paid', async () => {
      const store = await storeWith([
        makeReferral({ id: 'a', paymentStatus: PaymentStatus.Paid }),
        makeReferral({ id: 'b', paymentStatus: PaymentStatus.NoAction }),
        makeReferral({ id: 'c', paymentStatus: PaymentStatus.Churned }),
      ]);
      store.setPaymentStatusFilter('unpaid');
      expect(ids(store.visibleItems)).toEqual(['b', 'c']);
    });

    it('объединяет поиск и фильтры по AND', async () => {
      const store = await storeWith([
        makeReferral({ id: 'a', name: 'Иван', actionStatus: ActionStatus.Active }),
        makeReferral({ id: 'b', name: 'Иван', actionStatus: ActionStatus.Inactive }),
        makeReferral({ id: 'c', name: 'Олег', actionStatus: ActionStatus.Active }),
      ]);
      store.setSearchQuery('иван');
      store.setActionStatusFilter(ActionStatus.Active);
      expect(ids(store.visibleItems)).toEqual(['a']);
    });
  });

  describe('сортировка', () => {
    it('сначала новые по дате регистрации', async () => {
      const store = await storeWith([
        makeReferral({ id: 'old', registeredAt: '2026-01-01' }),
        makeReferral({ id: 'new', registeredAt: '2026-05-17' }),
        makeReferral({ id: 'mid', registeredAt: '2026-03-10' }),
      ]);
      store.setSortOrder('newest');
      expect(ids(store.visibleItems)).toEqual(['new', 'mid', 'old']);
    });

    it('сначала старые по дате регистрации', async () => {
      const store = await storeWith([
        makeReferral({ id: 'old', registeredAt: '2026-01-01' }),
        makeReferral({ id: 'new', registeredAt: '2026-05-17' }),
      ]);
      store.setSortOrder('oldest');
      expect(ids(store.visibleItems)).toEqual(['old', 'new']);
    });

    it('сначала самые выгодные (monthlyAmount × commission)', async () => {
      const store = await storeWith([
        makeReferral({ id: 'low', monthlyAmount: 10, commissionPercent: 5 }), // 50
        makeReferral({ id: 'high', monthlyAmount: 10, commissionPercent: 20 }), // 200
        makeReferral({ id: 'mid', monthlyAmount: 7.8, commissionPercent: 20 }), // 156
      ]);
      store.setSortOrder('most_profitable');
      expect(ids(store.visibleItems)).toEqual(['high', 'mid', 'low']);
    });

    it('сначала line 1, затем line 2 (стабильно внутри линии)', async () => {
      const store = await storeWith([
        makeReferral({ id: 'a', line: 2 }),
        makeReferral({ id: 'b', line: 1 }),
        makeReferral({ id: 'c', line: 2 }),
        makeReferral({ id: 'd', line: 1 }),
      ]);
      store.setSortOrder('line_1_first');
      expect(ids(store.visibleItems)).toEqual(['b', 'd', 'a', 'c']);
    });

    it('сначала line 2, затем line 1 (стабильно внутри линии)', async () => {
      const store = await storeWith([
        makeReferral({ id: 'a', line: 2 }),
        makeReferral({ id: 'b', line: 1 }),
        makeReferral({ id: 'c', line: 2 }),
      ]);
      store.setSortOrder('line_2_first');
      expect(ids(store.visibleItems)).toEqual(['a', 'c', 'b']);
    });

    it('не мутирует исходные элементы', async () => {
      const store = await storeWith([
        makeReferral({ id: 'old', registeredAt: '2026-01-01' }),
        makeReferral({ id: 'new', registeredAt: '2026-05-17' }),
      ]);
      store.setSortOrder('newest');
      void store.visibleItems;
      expect(ids(store.items)).toEqual(['old', 'new']);
    });
  });

  describe('производные флаги и сброс', () => {
    it('isEmpty равен true только после успешной загрузки, когда ничего не видно', async () => {
      const store = await storeWith([makeReferral({ id: 'a', name: 'Инна' })]);
      expect(store.isEmpty).toBe(false);
      store.setSearchQuery('zzz');
      expect(store.isEmpty).toBe(true);
    });

    it('isEmpty равен false во время загрузки', () => {
      const store = new ReferralsStore(() => new Promise(() => {}));
      expect(store.isEmpty).toBe(false);
    });

    it('resetFilters сбрасывает поиск, фильтры и сортировку к значениям по умолчанию', async () => {
      const store = await storeWith([
        makeReferral({ id: 'a', name: 'Инна' }),
        makeReferral({ id: 'b', name: 'Олег' }),
      ]);
      store.setSearchQuery('ин');
      store.setActionStatusFilter(ActionStatus.Active);
      store.setPaymentStatusFilter(PaymentStatus.Paid);
      store.setSortOrder('newest');

      store.resetFilters();

      expect(store.searchQuery).toBe('');
      expect(store.actionStatusFilter).toBe('all');
      expect(store.paymentStatusFilter).toBe('all');
      expect(store.sortOrder).toBe('default');
      expect(ids(store.visibleItems)).toEqual(['a', 'b']);
    });
  });
});
