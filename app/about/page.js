import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { monthName, studio } from '@/data/studio';

export const metadata = { title: 'About · Neural Nexus Studios', description: studio.about };

export default function AboutPage() {
  return (
    <main>
      <NavBar />
      <section className="container py-16 sm:py-24">
        <h1 className="text-3xl font-bold text-foreground">About</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{studio.about}</p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">Mission</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{studio.mission}</p>
        <h2 className="mt-10 text-xl font-semibold text-foreground">Values</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{studio.values}</p>
        <dl className="mt-10 grid max-w-2xl gap-x-8 gap-y-3 text-sm sm:grid-cols-[auto_1fr]">
          {studio.founded && (
            <>
              <dt className="text-muted-foreground">Founded</dt>
              <dd className="text-foreground">{monthName(studio.founded)}</dd>
            </>
          )}
          {studio.founders.length > 0 && (
            <>
              <dt className="text-muted-foreground">Founder</dt>
              <dd className="text-foreground">
                {studio.founders.map((f) => (
                  <a key={f.name} href={f.url}>{f.name}</a>
                ))}
              </dd>
            </>
          )}
          {studio.location && (
            <>
              <dt className="text-muted-foreground">Based in</dt>
              <dd className="text-foreground">{studio.location}</dd>
            </>
          )}
          <dt className="text-muted-foreground">Email</dt>
          <dd className="text-foreground"><a href={`mailto:${studio.email}`}>{studio.email}</a></dd>
        </dl>
      </section>
      <Footer />
    </main>
  );
}
