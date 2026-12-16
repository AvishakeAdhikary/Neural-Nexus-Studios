import AnimatedBackground from '@/components/AnimatedBackground';
import TypingTitle from '@/components/TypingTitle';
import ChatBubbles from '@/components/ChatBubbles';
import GlowCard from '@/components/GlowCard';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Bug, Cog, FlaskConical, Rocket } from 'lucide-react';
import Link from 'next/link';
import { projects, studio } from '@/data/studio';

export default function HomePage() {
  return (
    <main>
      <AnimatedBackground />
      <NavBar />

      <section className="container relative py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="hud inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1">
            <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--signal)]" />
            {studio.tagline}
          </span>
          <TypingTitle
            text="Neural Nexus Studios"
            className="mt-6 inline-block text-4xl font-bold leading-tight text-foreground glow-soft sm:text-6xl"
          />
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground sm:text-lg">
            {studio.mission}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a className="btn btn-primary" href="#focus">Explore Focus Areas</a>
            <Link className="btn" href="/projects">See Projects</Link>
          </div>
        </div>
        <ChatBubbles />
      </section>

      <section id="products" className="container py-16 sm:py-24">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">What we&rsquo;ve made</h2>
          <Link href="/projects" className="link text-xs">All projects →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="card block no-underline" data-reveal>
              <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>
              {p.links.store && <span className="mt-4 inline-block text-xs text-signal">On the Microsoft Store</span>}
            </Link>
          ))}
        </div>
      </section>

      <section id="focus" className="container py-16 sm:py-24">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Focus Areas</h2>
          <span className="hud">Build what helps people, not hype</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <GlowCard index={0} title="Model Debugging & Evals" desc="Pinpoint failure modes, design adversarial tests, and raise reliability." icon={<Bug size={18} />} />
          <GlowCard index={1} title="Training & Fine‑Tuning" desc="From-scratch training and targeted adaptation for real constraints." icon={<FlaskConical size={18} />} />
          <GlowCard index={2} title="Applied Research & Prototypes" desc="Explore ideas quickly, prove value, and cut to the essentials." icon={<Cog size={18} />} />
          <GlowCard index={3} title="Productization & Deployment" desc="Turn research into durable products — edge, web, or local-first." icon={<Rocket size={18} />} />
        </div>
      </section>

      <section className="container py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-foreground sm:text-2xl">Approach</h3>
            <p className="mt-3 text-muted-foreground">
              Define the problem precisely. Build the smallest thing that can fail. Measure. Iterate. Ship. Repeat. Tools and models change — principles don’t.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li>First‑principles thinking over buzzwords</li>
              <li>Measurable evals over vibes</li>
              <li>Accessibility and everyday impact over vanity demos</li>
            </ul>
          </div>
          <div className="card">
            <pre className="whitespace-pre-wrap text-xs text-muted-foreground">{`pipeline: {
  define: spec(problem, constraints),
  build: prototype(minimum_system),
  measure: evals(failure_modes),
  iterate: tighten(loop),
  ship: deploy(targets)
}`}</pre>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
