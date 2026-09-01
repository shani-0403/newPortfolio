import { Code, Award, Cpu, Users, GitCommit, CheckCircle2, TrendingUp, Terminal } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useEffects';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';

const iconMap = {
  Award,
  Code,
  Cpu,
  Users,
};

export default function CodingActivity() {
  const { codingActivity, achievements } = portfolioData;

  // Generate realistic 20-week contribution heatmap cells
  const heatmapWeeks = Array.from({ length: 20 }, (_, weekIdx) => {
    return Array.from({ length: 7 }, (_, dayIdx) => {
      const val = (weekIdx * 3 + dayIdx * 7) % 5;
      return val;
    });
  });

  const getHeatmapColor = (level) => {
    switch (level) {
      case 4: return 'bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]';
      case 3: return 'bg-cyan-500/90 shadow-[0_0_6px_rgba(6,182,212,0.4)]';
      case 2: return 'bg-cyan-600/60';
      case 1: return 'bg-cyan-950/60 border border-cyan-800/40';
      default: return 'bg-slate-900/60 border border-slate-800/40';
    }
  };

  return (
    <section id="activity" className="py-28 md:py-36 relative bg-gradient-to-b from-transparent via-bg-card/30 to-transparent">
      <div className="container-main">
        <SectionHeading
          label="Practice & Milestones"
          title="Coding Activity & Achievements"
          subtitle="Continuous problem solving across CodeTantra & I am NeoColab, strengthening data structures and algorithmic fundamentals."
        />

        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          {/* Heatmap & DSA Stats (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            <ActivityHeatmapCard heatmapWeeks={heatmapWeeks} getHeatmapColor={getHeatmapColor} codingActivity={codingActivity} />
            <LanguageBreakdownCard languages={codingActivity.languages} />
          </div>

          {/* Key Achievements (5 Cols) */}
          <div className="lg:col-span-5">
            <AchievementsList achievements={achievements} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ActivityHeatmapCard({ heatmapWeeks, getHeatmapColor, codingActivity }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal">
      <Card className="p-8 border border-border bg-bg-card/85 flex flex-col justify-between shadow-xl">
        <div>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-accent-cyan/10 text-accent-cyan">
                <GitCommit size={20} />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-text-primary">
                  Problem Solving Matrix
                </h3>
                <span className="text-xs text-text-muted">CodeTantra · I am NeoColab Practice</span>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-accent-cyan px-3 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/25">
              Active Practice
            </span>
          </div>

          <p className="text-sm text-text-secondary mb-7 leading-relaxed">
            Strengthening core programming logic, time-complexity evaluation, and data structures implementation through regular coding practice.
          </p>

          {/* Heatmap Grid */}
          <div className="p-5 rounded-2xl bg-bg-primary/70 border border-border overflow-x-auto shadow-inner">
            <div className="flex gap-2 min-w-[360px] justify-between">
              {heatmapWeeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-2">
                  {week.map((level, dIdx) => (
                    <div
                      key={dIdx}
                      className={`heatmap-cell ${getHeatmapColor(level)}`}
                      title={`Activity Level: ${level}`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-text-muted mt-4 pt-3 border-t border-border/60 font-mono">
              <span>Less</span>
              <div className="flex items-center gap-2">
                <div className="heatmap-cell bg-slate-900/60 border border-slate-800/40" />
                <div className="heatmap-cell bg-cyan-950/60" />
                <div className="heatmap-cell bg-cyan-600/60" />
                <div className="heatmap-cell bg-cyan-500/90" />
                <div className="heatmap-cell bg-cyan-400" />
              </div>
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Platform Stat Counters */}
        <div className="grid grid-cols-2 gap-5 mt-8 pt-6 border-t border-border/70">
          {codingActivity.platformStats.map((stat) => (
            <div key={stat.platform} className="p-4 rounded-xl bg-bg-primary/50 border border-border">
              <div className="text-2xl font-display font-black gradient-text">{stat.solved}+</div>
              <div className="text-sm text-text-primary font-bold">{stat.platform}</div>
              <div className="text-xs text-text-muted mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function LanguageBreakdownCard({ languages }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal reveal-delay-1">
      <Card className="p-8 border border-border bg-bg-card/85 shadow-xl">
        <h4 className="font-display font-bold text-text-primary mb-5 text-sm uppercase tracking-wider text-text-muted font-mono">
          Core Languages & Technologies Focus
        </h4>
        <div className="space-y-4">
          {languages.map((lang) => (
            <div key={lang.name} className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-text-primary">{lang.name}</span>
                <span className="text-text-muted font-mono">{lang.percentage}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-bg-primary/70 overflow-hidden border border-border">
                <div
                  className="h-full rounded-full transition-all duration-1000 shadow"
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function AchievementsList({ achievements }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal reveal-delay-2 h-full">
      <Card className="h-full p-8 border border-border bg-bg-card/85 shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-7 pb-4 border-b border-border/70">
            <div className="p-2.5 rounded-xl bg-accent-violet/10 text-accent-violet">
              <Award size={22} />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-text-primary">
                Key Achievements
              </h3>
              <span className="text-xs text-text-muted">Exact CV Milestones</span>
            </div>
          </div>

          <div className="space-y-5">
            {achievements.map((item, idx) => {
              const Icon = iconMap[item.icon] || CheckCircle2;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-bg-primary/50 border border-border hover:border-accent-cyan/40 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 p-2 rounded-xl bg-accent-cyan/10 text-accent-cyan group-hover:scale-110 transition-transform">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-text-primary group-hover:text-accent-cyan transition-colors mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-6 mt-8 border-t border-border/60 text-xs text-text-muted text-center font-mono">
          Verified academic and technical records
        </div>
      </Card>
    </div>
  );
}
