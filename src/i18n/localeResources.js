import profileEn from '../content/en/profile.js';
import profilePtBr from '../content/pt-BR/profile.js';
import uiTextEn from './uiText.en.js';
import uiTextPtBr from './uiText.pt-BR.js';

// Every locale must expose the same shape (RC08, checked by localeParity.test.js).
export const localeResources = {
  'pt-BR': { uiText: uiTextPtBr, content: { profile: profilePtBr } },
  en: { uiText: uiTextEn, content: { profile: profileEn } },
};
