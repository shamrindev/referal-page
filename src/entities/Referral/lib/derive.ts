import { assertNever } from '@/shared/lib/assertNever';
import { ActionStatus, ReferralAction } from '../model/types';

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
