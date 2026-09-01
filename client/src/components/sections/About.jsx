import { Code, Cpu, Terminal, Target, Compass, Sparkles, BookOpen } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useEffects';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';

const iconMap = { Code, Cpu, Terminal, Target };

export default function About() {
  const { about, personal } = portfolioData;

  return (
    <section id="about" className="py-28 md:py-36 relative">
      <div className="container-main">
        <SectionHeading
          label="Background & Philosophy"
          title="About Shani Chauhan"
          subtitle="Computer Science & Engineering undergraduate at Lovely Professional University bridging algorithms with physical machines."
        />

        {/* Detailed Bio Showcase Box */}
        <div className="max-w-5xl mx-auto mb-20">
          <BioCard description={about.description} personal={personal} />
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {about.pillars.map((pillar, i) => {
            const Icon = iconMap[pillar.icon] || Code;
            return <PillarCard key={pillar.title} pillar={pillar} Icon={Icon} index={i} />;
          })}
        </div>
      </div>
    </section>
  );
}

function BioCard({ description, personal }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal">
      <Card className="border border-border/90 p-8 md:p-12 relative overflow-hidden bg-gradient-to-b from-bg-card to-bg-card/70 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-accent-cyan/10 text-accent-cyan">
            <Compass size={24} />
          </div>
          <h3 className="font-display font-bold text-2xl text-text-primary">
            Engineering Identity & Focus
          </h3>
        </div>

        <p className="text-base sm:text-lg text-text-secondary leading-relaxed mb-8">
          {description}
        </p>

        {/* Highlight Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-border/70">
          <div className="p-4 rounded-xl bg-bg-primary/60 border border-border/80">
            <div className="text-xs font-mono text-accent-cyan font-bold uppercase mb-1">University</div>
            <div className="text-sm font-bold text-text-primary">Lovely Professional University</div>
            <div className="text-xs text-text-muted mt-0.5">Phagwara, Punjab</div>
          </div>

          <div className="p-4 rounded-xl bg-bg-primary/60 border border-border/80">
            <div className="text-xs font-mono text-accent-emerald font-bold uppercase mb-1">Degree Program</div>
            <div className="text-sm font-bold text-text-primary">B.Tech CSE</div>
            <div className="text-xs text-text-muted mt-0.5">Aug'25 - Present</div>
          </div>

          <div className="p-4 rounded-xl bg-bg-primary/60 border border-border/80">
            <div className="text-xs font-mono text-accent-violet font-bold uppercase mb-1">Core Hardware</div>
            <div className="text-sm font-bold text-text-primary">Arduino Robotics</div>
            <div className="text-xs text-text-muted mt-0.5">ECE279 Coursework</div>
          </div>

          <div className="p-4 rounded-xl bg-bg-primary/60 border border-border/80">
            <div className="text-xs font-mono text-accent-amber font-bold uppercase mb-1">Certifications</div>
            <div className="text-sm font-bold text-text-primary">4 Accredited</div>
            <div className="text-xs text-text-muted mt-0.5">Infosys & I am NeoColab</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function PillarCard({ pillar, Icon, index }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className={`reveal reveal-delay-${index + 1}`}>
      <Card className="h-full border border-border hover:border-accent-cyan/50 hover:shadow-2xl hover:shadow-accent-cyan/10 transition-all p-7 flex flex-col justify-between bg-bg-card/85">
        <div>
          <div className="w-14 h-14 rounded-2xl bg-accent-cyan/10 text-accent-cyan flex items-center justify-center mb-6 border border-accent-cyan/20">
            <Icon size={26} />
          </div>
          <h4 className="font-display font-bold text-xl mb-3 text-text-primary">
            {pillar.title}
          </h4>
          <p className="text-sm text-text-secondary leading-relaxed">
            {pillar.description}
          </p>
        </div>
      </Card>
    </div>
  );
}
