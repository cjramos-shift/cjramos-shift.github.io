import { useLocale } from '../../i18n/useLocale.js';
import layout from '../shared/appLayout.module.css';
import { isContactFormConfigured } from './contactEndpoint.js';
import ContactChannels from './ContactChannels.jsx';
import ContactForm from './ContactForm.jsx';

// RF13 + RF14: direct channels first (always work), then the form. Without a configured endpoint the
// form is not offered at all, instead of failing on every submission.
export default function ContactApp() {
  const { uiText } = useLocale();
  const texts = uiText.contact;

  return (
    <div className={layout.content}>
      <p className={layout.intro}>{texts.intro}</p>
      <section className={layout.section} aria-labelledby="contact-channels">
        <h3 id="contact-channels" className={layout.sectionHeading}>
          {texts.directChannelsHeading}
        </h3>
        <ContactChannels />
      </section>
      <section className={layout.section} aria-labelledby="contact-form">
        <h3 id="contact-form" className={layout.sectionHeading}>
          {texts.formHeading}
        </h3>
        {isContactFormConfigured() ? <ContactForm /> : <p>{texts.formUnavailable}</p>}
      </section>
    </div>
  );
}
