import { useEffect, useState } from 'react';
import { CONTACT_FIELD_NAMES, validateContactForm } from './contactFormValidation.js';

export const SEND_COOLDOWN_MS = 60000;

const EMPTY_FIELDS = { name: '', email: '', subject: '', message: '', website: '' };

export const contactFormStatus = { idle: 'idle', sending: 'sending', sent: 'sent', failed: 'failed' };

// Form state, validation and submission (RN-C01..C07). Errors are codes, so they re-render in the current language.
export function useContactForm({ locale, send }) {
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const [touchedFields, setTouchedFields] = useState({});
  const [hasTriedToSubmit, setHasTriedToSubmit] = useState(false);
  const [status, setStatus] = useState(contactFormStatus.idle);
  const [isCoolingDown, setIsCoolingDown] = useState(false);
  const errors = validateContactForm(fields);

  useEffect(() => {
    if (!isCoolingDown) return undefined;
    const timer = setTimeout(() => setIsCoolingDown(false), SEND_COOLDOWN_MS);
    return () => clearTimeout(timer);
  }, [isCoolingDown]);

  function updateField(fieldName, value) {
    setFields((current) => ({ ...current, [fieldName]: value }));
  }

  function markTouched(fieldName) {
    setTouchedFields((current) => ({ ...current, [fieldName]: true }));
  }

  function visibleError(fieldName) {
    return touchedFields[fieldName] || hasTriedToSubmit ? errors[fieldName] : undefined;
  }

  function succeed() {
    setFields(EMPTY_FIELDS);
    setTouchedFields({});
    setHasTriedToSubmit(false);
    setStatus(contactFormStatus.sent);
    setIsCoolingDown(true);
  }

  // Returns the first invalid field name (for focus), or null when the form was accepted.
  async function submit() {
    const firstInvalidField = CONTACT_FIELD_NAMES.find((fieldName) => errors[fieldName]);
    if (firstInvalidField) {
      setHasTriedToSubmit(true);
      return firstInvalidField;
    }
    // RN-C05: a filled honeypot means a bot; pretend it worked and send nothing.
    if (fields.website) {
      succeed();
      return null;
    }
    setStatus(contactFormStatus.sending);
    const result = await send({ ...trimmedFields(fields), locale });
    if (result.ok) succeed();
    else setStatus(contactFormStatus.failed); // RN-C07: the fields are kept
    return null;
  }

  return {
    fields,
    status,
    isSubmitBlocked: status === contactFormStatus.sending || isCoolingDown,
    updateField,
    markTouched,
    visibleError,
    submit,
  };
}

function trimmedFields(fields) {
  return Object.fromEntries(Object.entries(fields).map(([name, value]) => [name, value.trim()]));
}
