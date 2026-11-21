import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { site } from '../../content/site';
import { useLocalizedContent } from '../hooks/useLocalizedContent';
import { useActiveSection } from '../hooks/useActiveSection';
import LanguageSwitch from './LanguageSwitch';

const getCompactThreshold = () => window.innerHeight - 80;

const SECTION_IDS = ['home', ...site.navigation.map((item) => item.sectionId)];

export default function Header() {
  const { t } = useLocalizedContent();
  const [isCompact, setIsCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => {
      setIsCompact(window.scrollY > getCompactThreshold());
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavigation = (sectionId: string) => {
    setMenuOpen(false);
    if (isHome) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.location.href = `/#${sectionId}`;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div
        className={`relative z-50 max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between gap-3 transition-all duration-300 ${
          isCompact ? 'py-2 md:py-3' : 'py-5 md:py-8'
        }`}
      >
        <button
          onClick={() => {
            setMenuOpen(false);
            if (isHome) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              window.location.href = '/';
            }
          }}
          className={`flex flex-col items-end font-bold uppercase tracking-tight text-ink hover:text-accent transition-all duration-300 leading-tight border-r-2 border-ink pr-2 md:pr-3 flex-shrink-0 ${
            isCompact ? 'text-[10px] md:text-xs' : 'text-sm md:text-base'
          }`}
        >
          <span>{site.prenom}</span>
          <span>{site.nom}</span>
        </button>

        {/* Navigation (md+) */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {site.navigation.map((item, index) => {
              const isActive = isHome && activeId === item.sectionId;

              return (
                <button
                  key={item.sectionId}
                  onClick={() => handleNavigation(item.sectionId)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group flex items-baseline gap-2 py-1 text-xs uppercase tracking-wider border-b-2 transition-colors ${
                    isActive
                      ? 'text-ink font-bold border-accent'
                      : 'text-gray-500 font-medium border-transparent hover:text-ink hover:border-gray-200'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`font-code text-[10px] tabular-nums transition-colors ${
                      isActive ? 'text-accent' : 'text-gray-300 group-hover:text-gray-400'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {t(item.label)}
                </button>
              );
            })}
          </nav>
          <div className="border-l border-gray-200 pl-6">
            <LanguageSwitch />
          </div>
        </div>

        <button
          className="md:hidden flex items-center justify-center text-ink p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={t(menuOpen ? site.uiTexts.closeMenuLabel : site.uiTexts.openMenuLabel)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Drawer (mobile) — texte noir sur l'accent, jamais de blanc */}
      <div
        className={`md:hidden fixed top-0 right-0 w-4/5 max-w-xs z-40 flex flex-col pt-24 px-8 pb-10 bg-accent border-l border-ink transition-transform duration-300 ease-in-out ${
          menuOpen ? 'translate-x-0' : 'translate-x-full invisible'
        }`}
        style={{ height: '100dvh' }}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col flex-1">
          {site.navigation.map((item, index) => (
            <button
              key={item.sectionId}
              onClick={() => handleNavigation(item.sectionId)}
              className="flex items-baseline gap-4 text-left text-2xl font-bold uppercase tracking-tight text-ink py-4 border-b border-ink/20 active:bg-accent-light transition-colors"
            >
              <span aria-hidden="true" className="font-code text-[11px] font-medium tabular-nums text-ink/60">
                {String(index + 1).padStart(2, '0')}
              </span>
              {t(item.label)}
            </button>
          ))}
        </nav>

        <LanguageSwitch variant="onAccent" />
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-ink/30"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}
