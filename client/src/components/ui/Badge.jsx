export default function Badge({ children, color, className = "" }) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border transition-colors ${className}`}
      style={{
        backgroundColor: color ? `${color}15` : 'var(--color-bg-card)',
        borderColor: color ? `${color}30` : 'var(--color-border)',
        color: color || 'var(--color-text-secondary)',
      }}
    >
      {children}
    </span>
  );
}
