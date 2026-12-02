import { motion } from 'framer-motion';
import { type TechnicalSkillItem } from '../data/portfolioData';
import './AboutSkills.css';

interface TechnologyCardProps {
  skill: TechnicalSkillItem;
  index: number;
}

function PowerPagesVector() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
      <path
        d="M14.5 5.5L26 11.5L18.5 22.5L7 16.5L14.5 5.5Z"
        fill="url(#pp_grad1)"
      />
      <path
        d="M11 11.5L23.5 18L16.5 27L4 20.5L11 11.5Z"
        fill="url(#pp_grad2)"
      />
      <defs>
        <linearGradient id="pp_grad1" x1="7" y1="5.5" x2="26" y2="22.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8E7CFF" />
          <stop offset="1" stopColor="#5B44D6" />
        </linearGradient>
        <linearGradient id="pp_grad2" x1="4" y1="11.5" x2="23.5" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B8A9FF" />
          <stop offset="1" stopColor="#7761E8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function AzureDevOpsVector() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
      <path
        d="M27 8.5V22.8L21.2 27.5L12.2 24.2V27.4L7.2 21L21.5 22.1V9.3L27 8.5Z"
        fill="#0078D4"
      />
      <path
        d="M21.5 9.3L12.8 4.5V8L5.2 10.2L4.2 18.8L8.2 21V12.7L21.5 9.3Z"
        fill="#28A8EA"
      />
    </svg>
  );
}

export function TechnologyCard({ skill, index }: TechnologyCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22, rotateX: 8, scale: 0.95, filter: 'blur(5px)' }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.08 }}
      exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformPerspective: 900 }}
      whileTap={{ scale: 0.985 }}
      className="tech-skill-card group flex items-center gap-4 rounded-2xl p-4"
    >
      <div className="tech-skill-icon-well flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1.5">
        {skill.iconSrc ? (
          <img
            src={skill.iconSrc}
            alt={skill.name}
            className={`h-8 w-8 object-contain mix-blend-multiply ${skill.iconClass ?? ''}`}
          />
        ) : skill.customVector === 'power-pages' ? (
          <PowerPagesVector />
        ) : (
          <AzureDevOpsVector />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-sm font-bold text-[#202D1F] transition-colors group-hover:text-[#2E5B30]">
            {skill.name}
          </h3>
          <span className="shrink-0 rounded-full bg-[#EBEDDE] px-2.5 py-0.5 text-[10px] font-semibold text-[#2E5B30]">
            {skill.subCategory}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#545A4B]">{skill.specialization}</p>
      </div>
    </motion.article>
  );
}
