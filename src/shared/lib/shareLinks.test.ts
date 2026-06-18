import { describe, expect, it } from 'vitest';
import { facebookShareUrl, googleShareUrl, telegramShareUrl, whatsappShareUrl } from './shareLinks';

describe('ссылки для шаринга', () => {
  it('строит ссылку для шаринга в Telegram с закодированными параметрами', () => {
    expect(telegramShareUrl('https://proriski.com/?a=1', 'Join me')).toBe(
      'https://t.me/share/url?url=https%3A%2F%2Fproriski.com%2F%3Fa%3D1&text=Join+me',
    );
  });

  it('строит ссылку для шаринга в WhatsApp с текстом перед ссылкой', () => {
    expect(whatsappShareUrl('https://proriski.com/?a=1', 'Join me')).toBe(
      'https://wa.me/?text=Join+me+https%3A%2F%2Fproriski.com%2F%3Fa%3D1',
    );
  });

  it('строит ссылку для шаринга в Facebook с закодированным url', () => {
    expect(facebookShareUrl('https://proriski.com/?a=1')).toBe(
      'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fproriski.com%2F%3Fa%3D1',
    );
  });

  it('строит ссылку для создания письма в Gmail с текстом перед ссылкой', () => {
    expect(googleShareUrl('https://proriski.com/?a=1', 'Join me')).toBe(
      'https://mail.google.com/mail/?view=cm&fs=1&body=Join+me+https%3A%2F%2Fproriski.com%2F%3Fa%3D1',
    );
  });
});
