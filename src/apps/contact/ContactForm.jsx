import { useRef } from 'react';
import personalDetails from '../../content/personalDetails.js';
import { useLocale } from '../../i18n/useLocale.js';
import PixelButton from '../../ui/PixelButton.jsx';
import TextField from '../../ui/TextField.jsx';
import layout from '../shared/appLayout.module.css';
import { CONTACT_FIELD_LIMITS, measuredLength } from './contactFormValidation.js';
import { emailAppLink } from './emailAppLink.js';
import { sendContactMessage } from './sendContactMessage.js';
import { contactFormStatus, useContactForm } from './useContactForm.js';
import styles from './ContactApp.module.css';

const FIELD_ID_PREFIX = 'contact-field-';

// No maxLength: pasting a long text must show the "too long" error, not be cut silently.
export default function ContactForm() {
  const { locale, uiText } = useLocale();
  const texts = uiText.contact;
  const formRef = useRef(null);
  const form = useContactForm({ locale, send: sendContactMessage });

  async function handleSubmit(event) {
    event.preventDefault();
    const firstInvalidField = await form.submit();
    if (firstInvalidField) formRef.current.querySelector(`#${FIELD_ID_PREFIX}${firstInvalidField}`).focus();
  }

  function fieldProps(fieldName) {
    const errorCode = form.visibleError(fieldName);
    const limits = CONTACT_FIELD_LIMITS[fieldName];
    return {
      id: `${FIELD_ID_PREFIX}${fieldName}`,
      name: fieldName,
      label: texts.fields[fieldName],
      value: form.fields[fieldName],
      error: errorCode && texts.errors[errorCode](limits),
      onChange: (event) => form.updateField(fieldName, event.target.value),
      onBlur: () => form.markTouched(fieldName),
    };
  }

  const messageLimits = CONTACT_FIELD_LIMITS.message;

  return (
    <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
      <p className={layout.meta}>{texts.requiredNote}</p>
      <TextField {...fieldProps('name')} autoComplete="name" aria-required="true" />
      <TextField {...fieldProps('email')} type="email" autoComplete="email" aria-required="true" />
      <TextField {...fieldProps('subject')} />
      <TextField
        {...fieldProps('message')}
        isMultiline
        rows={6}
        aria-required="true"
        hint={texts.characterCount(measuredLength(form.fields.message), messageLimits.max)}
      />
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">{texts.honeypotLabel}</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.fields.website}
          onChange={(event) => form.updateField('website', event.target.value)}
        />
      </div>

      <p className={styles.privacy}>{texts.privacyNotice}</p>

      <div className={layout.actions}>
        <PixelButton type="submit" variant="primary" iconName="envelope" disabled={form.isSubmitBlocked}>
          {texts.submit}
        </PixelButton>
      </div>

      <FormStatus
        status={form.status}
        texts={texts}
        fallbackLink={emailAppLink({ to: personalDetails.email, fields: form.fields, fallbackSubject: texts.fallbackSubject })}
      />
    </form>
  );
}

// One live region for sending / sent / failed; the character counter stays out of it.
function FormStatus({ status, texts, fallbackLink }) {
  const message = {
    [contactFormStatus.idle]: '',
    [contactFormStatus.sending]: texts.sending,
    [contactFormStatus.sent]: `${texts.sent} ${texts.cooldown}`,
    [contactFormStatus.failed]: texts.failed,
  }[status];

  return (
    <div className={styles.statusArea}>
      <p role="status" className={styles[`status-${status}`]}>
        {message}
      </p>
      {status === contactFormStatus.failed && <a href={fallbackLink}>{texts.openInEmailApp}</a>}
    </div>
  );
}
