import { describe, expect, it } from 'vitest';
import { ActionStatus, ReferralAction } from '../model/types';
import { daysAgo, referralAccent, referralAction } from './derive';

describe('daysAgo', () => {
  const now = new Date('2026-06-18T10:00:00Z');

  it('считает полные календарные дни с указанной даты', () => {
    expect(daysAgo('2026-06-15', now)).toBe(3);
    expect(daysAgo('2026-05-26', now)).toBe(23);
  });

  it('равен 0 для сегодняшней даты', () => {
    expect(daysAgo('2026-06-18', now)).toBe(0);
  });

  it('ограничивает будущие даты нулём', () => {
    expect(daysAgo('2026-07-01', now)).toBe(0);
  });
});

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
