// Marca da WinnerTech, traçada a partir da logo (linhas centrais do W).
const paths = ["M404 321 429 274H266L429 548 594 274H510L446 385", "M515 414 594 548 758 274H676L610 385"];

interface WinnerMarkProps {
  className?: string;
  draw?: boolean;
}

export function WinnerMark({ className, draw = false }: WinnerMarkProps) {
  return (
    <svg viewBox="248 256 528 310" fill="none" stroke="currentColor" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {paths.map((path) => (
        <path key={path} d={path} pathLength={1} className={draw ? "[stroke-dasharray:1] animate-wt-draw" : undefined} />
      ))}
    </svg>
  );
}
