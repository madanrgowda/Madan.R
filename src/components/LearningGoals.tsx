import { motion } from 'framer-motion';
import { BrainCircuit, Cloud, Cpu, Rocket, ShieldCheck } from 'lucide-react';
import { LEARNING_GOALS, type GoalItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<GoalItem['iconName'], typeof Cpu> = {
  Cpu,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  Rocket,
};

export function LearningGoals() {
  return (
    <section
      id="goals"
      className="relative z-20 py-8 lg:py-11"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          title="Continuously Evolving Toward"
          highlight="Next-Gen Systems"
          description="Great engineers stay curious. These are the domains where I actively invest deep study and hands-on experimentation."
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {LEARNING_GOALS.map((goal, idx) => {
            const Icon = ICON_MAP[goal.iconName];
            return (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, y: 34, rotateX: 8, scale: 0.94, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: Math.min(idx * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
                style={{ transformPerspective: 1100 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.985 }}
                className="modern-card modern-card-hover group flex flex-col justify-between rounded-3xl p-5 sm:p-6"
              >
                <div>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D7DDC9] bg-[#EBEDDE] text-[#2E5B30] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#2E5B30]">
                    {goal.area}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#202D1F]">
                    {goal.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#545A4B]">
                    {goal.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#E6E3D8] pt-3">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2E5B30]" />
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#545A4B]">
                    Active Focus
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
