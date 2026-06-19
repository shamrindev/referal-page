import { describe, expect, it } from 'vitest';
import { ActionStatus, ReferralAction } from '../model/types';
import { referralAccent, referralAction } from './derive';

describe('referralAccent', () => {
  it('равен "error" только для неактивных рефералов', () => {
    expect(referralAccent(ActionStatus.Inactive)).toBe('error');
  });

  it('равен "success" для вовлечённых рефералов', () => {
    expect(referralAccent(ActionStatus.Active)).toBe('success');
    expect(referralAccent(ActionStatus.ViewedInvite)).toBe('success');
    expect(referralAccent(ActionStatus.CreatedAccount)).toBe('success');
  });
});

describe('referralAction', () => {
  it('предлагает напоминание для просмотренных, но неактивных приглашений', () => {
    expect(referralAction(ActionStatus.ViewedInvite)).toBe(ReferralAction.SendReminder);
  });

  it('предлагает скидку после создания аккаунта', () => {
    expect(referralAction(ActionStatus.CreatedAccount)).toBe(ReferralAction.SendDiscount);
  });

  it('не предлагает действия для активных или неактивных рефералов', () => {
    expect(referralAction(ActionStatus.Active)).toBe(ReferralAction.None);
    expect(referralAction(ActionStatus.Inactive)).toBe(ReferralAction.None);
  });
});
