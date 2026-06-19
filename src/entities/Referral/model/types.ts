export type ReferralLine = 1 | 2;

/** Статус действия / приглашённого (фильтр «Статус приглашённого»). */
export enum ActionStatus {
  Active = 'active', // Активный
  ViewedInvite = 'viewed_invite', // Посмотрел приглашение
  CreatedAccount = 'created_account', // Создал аккаунт
  Inactive = 'inactive', // Неактивен
}

/** Статус оплаты. «Неоплаченные» = всё, кроме Paid. */
export enum PaymentStatus {
  Paid = 'paid', // Оплачено
  NoAction = 'no_action', // Нет действий
  Churned = 'churned', // Отключившийся
}

/** Действие в колонке «Действие» (выводится из статуса действия). */
export enum ReferralAction {
  None = 'none', // Нет
  SendReminder = 'send_reminder', // Отправить напоминание
  SendDiscount = 'send_discount', // Отправить скидку
}

export interface Referral {
  id: string;
  name: string;
  avatarUrl: string | null;
  line: ReferralLine;
  /** ISO-дата регистрации. */
  registeredAt: string;
  actionStatus: ActionStatus;
  paymentStatus: PaymentStatus;
  /** «Месяцев на PRO». */
  monthsOnPro: number;
  /** «Дата зачисления»: ISO-дата или null («Нет»). */
  creditedAt: string | null;
  /** «Мои зачисления» — комиссия реферера, %. */
  commissionPercent: number;
  /** «Мои зачисления» — стоимость подписки реферала, $/мес. */
  monthlyAmount: number;
}

export type ActionStatusFilter = ActionStatus | 'all';
// 'unpaid' — производная корзина (всё, кроме Paid), своего члена enum у неё нет;
// положительный случай привязан к enum, чтобы не разошёлся вручную.
export type PaymentStatusFilter = 'all' | 'unpaid' | PaymentStatus.Paid;

export type SortOrder =
  | 'default'
  | 'newest'
  | 'oldest'
  | 'most_profitable'
  | 'line_1_first'
  | 'line_2_first';
