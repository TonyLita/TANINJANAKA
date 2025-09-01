/**
 * Composant de sélection de langue
 */
import { Globe } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../hooks/useLanguage';

export default function LanguageSelector() {
  const { currentLanguage, changeLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4 text-gray-600" />
      <Button
        variant="ghost"
        size="sm"
        onClick={() => changeLanguage(currentLanguage === 'fr' ? 'en' : 'fr')}
        className="text-sm font-medium"
      >
        {currentLanguage === 'fr' ? 'EN' : 'FR'}
      </Button>
    </div>
  );
}
