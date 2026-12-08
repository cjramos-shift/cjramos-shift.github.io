import { useLocale } from '../../i18n/useLocale.js';
import TagList from '../../ui/TagList.jsx';
import layout from '../shared/appLayout.module.css';

export default function SkillsApp() {
  const { uiText, content } = useLocale();
  const { yearsOfExperience } = uiText.skills;

  return (
    <div className={layout.content}>
      <p className={layout.intro}>{uiText.skills.intro}</p>
      {content.skillGroups.map((group) => (
        <section key={group.id} className={layout.section} aria-labelledby={`skills-${group.id}`}>
          <h3 id={`skills-${group.id}`} className={layout.sectionHeading}>
            {group.title}
          </h3>
          <TagList
            tags={group.items.map((item) => ({
              key: item.name,
              label: item.name,
              detail: item.years && yearsOfExperience(item.years),
            }))}
          />
        </section>
      ))}
    </div>
  );
}
