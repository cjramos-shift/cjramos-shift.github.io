import { useLocale } from '../../i18n/useLocale.js';
import Breadcrumb from '../../ui/Breadcrumb.jsx';
import ExternalLink from '../../ui/ExternalLink.jsx';
import PixelButton from '../../ui/PixelButton.jsx';
import RichText from '../../ui/RichText.jsx';
import TagList from '../../ui/TagList.jsx';
import layout from '../shared/appLayout.module.css';
import ProjectMeta from './ProjectMeta.jsx';
import styles from './ProjectsApp.module.css';

export default function ProjectDetail({ project, onBack }) {
  const { uiText } = useLocale();
  const texts = uiText.projects;

  return (
    <article className={layout.content} aria-labelledby={`project-${project.id}`}>
      <div className={styles.detailNavigation}>
        <PixelButton iconName="arrowLeft" onClick={onBack}>
          {texts.back}
        </PixelButton>
        <Breadcrumb
          label={texts.breadcrumbLabel}
          items={[uiText.appTitles.projects, texts.folders[project.kind], project.name]}
        />
      </div>

      <header className={layout.section}>
        <h3 id={`project-${project.id}`} className={styles.detailHeading} tabIndex={-1} data-detail-heading>
          {project.name}
        </h3>
        <ProjectMeta project={project} />
        <p className={styles.tagline}>{project.tagline}</p>
      </header>

      <section className={layout.section}>
        <h4 className={layout.sectionHeading}>{texts.highlightsHeading}</h4>
        <ul className={layout.bulletList}>
          {project.highlights.map((highlight, index) => (
            <li key={index}>
              <RichText segments={highlight} />
            </li>
          ))}
        </ul>
      </section>

      <section className={layout.section}>
        <h4 className={layout.sectionHeading}>{texts.stackHeading}</h4>
        <TagList tags={project.stack.map((technology) => ({ key: technology, label: technology }))} />
      </section>

      {project.isAiAssisted && <p className={styles.note}>{texts.aiAssistance}</p>}

      <section className={layout.section}>
        <h4 className={layout.sectionHeading}>{texts.linksHeading}</h4>
        <ProjectLinks links={project.links} />
      </section>
    </article>
  );
}

function ProjectLinks({ links }) {
  const { uiText } = useLocale();
  const texts = uiText.projects;
  const newTabHint = uiText.common.opensInNewTab;
  const availableLinks = [
    links.repository && { href: links.repository, label: texts.repositoryLink },
    links.demo && { href: links.demo, label: texts.demoLink },
  ].filter(Boolean);

  if (availableLinks.length === 0) return <p className={layout.meta}>{texts.proprietaryCode}</p>;
  return (
    <ul className={styles.links}>
      {availableLinks.map((link) => (
        <li key={link.href}>
          <ExternalLink href={link.href} newTabHint={newTabHint}>
            {link.label}
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
