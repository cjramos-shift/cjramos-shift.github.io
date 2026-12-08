// RN-C01..C04. Lengths are measured after trim, the same way the counter and the Apps Script measure them.
// The Apps Script (docs/apps-script/Codigo.gs) repeats these limits: keep both in sync.
export const CONTACT_FIELD_LIMITS = {
  name: { min: 2, max: 80 },
  email: { min: 0, max: 120 },
  subject: { min: 0, max: 120 },
  message: { min: 10, max: 2000 },
};

export const CONTACT_FIELD_NAMES = ['name', 'email', 'subject', 'message'];

export const contactErrorCodes = {
  required: 'required',
  tooShort: 'tooShort',
  tooLong: 'tooLong',
  invalidEmail: 'invalidEmail',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OPTIONAL_FIELDS = ['subject'];

// Returns { fieldName: errorCode } for each invalid field; an empty object means the form is valid.
export function validateContactForm(fields) {
  const errors = {};
  for (const fieldName of CONTACT_FIELD_NAMES) {
    const errorCode = validateField(fieldName, fields[fieldName] ?? '');
    if (errorCode) errors[fieldName] = errorCode;
  }
  return errors;
}

export function measuredLength(value) {
  return value.trim().length;
}

function validateField(fieldName, value) {
  const length = measuredLength(value);
  const limits = CONTACT_FIELD_LIMITS[fieldName];
  if (length === 0) return OPTIONAL_FIELDS.includes(fieldName) ? null : contactErrorCodes.required;
  if (length < limits.min) return contactErrorCodes.tooShort;
  if (length > limits.max) return contactErrorCodes.tooLong;
  if (fieldName === 'email' && !EMAIL_PATTERN.test(value.trim())) return contactErrorCodes.invalidEmail;
  return null;
}
