import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { contact } from '../../content/contact';
import { site } from '../../content/site';
import { useCenterHighlight } from '../hooks/useCenterHighlight';
import { useLocalizedContent } from '../hooks/useLocalizedContent';

export default function ContactSection() {
  const titleRef = useCenterHighlight<HTMLHeadingElement>();
  const { t } = useLocalizedContent();
  const items = [
    {
      key: 'email',
      flag: '--email',
      label: t(contact.email.label),
      texte: contact.email.value,
      href: `mailto:${contact.email.value}`,
      external: false,
    },
    {
      key: 'linkedin',
      flag: '--linkedin',
      label: t(contact.linkedin.label),
      texte: t(contact.linkedin.texte),
      href: contact.linkedin.url,
      external: true,
    },
    {
      key: 'cv',
      flag: '--cv',
      label: t(contact.cv.label),
      texte: t(contact.cv.texte),
      href: contact.cv.url,
      external: true,
    },
    {
      key: 'telephone',
      flag: '--telephone',
      label: t(contact.telephone.label),
      texte: contact.telephone.value,
      href: `tel:${contact.telephone.value.replace(/\s/g, '')}`,
      external: false,
    },
  ];

  return (
    <section id="contact" className="pt-24 md:pt-32 pb-8 px-6 md:px-8 border-t border-gray-800 bg-ink">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          ref={titleRef}
          className="center-highlight text-3xl md:text-5xl font-bold uppercase tracking-tight text-white mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          {t(contact.titreSection)}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-white/[0.12] border border-white/[0.12]">
          {items.map((item, index) => (
            <motion.a
              key={item.key}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="group relative block p-6 md:p-8 bg-[#191919] hover:bg-[#262626] transition-colors"
              aria-label={`${item.label} — ${item.texte}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <ArrowUpRight
                aria-hidden="true"
                className="absolute top-6 right-6 md:top-8 md:right-8 w-4 h-4 text-white/30 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
              <h3 className="font-code text-xs font-bold mb-3 tracking-wider text-white/60 group-hover:text-accent transition-colors">
                {item.flag}
              </h3>
              <span className="text-base md:text-lg text-white break-words">{item.texte}</span>
            </motion.a>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 font-code text-xs mt-16 pt-6 border-t border-white/[0.12] text-white/60">
          <p className="flex items-center gap-2">
            <span>
              © {new Date().getFullYear()} {site.prenom} {site.nom}
            </span>
            <span className="animate-blink inline-block w-2 h-4 bg-accent" aria-hidden="true" />
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2 uppercase tracking-wider hover:text-accent transition-colors"
          >
            {t(site.uiTexts.backToTopLabel)}
            <ArrowUp aria-hidden="true" className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
