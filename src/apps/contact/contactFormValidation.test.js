import { describe, expect, it } from 'vitest';
import { validateContactForm } from './contactFormValidation.js';

const validFields = {
  name: 'Ana Souza',
  email: 'ana@empresa.com',
  subject: '',
  message: 'Olá! Gostaria de conversar sobre uma vaga.',
};

describe('validateContactForm (RN-C01..C04)', () => {
  it('accepts a valid message with no subject', () => {
    expect(validateContactForm(validFields)).toEqual({});
  });

  it('requires name, e-mail and message', () => {
    expect(validateContactForm({ name: '  ', email: '', subject: '', message: '' })).toEqual({
      name: 'required',
      email: 'required',
      message: 'required',
    });
  });

  it('checks lengths after trimming', () => {
    const errors = validateContactForm({
      ...validFields,
      name: ' A ',
      subject: 'x'.repeat(121),
      message: '   curta   ',
    });
    expect(errors).toEqual({ name: 'tooShort', subject: 'tooLong', message: 'tooShort' });
    expect(validateContactForm({ ...validFields, message: 'x'.repeat(2001) })).toEqual({ message: 'tooLong' });
    expect(validateContactForm({ ...validFields, message: ` ${'x'.repeat(2000)} ` })).toEqual({});
  });

  it('rejects malformed e-mails', () => {
    for (const email of ['ana', 'ana@', 'ana@empresa', 'ana souza@empresa.com']) {
      expect(validateContactForm({ ...validFields, email })).toEqual({ email: 'invalidEmail' });
    }
  });
});
