/** A mailto: link with the subject and body filled in (spaces as %20, which every mail app reads). */
export function mailtoHref(to, { name = '', subject = '', message = '' } = {}) {
  const body = name ? `${message}\n\n${name}` : message;
  const q = new URLSearchParams();
  q.set('subject', subject || 'Hello from the Neural Nexus Studios site');
  if (body.trim()) q.set('body', body);
  return `mailto:${to}?${q.toString().replace(/\+/g, '%20')}`;
}
