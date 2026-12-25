export function stripWhatsAppMarkdown(text: string): string {
  return text.replace(/\*/g, '');
}

export function getGmailComposeUrl(to: string, subject: string, body: string): string {
  const cleanBody = stripWhatsAppMarkdown(body);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    to
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(cleanBody)}`;
}

export function getMailtoUrl(to: string, subject: string, body: string): string {
  const cleanBody = stripWhatsAppMarkdown(body);
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(cleanBody)}`;
}
