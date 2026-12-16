// The studio mark: the node grid from the Neural Nexus Studios logo (assets/nns in the knowledge
// base), drawn without the wordmark text so it needs no web font. The accent node keeps the
// logo's own #FF5252 (a recorded divergence); the rest follows currentColor.
export default function NnsMark({ className, title }) {
  return (
    <svg viewBox="106 105 300 300" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g stroke="currentColor" strokeWidth="11" strokeLinecap="round" fill="none">
        <line x1="217" y1="138" x2="139" y2="216" />
        <line x1="217" y1="138" x2="295" y2="216" />
        <line x1="295" y1="138" x2="373" y2="216" />
        <line x1="373" y1="216" x2="295" y2="294" />
        <line x1="217" y1="216" x2="139" y2="294" />
        <line x1="139" y1="294" x2="217" y2="372" />
        <line x1="217" y1="294" x2="295" y2="372" />
        <line x1="295" y1="372" x2="373" y2="294" />
      </g>
      <g stroke="currentColor" strokeWidth="11">
        <circle cx="139" cy="138" r="25" fill="var(--background)" />
        <circle cx="217" cy="138" r="25" fill="var(--background)" />
        <circle cx="295" cy="138" r="25" fill="#FF5252" />
        <circle cx="373" cy="138" r="25" fill="var(--background)" />
        <circle cx="139" cy="216" r="25" fill="#FF5252" />
        <circle cx="217" cy="216" r="25" fill="var(--background)" />
        <circle cx="295" cy="216" r="25" fill="var(--background)" />
        <circle cx="373" cy="216" r="25" fill="var(--background)" />
        <circle cx="139" cy="294" r="25" fill="var(--background)" />
        <circle cx="217" cy="294" r="25" fill="var(--background)" />
        <circle cx="295" cy="294" r="25" fill="var(--background)" />
        <circle cx="373" cy="294" r="25" fill="var(--background)" />
        <circle cx="139" cy="372" r="25" fill="var(--background)" />
        <circle cx="217" cy="372" r="25" fill="var(--background)" />
        <circle cx="295" cy="372" r="25" fill="#FF5252" />
        <circle cx="373" cy="372" r="25" fill="var(--background)" />
      </g>
    </svg>
  );
}
