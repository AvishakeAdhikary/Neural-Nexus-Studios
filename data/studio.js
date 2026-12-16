// Studio facts come from the knowledge base's public export (fetched by `npm run knowledge`
// into data/knowledge/, git-ignored). Nothing here is hand-written: to change a fact, change
// it in personal-knowledge-base and publish. A missing file fails the build.
import orgJson from './knowledge/v1/organizations/neural-nexus-studios.json';
import personJson from './knowledge/v1/person.json';
import productsJson from './knowledge/v1/products.json';
import projectsJson from './knowledge/v1/projects.json';

const ORG_ID = 'organization:neural-nexus-studios';

export function need(value, what) {
  if (value === undefined || value === null) throw new Error(`knowledge: ${what} is missing from the public export`);
  return value;
}

const org = need(orgJson?.item, 'v1/organizations/neural-nexus-studios.json');
const person = need(personJson?.item, 'v1/person.json');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2025-09" → "September 2025"; "2025" → "2025". */
export function monthName(iso) {
  const [y, m] = String(iso).split('-');
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

export const studio = {
  name: need(org.name, 'organization name'),
  short: org.short ?? org.name,
  tagline: need(org.tagline, 'organization tagline'),
  mission: need(org.mission, 'organization mission'),
  values: need(org.values, 'organization values'),
  about: need(org.about, 'organization about'),
  email: need(org.contact_email, 'organization contact email'),
  location: org.location ?? null,
  founded: org.founded?.date ?? null,
  url: org.url,
  founders: (org.founders ?? []).map((id) => {
    if (id !== person.id) throw new Error(`knowledge: founder ${id} is not in v1/person.json`);
    return { name: person.name.full, url: person.profiles?.site?.url ?? 'https://avishakeadhikary.github.io/' };
  }),
};

/** Microsoft Store web installer for a Store product id (the badge link Microsoft provides). */
export const storeInstaller = (productId) => `https://get.microsoft.com/installer/download/${productId.toLowerCase()}?referrer=appbadge`;

const products = new Map((productsJson?.items ?? []).map((p) => [p.id, p]));

export function toProject(p) {
  const product = p.product ? need(products.get(p.product), `${p.product} (product of ${p.id})`) : null;
  const store = product?.listings?.find((l) => l.store === 'microsoft') ?? null;
  return {
    slug: p.id.slice(p.id.indexOf(':') + 1),
    title: product?.name ?? p.title,
    tagline: product?.tagline ?? p.tagline,
    summary: product?.description ?? p.description,
    highlights: p.highlights ?? [],
    tech: p.tech ?? [],
    categories: p.categories ?? [],
    status: product?.status ?? p.status ?? null,
    start: p.start ?? null,
    links: {
      store: store?.url ?? null,
      installer: store ? storeInstaller(store.product_id) : null,
      price: store?.price ?? null,
      releases: product?.links?.releases ?? p.links?.releases ?? null,
      repo: product?.links?.repo ?? p.links?.repo ?? null,
      live: product?.links?.live ?? p.links?.live ?? null,
    },
  };
}

/** The studio's public work: Store products first, then the newest. */
export const projects = (projectsJson?.items ?? [])
  .filter((p) => p.owner === ORG_ID)
  .map(toProject)
  .sort((a, b) => Number(!!b.links.store) - Number(!!a.links.store) || String(b.start).localeCompare(String(a.start)));

export const getProject = (slug) => projects.find((p) => p.slug === slug);
