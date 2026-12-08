import careerTimeline from '../content/careerTimeline.js';
import experienceEn from '../content/en/experience.js';
import profileEn from '../content/en/profile.js';
import projectsEn from '../content/en/projects.js';
import skillsEn from '../content/en/skills.js';
import projectCatalog from '../content/projectCatalog.js';
import experiencePtBr from '../content/pt-BR/experience.js';
import profilePtBr from '../content/pt-BR/profile.js';
import projectsPtBr from '../content/pt-BR/projects.js';
import skillsPtBr from '../content/pt-BR/skills.js';
import { mergeTextsById } from './mergeTextsById.js';
import uiTextEn from './uiText.en.js';
import uiTextPtBr from './uiText.pt-BR.js';

function buildContent({ profile, experienceTexts, skillGroups, projectTexts }) {
  return {
    profile,
    experience: mergeTextsById(careerTimeline, experienceTexts),
    skillGroups,
    projects: mergeTextsById(projectCatalog, projectTexts),
  };
}

// Every locale must expose the same shape (RC08, checked by localeParity.test.js).
export const localeResources = {
  'pt-BR': {
    uiText: uiTextPtBr,
    content: buildContent({
      profile: profilePtBr,
      experienceTexts: experiencePtBr,
      skillGroups: skillsPtBr,
      projectTexts: projectsPtBr,
    }),
  },
  en: {
    uiText: uiTextEn,
    content: buildContent({
      profile: profileEn,
      experienceTexts: experienceEn,
      skillGroups: skillsEn,
      projectTexts: projectsEn,
    }),
  },
};
