import { useMouseSpotlight } from '../../hooks/useEffects';

export default function Card({ children, className = "", spotlight = true, ...props }) {
  const spotlightRef = useMouseSpotlight();

  return (
    <div
      ref={spotlight ? spotlightRef : undefined}
      className={`card-spotlight p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
