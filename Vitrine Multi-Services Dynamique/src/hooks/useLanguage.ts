/**
 * Hook personnalisé pour la gestion du multi-langue avec i18next
 */
import { useTranslation } from 'react-i18next';

export const useLanguage = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang: 'fr' | 'en') => {
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  return {
    currentLanguage: i18n.language as 'fr' | 'en',
    changeLanguage,
    t
  };
};
