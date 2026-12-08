import personalDetails from '../../content/personalDetails.js';
import { useLocale } from '../../i18n/useLocale.js';
import DetailList from '../../ui/DetailList.jsx';
import PixelButton from '../../ui/PixelButton.jsx';
import PixelIcon from '../../ui/PixelIcon.jsx';
import { formatMonthYear } from '../shared/formatPeriod.js';
import layout from '../shared/appLayout.module.css';
import styles from './ResumeApp.module.css';

// ID-04: one PDF in Portuguese; the English UI says so before the download.
export default function ResumeApp() {
  const { uiText } = useLocale();
  const texts = uiText.resume;
  const { resumeFile } = personalDetails;
  const fileDetails = [{ key: 'language', label: texts.fileLanguageLabel, value: texts.fileLanguage }];

  return (
    <div className={layout.content}>
      <div className={styles.file}>
        <span className={styles.fileIcon}>
          <PixelIcon name="document" size={64} />
        </span>
        <div className={layout.section}>
          <h3 className={styles.fileName}>{resumeFile.fileName}</h3>
          <p>{texts.description}</p>
          <p className={layout.meta}>
            {texts.fileDetails(resumeFile.sizeInKilobytes, formatMonthYear(resumeFile.updatedAt))}
          </p>
        </div>
      </div>
      <DetailList details={fileDetails} />
      <div className={layout.actions}>
        <PixelButton variant="primary" iconName="document" href={resumeFile.path} download={resumeFile.fileName}>
          {texts.download}
        </PixelButton>
        <PixelButton href={resumeFile.path} target="_blank" rel="noopener noreferrer">
          {texts.open}
        </PixelButton>
      </div>
    </div>
  );
}
