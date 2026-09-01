import { Terminal, Cpu, Wrench, Users, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useEffects';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const iconMap = {
  Terminal,
  Cpu,
  Wrench,
  Users,
};

const levelColors = {
  'Certified': '#06b6d4',
  'Intermediate': '#8b5cf6',
  'Core Fundamental': '#10b981',
  'Hands-on': '#10b981',
  '150h Certified': '#f59e0b',
  'Active Platform': '#06b6d4',
  'Version Control': '#8b5cf6',
  'Daily IDE': '#06b6d4',
  'Core Strength': '#10b981',
  'Collaborative': '#8b5cf6',
  'Fast Learner': '#f59e0b',
  'Methodical': '#06b6d4',
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-28 md:py-36 relative">
      <div className="container-main">
        <SectionHeading
          label="Technical Competencies"
          title="Skills & Technologies"
          subtitle="Directly aligned with curriculum coursework, competitive coding practice, and practical hardware robotics."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((category, i) => (
            <SkillCategoryCard key={category.category} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCategoryCard({ category, index }) {
  const ref = useScrollReveal();
  const Icon = iconMap[category.icon] || Terminal;

  return (
    <div ref={ref} className={`reveal reveal-delay-${index + 1}`}>
      <Card className="h-full flex flex-col justify-between border border-border hover:border-accent-cyan/50 hover:shadow-2xl hover:shadow-accent-cyan/10 transition-all p-7 bg-bg-card/85">
        <div>
          {/* Header */}
          <div className="flex items-center gap-3.5 mb-7 pb-4 border-b border-border/70">
            <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 text-accent-cyan flex items-center justify-center shrink-0 border border-accent-cyan/25 shadow-sm">
              <Icon size={24} />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-text-primary">
                {category.category}
              </h3>
              <span className="text-[11px] font-mono text-text-muted">Domain Expertise</span>
            </div>
          </div>

          {/* Skill Items */}
          <div className="space-y-3.5">
            {category.items.map((skill) => (
              <div
                key={skill.name}
                className="p-3.5 rounded-xl bg-bg-primary/60 border border-border/80 flex items-center justify-between hover:border-accent-cyan/35 hover:scale-[1.01] transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-accent-cyan shrink-0" />
                  <span className="text-sm font-bold text-text-primary">
                    {skill.name}
                  </span>
                </div>
                <Badge color={levelColors[skill.level] || '#06b6d4'}>
                  {skill.level}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="pt-5 mt-7 border-t border-border/50 flex items-center justify-between text-[11px] text-text-muted font-mono">
          <span>Curriculum Verified</span>
          <ShieldCheck size={14} className="text-accent-emerald" />
        </div>
      </Card>
    </div>
  );
}
