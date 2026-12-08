// RN-C07: fallback that opens the visitor's own e-mail app with the message already written.
export function emailAppLink({ to, fields, fallbackSubject }) {
  const subject = fields.subject.trim() || fallbackSubject;
  const body = `${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
