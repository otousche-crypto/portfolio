import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { getExperienceById } from '../../content/experiences';
import { site } from '../../content/site';
import Header from '../components/Header';
import ContactSection from '../components/ContactSection';
import ContentBlock from '../components/ContentBlock';
import { useLocalizedContent } from '../hooks/useLocalizedContent';

export default function ExperienceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const experience = id ? getExperienceById(id) : undefined;
  const { t } = useLocalizedContent();

  const [unlocked, setUnlocked] = useState(() => {
    if (!experience?.access_code) return true;
    try { return sessionStorage.getItem(`access_${id}`) === experience.access_code; }
    catch { return false; }
  });
  const [codeInput, setCodeInput] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (codeInput.trim().toUpperCase() === experience?.access_code?.toUpperCase()) {
      sessionStorage.setItem(`access_${id}`, experience.access_code!);
      setUnlocked(true);
    } else {
      setError(true);
      setCodeInput('');
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!experience) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex flex-col items-center justify-center gap-8 min-h-[80vh] px-6 text-center">
          <p className="font-code text-xs tracking-wider text-accent">404</p>
          <h1 className="text-2xl md:text-4xl font-bold uppercase tracking-tight text-ink">
            {t(site.uiTexts.experienceNonTrouvee)}
          </h1>
          <Link
            to="/#parcours"
            className="group flex items-center gap-2 px-4 py-2 border border-gray-200 text-ink hover:border-ink hover:bg-accent-light/20 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-bold uppercase tracking-wider">{t(site.uiTexts.backButton)}</span>
          </Link>
        </div>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-[80vh] px-6">
          <div className="w-full max-w-sm">
            <div className="border border-gray-200 p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-6">
                {t({ fr: 'Accès restreint', en: 'Restricted access' })}
              </p>
              <h1 className="text-2xl font-bold uppercase tracking-tight text-ink mb-4">
                {t(experience.project_title ?? experience.titre)}
              </h1>
              <p className="text-sm text-gray-800 leading-relaxed mb-6">
                {t(experience.description)}
              </p>
              <p className="text-xs text-gray-400 leading-relaxed mb-8">
                {t({
                  fr: 'Projet en beta fermée — entrez votre code pour accéder au case study.',
                  en: 'Project in closed beta — enter your code to access the case study.',
                })}
              </p>
              <form onSubmit={handleSubmit} className="flex gap-0">
                <input
                  type="text"
                  value={codeInput}
                  onChange={e => { setCodeInput(e.target.value); setError(false); }}
                  placeholder={t({ fr: 'CODE', en: 'CODE' })}
                  autoFocus
                  className="flex-1 border border-gray-300 border-r-0 px-4 py-3 text-sm font-mono uppercase tracking-widest outline-none focus:border-ink transition-colors bg-white text-ink placeholder:text-gray-300"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-accent text-ink text-base font-bold hover:bg-accent-light transition-colors"
                >
                  →
                </button>
              </form>
              {error && (
                <p className="text-xs uppercase tracking-wider text-red-500 mt-3">
                  {t({ fr: 'Code incorrect', en: 'Invalid code' })}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Sur mobile, le bouton retour se réduit à l'icône pour ne pas masquer le texte */}
      <Link
        to="/#parcours"
        aria-label={t(site.uiTexts.backButton)}
        className="fixed left-4 md:left-8 top-20 md:top-28 flex items-center gap-2 p-2.5 md:px-4 md:py-2 bg-white border border-gray-200 text-ink hover:border-ink hover:bg-[#E9F6FF] transition-colors duration-300 group z-40"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="hidden md:inline text-xs font-bold uppercase tracking-wider">{t(site.uiTexts.backButton)}</span>
      </Link>

      {experience.hero_image_url ? (
        <>
          <div className="w-full h-[400px] md:h-[600px] relative mt-[76px] md:mt-[105px] border-b border-gray-200">
            <img
              src={experience.hero_image_url}
              alt={experience.project_title ? t(experience.project_title) : t(experience.titre)}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative -mt-24 mb-16 px-4 md:px-8 z-20">
            <div className="max-w-4xl mx-auto">
              <motion.div
                className="bg-white border border-gray-200 p-6 md:p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {experience.project_title && (
                  <h1 className="text-2xl md:text-4xl font-bold uppercase tracking-tight text-ink mb-6">
                    {t(experience.project_title)}
                  </h1>
                )}
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
                  {[
                    { label: site.uiTexts.roleLabel, value: experience.titre && t(experience.titre) },
                    { label: site.uiTexts.produitLabel, value: experience.entreprise },
                    { label: site.uiTexts.dureeLabel, value: experience.role_duration && t(experience.role_duration) },
                  ]
                    .filter((item) => item.value)
                    .map((item) => (
                      <div key={t(item.label)} className="bg-white p-4">
                        <dt className="font-code text-[11px] uppercase tracking-wider text-gray-500 mb-1">
                          {t(item.label)}
                        </dt>
                        <dd className="text-sm md:text-base text-ink">{item.value}</dd>
                      </div>
                    ))}
                </dl>
              </motion.div>
            </div>
          </div>
        </>
      ) : (
        <div className="pt-32"></div>
      )}

      {experience.contentBlocks.length > 0 && (
        <div className="max-w-4xl mx-auto px-6 md:px-8 py-8 md:py-16">
          <div className="space-y-16">
            {experience.contentBlocks.map((block, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
              >
                <ContentBlock block={block} />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <ContactSection />
    </div>
  );
}
