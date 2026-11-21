import { useLanguage, type Language } from '../contexts/LanguageContext';

interface LanguageSwitchProps {
  // `onAccent` : posé sur un fond bleu accent (drawer mobile), tout en noir.
  variant?: 'default' | 'onAccent';
}

const LANGUAGES: Language[] = ['fr', 'en'];

export default function LanguageSwitch({ variant = 'default' }: LanguageSwitchProps) {
  const { language, setLanguage } = useLanguage();
  const onAccent = variant === 'onAccent';

  const itemClass = (active: boolean) => {
    if (onAccent) {
      return active
        ? 'text-ink font-bold border-b-2 border-ink'
        : 'text-ink/60 border-b-2 border-transparent hover:text-ink';
    }
    return active
      ? 'text-ink font-bold border-b-2 border-accent'
      : 'text-gray-500 border-b-2 border-transparent hover:text-ink';
  };

  return (
    <div
      className={`flex items-center gap-1 uppercase tracking-wider font-medium flex-shrink-0 ${
        onAccent ? 'text-sm' : 'text-xs'
      }`}
    >
      {LANGUAGES.map((lang, index) => (
        <span key={lang} className="flex items-center gap-1">
          {index > 0 && (
            <span className={onAccent ? 'text-ink/30' : 'text-gray-300'} aria-hidden="true">/</span>
          )}
          <button
            onClick={() => setLanguage(lang)}
            aria-pressed={language === lang}
            className={`px-1 py-1 uppercase transition-colors ${itemClass(language === lang)}`}
          >
            {lang}
          </button>
        </span>
      ))}
    </div>
  );
}
