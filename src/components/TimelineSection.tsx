import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { experiences, titreSection } from '../../content/experiences';
import { site } from '../../content/site';
import { useCenterHighlight } from '../hooks/useCenterHighlight';
import { useLocalizedContent } from '../hooks/useLocalizedContent';

interface TimelineSectionProps {
  excludeExperienceId?: string;
  customTitle?: string;
}

function ExperienceTitle({ children }: { children: React.ReactNode }) {
  const ref = useCenterHighlight<HTMLHeadingElement>();
  return (
    <h3 ref={ref} className="center-highlight text-lg md:text-xl font-bold uppercase tracking-tight text-ink mb-1">
      {children}
    </h3>
  );
}

// Logo dans un carré bordé ; si l'image est absente ou cassée, on retombe sur
// l'initiale de l'entreprise plutôt que sur une icône d'image manquante.
function ExperienceLogo({ src, entreprise }: { src?: string; entreprise: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 flex items-center justify-center bg-white border border-gray-200 group-hover:border-ink transition-colors">
      {src && !failed ? (
        <img
          src={src}
          alt={`${entreprise} logo`}
          className="max-w-full max-h-full object-contain p-2"
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden="true" className="text-ink text-xl font-bold">
          {entreprise.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
}

export default function TimelineSection({ excludeExperienceId, customTitle }: TimelineSectionProps) {
  const titleRef = useCenterHighlight<HTMLHeadingElement>();
  const { t } = useLocalizedContent();

  const visibleExperiences = excludeExperienceId
    ? experiences.filter((exp) => exp.id !== excludeExperienceId)
    : experiences;

  return (
    <section id="parcours" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          ref={titleRef}
          className="center-highlight text-3xl md:text-5xl font-bold uppercase tracking-tight text-ink mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          {customTitle || t(titreSection)}
        </motion.h2>

        <div className="relative border-t border-gray-200">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-0 bottom-0 left-9 w-px bg-gray-200"
          />
          {visibleExperiences.map((experience, index) => {
            const isClickable = experience.is_clickable !== false;

            const row = (
              <div className="flex items-center gap-4 md:gap-6">
                <div className="hidden md:flex w-6 flex-shrink-0 items-center justify-center relative z-10">
                  <span
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 bg-white border-2 border-gray-300 transition-colors ${
                      isClickable ? 'group-hover:border-ink group-hover:bg-accent' : ''
                    }`}
                  />
                </div>
                <ExperienceLogo src={experience.logourl} entreprise={experience.entreprise} />
                <div className="flex-1 min-w-0">
                  <p className="font-code text-xs tabular-nums tracking-wider text-gray-500 mb-2">
                    {experience.annee}
                  </p>
                  <ExperienceTitle>{t(experience.titre)}</ExperienceTitle>
                  <p className="text-sm md:text-base text-gray-600">{experience.entreprise}</p>
                </div>
                {isClickable ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="w-5 h-5 text-gray-400 group-hover:text-ink group-hover:translate-x-1 transition-all flex-shrink-0"
                  />
                ) : (
                  <span className="font-code text-[11px] uppercase tracking-wider text-gray-500 border border-gray-200 px-2 py-1 flex-shrink-0">
                    {t(site.uiTexts.workInProgress)}
                  </span>
                )}
              </div>
            );

            return (
              <motion.div
                key={experience.id}
                className="border-b border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                {isClickable ? (
                  <Link
                    to={`/experience/${experience.id}`}
                    className="group block py-6 md:py-8 px-2 md:px-6 hover:bg-accent-light/10 transition-colors"
                  >
                    {row}
                  </Link>
                ) : (
                  <div className="py-6 md:py-8 px-2 md:px-6">{row}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
