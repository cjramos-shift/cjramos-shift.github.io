/**
 * VaporOS — contact form receiver (Google Apps Script, bound to the "Contato do portfólio" spreadsheet).
 * Receives the form as JSON (sent as text/plain), validates it again, stores one row and e-mails a notice.
 * Setup guide: docs/CONTATO-APPS-SCRIPT.md.
 *
 * The limits below repeat src/apps/contact/contactFormValidation.js: keep both in sync.
 */

const NOTIFICATION_EMAIL = 'cjramos96@protonmail.com';
const SHEET_NAME = 'Mensagens';
const HEADER_ROW = ['Data/hora', 'Nome', 'E-mail', 'Assunto', 'Mensagem', 'Idioma'];
const FIELD_LIMITS = {
  name: { min: 2, max: 80 },
  email: { min: 0, max: 120 },
  subject: { min: 0, max: 120 },
  message: { min: 10, max: 2000 },
};
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUPPORTED_LOCALES = ['pt-BR', 'en'];
const DEFAULT_LOCALE = 'pt-BR';

function doPost(event) {
  try {
    const submission = JSON.parse(event.postData.contents);
    // RN-C05: a filled honeypot means a bot. Answer "ok" and store nothing.
    if (submission.website) return jsonResponse({ ok: true });

    const contactMessage = normalizeSubmission(submission);
    if (!isValidMessage(contactMessage)) return jsonResponse({ ok: false, error: 'invalid' });

    saveMessage(contactMessage);
    sendNotice(contactMessage);
    return jsonResponse({ ok: true });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, error: 'server' });
  }
}

function normalizeSubmission(submission) {
  return {
    name: textOf(submission.name),
    email: textOf(submission.email),
    subject: textOf(submission.subject),
    message: textOf(submission.message),
    locale: SUPPORTED_LOCALES.includes(submission.locale) ? submission.locale : DEFAULT_LOCALE,
  };
}

function textOf(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidMessage(contactMessage) {
  const hasValidLengths = Object.keys(FIELD_LIMITS).every((fieldName) => {
    const length = contactMessage[fieldName].length;
    return length >= FIELD_LIMITS[fieldName].min && length <= FIELD_LIMITS[fieldName].max;
  });
  return hasValidLengths && EMAIL_PATTERN.test(contactMessage.email);
}

function saveMessage(contactMessage) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const row = [contactMessage.name, contactMessage.email, contactMessage.subject, contactMessage.message, contactMessage.locale];
    messagesSheet().appendRow([new Date(), ...row.map(asPlainText)]);
  } finally {
    lock.releaseLock();
  }
}

// Text starting with = + - @ (or a tab / carriage return) would run as a spreadsheet formula.
function asPlainText(value) {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

function messagesSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const existingSheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (existingSheet) return existingSheet;
  const newSheet = spreadsheet.insertSheet(SHEET_NAME);
  newSheet.appendRow(HEADER_ROW);
  newSheet.setFrozenRows(1);
  return newSheet;
}

function sendNotice(contactMessage) {
  const subjectLine = contactMessage.subject || 'Nova mensagem';
  MailApp.sendEmail({
    to: NOTIFICATION_EMAIL,
    replyTo: contactMessage.email,
    subject: singleLine(`[Portfólio] ${subjectLine} — ${contactMessage.name}`),
    body: [
      `Nome: ${contactMessage.name}`,
      `E-mail: ${contactMessage.email}`,
      `Idioma do site: ${contactMessage.locale}`,
      '',
      contactMessage.message,
      '',
      '— Enviado pelo formulário de contato do portfólio (responder este e-mail responde ao visitante).',
    ].join('\n'),
  });
}

function singleLine(text) {
  return text.replace(/[\r\n]+/g, ' ').slice(0, 200);
}

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run once from the editor (Run ▶ authorizeAndTest): asks for the permissions the script needs,
 * then writes a test row and sends a test notice. Delete the test row afterwards.
 */
function authorizeAndTest() {
  const testMessage = {
    name: 'Teste do script',
    email: NOTIFICATION_EMAIL,
    subject: 'Teste de configuração',
    message: 'Se esta linha e este e-mail chegaram, o script está funcionando.',
    locale: DEFAULT_LOCALE,
  };
  saveMessage(testMessage);
  sendNotice(testMessage);
}
