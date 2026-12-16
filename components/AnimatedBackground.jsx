// Hero backdrop: the design language's line grid plus two drifting signal orbs. CSS only
// (transform), so it costs nothing on the main thread and stops under Reduced motion.
export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
      <div className="orb orb-a" />
      <div className="orb orb-b" />
    </div>
  );
}
