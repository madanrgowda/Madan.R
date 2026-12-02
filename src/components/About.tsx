import { motion } from 'framer-motion';
import { Award, Building2, Code2, Cpu, Workflow } from 'lucide-react';
import {
  ABOUT_EXPERTISE,
  PROFILE,
  type ExpertisePillar,
} from '../data/portfolioData';
import './AboutSkills.css';

const EXPERTISE_ICON_MAP: Record<ExpertisePillar['iconName'], typeof Cpu> = {
  Cpu,
  Workflow,
  Building2,
  Code2,
};

export function About() {
  return (
    <section id="about" className="relative z-20 py-8 lg:py-11">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 7, scale: 0.96, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1200 }}
          className="about-skills-shell overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left Narrative & Experience Badge */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col lg:col-span-5"
            >
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#202D1F] sm:text-4xl">
                About <span className="text-[#2E5B30]">Me</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#545A4B] sm:text-base">
                {PROFILE.summary}
              </p>

              <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-[#2E5B30]/20 bg-gradient-to-r from-[#202D1F] to-[#2E5B30] px-4 py-3.5 text-white shadow-sm">
                <Award className="h-4.5 w-4.5 shrink-0 text-[#D7DDC9]" />
                <span className="text-xs font-semibold tracking-wide sm:text-sm">
                  {PROFILE.experienceBadge}
                </span>
              </div>
            </motion.div>

            {/* Right 2x2 Expertise Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7"
            >
              {ABOUT_EXPERTISE.map((pillar, idx) => {
                const Icon = EXPERTISE_ICON_MAP[pillar.iconName];
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 24, rotateX: 8, scale: 0.96, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ transformPerspective: 1000 }}
                    className="expertise-card rounded-2xl p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBEDDE] text-[#2E5B30]">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <h3 className="text-sm font-bold text-[#202D1F]">{pillar.title}</h3>
                    </div>

                    <ul className="mt-3 space-y-1.5">
                      {pillar.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-snug text-[#545A4B]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E5B30]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
