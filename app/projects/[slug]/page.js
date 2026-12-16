import { notFound } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { GithubReleasesButton, LinkButton, MicrosoftStoreButton } from '@/components/StoreButtons';
import { getProject, projects } from '@/data/studio';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const proj = getProject(slug);
  return proj ? { title: `${proj.title} · Neural Nexus Studios`, description: proj.tagline } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const proj = getProject(slug);
  if (!proj) notFound();
  const { links } = proj;
  // Android builds of a mobile project ship as GitHub release assets.
  const releasesLabel = proj.categories.includes('mobile') ? 'Download APK (GitHub Releases)' : 'Downloads (GitHub Releases)';

  return (
    <main>
      <NavBar />
      <section className="container py-16 sm:py-24">
        <h1 className="text-3xl font-bold text-foreground">{proj.title}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{proj.tagline}</p>
        <p className="mt-3 max-w-2xl text-muted-foreground">{proj.summary}</p>
        {proj.highlights.length > 0 && (
          <ul className="mt-6 max-w-2xl list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {proj.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {proj.tech.length > 0 && <p className="mt-6 text-xs text-muted-foreground">Built with {proj.tech.join(' · ')}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          {links.installer && <MicrosoftStoreButton href={links.installer} />}
          {links.releases && <GithubReleasesButton href={links.releases} label={releasesLabel} />}
          {links.live && <LinkButton href={links.live}>Website</LinkButton>}
          {links.repo && <LinkButton href={links.repo}>Source code</LinkButton>}
        </div>
      </section>
      <Footer />
    </main>
  );
}
