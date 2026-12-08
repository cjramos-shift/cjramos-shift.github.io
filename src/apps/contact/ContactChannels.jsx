import { useState } from 'react';
import personalDetails from '../../content/personalDetails.js';
import { useLocale } from '../../i18n/useLocale.js';
import DetailList from '../../ui/DetailList.jsx';
import ExternalLink from '../../ui/ExternalLink.jsx';
import PixelButton from '../../ui/PixelButton.jsx';
import { displayUrl } from '../shared/displayUrl.js';
import styles from './ContactApp.module.css';

const copyResults = { none: 'none', copied: 'copied', failed: 'failed' };

export default function ContactChannels() {
  const { uiText } = useLocale();
  const texts = uiText.contact;
  const aboutTexts = uiText.about;
  const newTabHint = uiText.common.opensInNewTab;
  const [copyResult, setCopyResult] = useState(copyResults.none);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personalDetails.email);
      setCopyResult(copyResults.copied);
    } catch {
      setCopyResult(copyResults.failed);
    }
  }

  const copyFeedback = { none: '', copied: texts.emailCopied, failed: texts.copyFailed }[copyResult];
  const channels = [
    {
      key: 'email',
      label: aboutTexts.emailLabel,
      value: (
        <span className={styles.emailChannel}>
          <a href={`mailto:${personalDetails.email}`}>{personalDetails.email}</a>
          <PixelButton onClick={copyEmail}>{texts.copyEmail}</PixelButton>
          <span role="status" className={styles.copyFeedback}>
            {copyFeedback}
          </span>
        </span>
      ),
    },
    {
      key: 'linkedin',
      label: aboutTexts.linkedinLabel,
      value: (
        <ExternalLink href={personalDetails.linkedinUrl} newTabHint={newTabHint}>
          {displayUrl(personalDetails.linkedinUrl)}
        </ExternalLink>
      ),
    },
    {
      key: 'github',
      label: aboutTexts.githubLabel,
      value: (
        <ExternalLink href={personalDetails.githubUrl} newTabHint={newTabHint}>
          {displayUrl(personalDetails.githubUrl)}
        </ExternalLink>
      ),
    },
  ];

  return <DetailList details={channels} />;
}
