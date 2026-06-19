import { makeAutoObservable, runInAction } from 'mobx';
import { assertNever } from '@/shared/lib/assertNever';
import type { AsyncStatus } from '@/shared/lib/useAsync';
import { fetchReferrals } from '../api/fetchReferrals';
import {
  PaymentStatus,
  type ActionStatusFilter,
  type PaymentStatusFilter,
  type Referral,
  type SortOrder,
} from './types';

export type ReferralsFetcher = () => Promise<Referral[]>;

export class ReferralsStore {
  status: AsyncStatus = 'loading';
  error: string | null = null;
  items: Referral[] = [];

  searchQuery = '';
  actionStatusFilter: ActionStatusFilter = 'all';
  paymentStatusFilter: PaymentStatusFilter = 'all';
  sortOrder: SortOrder = 'default';

  // Приватные поля ES не видны MobX и остаются вне графа наблюдаемых без аннотаций.
  readonly #fetcher: ReferralsFetcher;
  #loadId = 0;

  constructor(fetcher: ReferralsFetcher = fetchReferrals) {
    this.#fetcher = fetcher;
    // autoBind, чтобы экшены можно было передавать напрямую как обработчики событий.
    makeAutoObservable(this, {}, { autoBind: true });
  }

  async load(): Promise<void> {
    // Помечаем запуск, чтобы фиксировался только последний: устаревшая загрузка
    // (двойной маунт StrictMode, частый reload) завершится без эффекта.
    const runId = (this.#loadId += 1);
    this.status = 'loading';
    this.error = null;
    try {
      const items = await this.#fetcher();
      if (runId !== this.#loadId) return;
      runInAction(() => {
        this.items = items;
        this.status = 'success';
      });
    } catch (cause) {
      if (runId !== this.#loadId) return;
      runInAction(() => {
        this.status = 'error';
        this.error = cause instanceof Error ? cause.message : String(cause);
      });
    }
  }

  reload(): Promise<void> {
    return this.load();
  }

  setSearchQuery(value: string): void {
    this.searchQuery = value;
  }

  setActionStatusFilter(value: ActionStatusFilter): void {
    this.actionStatusFilter = value;
  }

  setPaymentStatusFilter(value: PaymentStatusFilter): void {
    this.paymentStatusFilter = value;
  }

  setSortOrder(value: SortOrder): void {
    this.sortOrder = value;
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.actionStatusFilter = 'all';
    this.paymentStatusFilter = 'all';
    this.sortOrder = 'default';
  }

  // Поиск, затем фильтры, затем сортировка.
  get visibleItems(): Referral[] {
    const query = this.searchQuery.trim().toLowerCase();

    const filtered = this.items.filter((referral) => {
      const matchesQuery =
        query === '' ||
        referral.name.toLowerCase().includes(query) ||
        referral.id.toLowerCase().includes(query);

      const matchesAction =
        this.actionStatusFilter === 'all' || referral.actionStatus === this.actionStatusFilter;

      const matchesPayment =
        this.paymentStatusFilter === 'all' ||
        (this.paymentStatusFilter === PaymentStatus.Paid
          ? referral.paymentStatus === PaymentStatus.Paid
          : referral.paymentStatus !== PaymentStatus.Paid);

      return matchesQuery && matchesAction && matchesPayment;
    });

    return sortReferrals(filtered, this.sortOrder);
  }

  get isLoading(): boolean {
    return this.status === 'loading';
  }

  get isError(): boolean {
    return this.status === 'error';
  }

  // Пусто только после успешной загрузки, когда ничего не подходит под текущий вид.
  get isEmpty(): boolean {
    return this.status === 'success' && this.visibleItems.length === 0;
  }
}

function sortReferrals(items: Referral[], order: SortOrder): Referral[] {
  // Копируем перед сортировкой: Array.sort мутирует на месте, а наблюдаемый
  // массив нельзя мутировать внутри computed.
  const sorted = [...items];
  switch (order) {
    case 'default':
      return sorted;
    case 'newest':
      return sorted.sort((a, b) => toTime(b.registeredAt) - toTime(a.registeredAt));
    case 'oldest':
      return sorted.sort((a, b) => toTime(a.registeredAt) - toTime(b.registeredAt));
    case 'most_profitable':
      return sorted.sort((a, b) => earningRank(b) - earningRank(a));
    case 'line_1_first':
      return sorted.sort((a, b) => a.line - b.line);
    case 'line_2_first':
      return sorted.sort((a, b) => b.line - a.line);
    default:
      return assertNever(order);
  }
}

function toTime(iso: string): number {
  return new Date(iso).getTime();
}

// Ключ сортировки «самые выгодные»: пропорционален реальному доходу
// (amount × percent ÷ 100); деление на 100 опущено — на порядок оно не влияет.
function earningRank(referral: Referral): number {
  return referral.monthlyAmount * referral.commissionPercent;
}
