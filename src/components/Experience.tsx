import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Award } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative z-20 overflow-x-clip py-8 lg:py-11"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          title="3.5+ Years of"
          highlight="Technical Progression"
          description="Hands-on engineering progression across full-stack software development, enterprise Power Platform architecture, and automated cloud delivery."
        />

        <div ref={timelineRef} className="relative mt-9 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-[2px] rounded-full bg-[#D7DDC9] sm:left-4"
          />

          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#2E5B30] via-[#5A855C] to-[#9FB090] shadow-[0_0_12px_rgba(46,91,48,0.35)] sm:left-4"
          />

          <div className="space-y-10">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -16, y: 32, rotateX: 6, scale: 0.97, filter: 'blur(5px)' }}
                whileInView={{ opacity: 1, x: 0, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformPerspective: 1200 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[27px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#2E5B30] bg-white shadow-[0_0_12px_rgba(46,91,48,0.35)] sm:-left-[39px]"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2E5B30]" />
                </span>

                <div className="modern-card modern-card-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#D7DDC9] bg-[#EBEDDE] px-3 py-1 text-xs font-bold text-[#2E5B30]">
                      <Briefcase className="h-3.5 w-3.5 text-[#2E5B30]" />
                      {item.period}
                    </span>
                    <span className="text-xs font-medium text-[#545A4B]">{item.context}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[#202D1F]">
                    {item.role}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#545A4B] sm:text-base">
                    {item.summary}
                  </p>

                  <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    <div>
                      <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#202D1F]">
                        Core Responsibilities
                      </h4>
                      <ul className="space-y-2.5">
                        {item.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-2.5 text-sm text-[#545A4B]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E5B30]" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[#D7DDC9] bg-[#FDFBF6] p-5">
                      <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2E5B30]">
                        <Award className="h-4 w-4 text-[#2E5B30]" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2.5">
                        {item.achievements.map((ach) => (
                          <li
                            key={ach}
                            className="flex items-start gap-2.5 text-sm text-[#202D1F]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB090]" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E6E3D8] pt-5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#D7DDC9] bg-[#F9F6EE] px-2.5 py-1 text-[11px] font-semibold text-[#202D1F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
