import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TECHNICAL_SKILLS, type SkillTab } from '../data/portfolioData';
import { TechnologyCard } from './TechnologyCard';
import './AboutSkills.css';

const FILTER_TABS: SkillTab[] = [
  'All',
  'Power Platform',
  'Full Stack',
  'Cloud & Security',
];

export function TechnicalSkills() {
  const [activeTab, setActiveTab] = useState<SkillTab>('All');

  const filteredSkills =
    activeTab === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((item) => item.tab === activeTab);

  return (
    <section id="skills" className="relative z-20 scroll-mt-24 py-8 lg:py-11">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 6, scale: 0.96, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.04 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1200 }}
          className="about-skills-shell overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
        >
          {/* Header + Count Pill */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#202D1F] sm:text-4xl">
                Technical <span className="text-[#2E5B30]">Skills</span>
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#545A4B]">
                Interactive stack across Power Platform, Full Stack, Cloud &amp; Security
              </p>
            </div>

            <span className="w-fit rounded-full border border-[#D7DDC9] bg-[#EBEDDE] px-3.5 py-1 text-xs font-bold text-[#2E5B30]">
              {filteredSkills.length} Technologies
            </span>
          </div>

          {/* Animated Sliding Pill Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="skill-tabs-scroll mt-6 flex w-full gap-1.5 overflow-x-auto rounded-2xl border border-[#D7DDC9] bg-[#F9F6EE] p-1.5 sm:w-fit"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`relative z-10 shrink-0 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-[250ms] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#545A4B] hover:text-[#202D1F]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#2E5B30] shadow-xs"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Responsive Technology Cards Grid */}
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, idx) => (
                <TechnologyCard key={skill.id} skill={skill} index={idx} />
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
