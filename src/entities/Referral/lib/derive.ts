import { assertNever } from '@/shared/lib/assertNever';
import { ActionStatus, ReferralAction } from '../model/types';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Целые календарные дни между ISO-датой и `now`; будущие даты приводятся к 0.
export function daysAgo(fromISO: string, now: Date): number {
  const diff = now.getTime() - new Date(fromISO).getTime();
  return Math.max(0, Math.floor(diff / MS_PER_DAY));
}

// Акцент строки: красный для неактивных рефералов, зелёный для остальных.
export function referralAccent(status: ActionStatus): 'success' | 'error' {
  return status === ActionStatus.Inactive ? 'error' : 'success';
}

export function referralAction(status: ActionStatus): ReferralAction {
  switch (status) {
    case ActionStatus.ViewedInvite:
      return ReferralAction.SendReminder;
    case ActionStatus.CreatedAccount:
      return ReferralAction.SendDiscount;
    case ActionStatus.Active:
    case ActionStatus.Inactive:
      return ReferralAction.None;
    default:
      return assertNever(status);
  }
}
