import { useScrollReveal } from '../../hooks/useEffects';

export default function SectionHeading({ label, title, subtitle, align = "center", badgeColor = "cyan" }) {
  const ref = useScrollReveal();
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div ref={ref} className={`reveal flex flex-col gap-4 mb-16 md:mb-24 ${alignClass}`}>
      {label && (
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/25 text-accent-cyan text-xs font-mono font-bold tracking-[0.25em] uppercase shadow-sm shadow-accent-cyan/10">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
          {label}
        </div>
      )}
      
      <h2 className="gradient-text font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1]">
        {title}
      </h2>
      
      {subtitle && (
        <p className="text-text-secondary max-w-3xl text-base sm:text-lg md:text-xl font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
