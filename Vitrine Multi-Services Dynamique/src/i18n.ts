import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { translations } from './data/translations';

// Transformer le format existant vers le format i18next
const resources = {
  fr: {
    translation: Object.fromEntries(
      Object.entries(translations).map(([key, value]) => [key, value.fr])
    )
  },
  en: {
    translation: Object.fromEntries(
      Object.entries(translations).map(([key, value]) => [key, value.en])
    )
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'fr',
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;
