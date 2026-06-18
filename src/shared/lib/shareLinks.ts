export function telegramShareUrl(url: string, text: string): string {
  const params = new URLSearchParams({ url, text });
  return `https://t.me/share/url?${params.toString()}`;
}

export function whatsappShareUrl(url: string, text: string): string {
  const params = new URLSearchParams({ text: `${text} ${url}` });
  return `https://wa.me/?${params.toString()}`;
}

// Facebook игнорирует предзаполненный текст, поэтому передаём только url.
export function facebookShareUrl(url: string): string {
  const params = new URLSearchParams({ u: url });
  return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`;
}

// Кнопка «Google» открывает окно создания письма в Gmail.
export function googleShareUrl(url: string, text: string): string {
  const params = new URLSearchParams({ view: 'cm', fs: '1', body: `${text} ${url}` });
  return `https://mail.google.com/mail/?${params.toString()}`;
}
