import personalDetails from '../../content/personalDetails.js';
import { useOpenApp } from '../../desktop/hooks/useOpenApp.js';
import { useLocale } from '../../i18n/useLocale.js';
import PixelButton from '../../ui/PixelButton.jsx';
import RichText from '../../ui/RichText.jsx';
import TagList from '../../ui/TagList.jsx';
import layout from '../shared/appLayout.module.css';
import AboutDetails from './AboutDetails.jsx';
import styles from './AboutApp.module.css';

// Hierarchy: who (name, role) → what (summary, industries) → next step (CTAs) → details on demand.
export default function AboutApp() {
  const { uiText, content } = useLocale();
  const openApp = useOpenApp();
  const { profile } = content;
  const actionTexts = uiText.about.actions;

  return (
    <div className={layout.content}>
      <header className={styles.identity}>
        <img className={styles.avatar} src={personalDetails.avatarPath} alt={uiText.about.avatarAlt} width="96" height="96" />
        <div>
          <h3 className={styles.name}>{personalDetails.fullName}</h3>
          <p className={styles.role}>{profile.role}</p>
          <p className={layout.meta}>{profile.location}</p>
        </div>
      </header>

      <p>
        <RichText segments={profile.summary} />
      </p>

      <TagList
        label={uiText.about.workAreasLabel}
        tags={profile.workAreas.map((workArea) => ({ key: workArea, label: workArea }))}
      />

      <div className={layout.actions}>
        <PixelButton variant="primary" iconName="folder" onClick={() => openApp('projects')}>
          {actionTexts.projects}
        </PixelButton>
        <PixelButton iconName="document" href={personalDetails.resumeFile.path} download={personalDetails.resumeFile.fileName}>
          {actionTexts.resume}
        </PixelButton>
        <PixelButton iconName="envelope" onClick={() => openApp('contact')}>
          {actionTexts.contact}
        </PixelButton>
      </div>

      <AboutDetails />
    </div>
  );
}
