import AboutApp from '../apps/about/AboutApp.jsx';
import ContactApp from '../apps/contact/ContactApp.jsx';
import ExperienceApp from '../apps/experience/ExperienceApp.jsx';
import ProjectsApp from '../apps/projects/ProjectsApp.jsx';
import ResumeApp from '../apps/resume/ResumeApp.jsx';
import SkillsApp from '../apps/skills/SkillsApp.jsx';

// AD12: the single list that feeds icons, Start menu, taskbar, portable grid and section links.
// Order = visual hierarchy (most important first). Titles come from i18n (uiText.appTitles).
export const desktopApps = [
  { id: 'about', iconName: 'idCard', preferredWidth: 620, Content: AboutApp },
  { id: 'experience', iconName: 'briefcase', preferredWidth: 680, Content: ExperienceApp },
  { id: 'skills', iconName: 'chip', preferredWidth: 620, Content: SkillsApp },
  { id: 'projects', iconName: 'folder', preferredWidth: 720, Content: ProjectsApp },
  { id: 'resume', iconName: 'document', preferredWidth: 520, Content: ResumeApp },
  { id: 'contact', iconName: 'envelope', preferredWidth: 600, Content: ContactApp },
];

export const DEFAULT_APP_ID = 'about';

export const desktopAppIds = desktopApps.map((app) => app.id);

export function findDesktopApp(appId) {
  return desktopApps.find((app) => app.id === appId);
}
