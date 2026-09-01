import { GraduationCap, MapPin, Award, CheckCircle2, Building2, Calendar } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useEffects';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-28 md:py-36 relative">
      <div className="container-main">
        <SectionHeading
          label="Academic Qualifications"
          title="Education Timeline"
          subtitle="Formal university degree program, senior secondary, and secondary school achievements."
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Center / Left Timeline Spine */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-cyan via-accent-violet to-accent-emerald md:-translate-x-1/2" />

            {education.map((item, i) => (
              <TimelineCard key={item.institution} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ item, index }) {
  const ref = useScrollReveal();
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${index + 1} relative flex items-start gap-8 mb-16 last:mb-0 md:gap-0 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Node Dot */}
      <div className="absolute left-4 md:left-1/2 w-5 h-5 rounded-full bg-accent-cyan border-4 border-bg-primary z-10 -translate-x-1/2 shadow-xl shadow-accent-cyan/60 mt-1">
        {item.current && (
          <span className="absolute -inset-1 rounded-full bg-accent-cyan animate-ping opacity-50" />
        )}
      </div>

      {/* Card Content Container */}
      <div className={`ml-12 md:ml-0 md:w-[calc(50%-2.5rem)] ${isLeft ? 'md:pr-2' : 'md:pl-2'}`}>
        <Card className="border border-border hover:border-accent-cyan/50 hover:shadow-2xl hover:shadow-accent-cyan/10 transition-all p-7 bg-bg-card/85">
          {/* Timeline Period Badge */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/25 shadow-sm">
              <Calendar size={13} />
              {item.period}
            </span>

            {item.current && (
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/35">
                Current
              </span>
            )}
          </div>

          {/* Degree & Institution */}
          <h3 className="font-display font-bold text-xl text-text-primary mb-1.5">
            {item.degree}
          </h3>
          <p className="text-sm font-bold text-accent-cyan mb-2">{item.field}</p>

          <div className="flex items-center gap-2 text-xs text-text-muted mb-4 font-semibold">
            <Building2 size={14} className="shrink-0 text-text-secondary" />
            <span>{item.institution}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-text-muted mb-5">
            <MapPin size={14} className="shrink-0 text-accent-rose" />
            <span>{item.location}</span>
          </div>

          {/* Percentage / Distinction Callout */}
          {item.percentage && (
            <div className="p-3.5 rounded-xl bg-bg-primary/70 border border-border flex items-center justify-between mb-5">
              <span className="text-xs text-text-muted font-medium">Final Percentage:</span>
              <div className="flex items-center gap-1.5">
                <Award size={16} className={item.distinction ? 'text-accent-amber' : 'text-accent-cyan'} />
                <span className="text-sm font-bold text-text-primary">
                  {item.percentage}
                  {item.distinction && (
                    <span className="ml-1.5 text-xs text-accent-amber font-bold">(Distinction)</span>
                  )}
                </span>
              </div>
            </div>
          )}

          {/* Highlights */}
          {item.highlights && (
            <div className="space-y-2 pt-3 border-t border-border/60">
              {item.highlights.map((h, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-text-secondary">
                  <CheckCircle2 size={13} className="text-accent-emerald shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
