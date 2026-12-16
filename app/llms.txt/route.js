import fs from 'node:fs';
import path from 'node:path';
import { projects, studio } from '@/data/studio';

export const dynamic = 'force-static';

const BRIEF = path.join(process.cwd(), 'data/knowledge/v1/llms/neural-nexus-studios.md');

/** Plain-text summary for AI assistants (https://llmstxt.org): the knowledge base's studio brief + this site's pages. */
export function GET() {
  if (!fs.existsSync(BRIEF)) throw new Error('knowledge: v1/llms/neural-nexus-studios.md is missing (run npm run knowledge)');
  const site = studio.url.replace(/\/$/, '');
  const lines = [
    fs.readFileSync(BRIEF, 'utf8').trimEnd(),
    '',
    '## This site',
    '',
    `- [About](${site}/about/)`,
    `- [Projects](${site}/projects/)`,
    ...projects.map((p) => `  - [${p.title}](${site}/projects/${p.slug}/): ${p.tagline}`),
    `- [Focus areas](${site}/focus/)`,
    `- [Contact](${site}/contact/): ${studio.email}`,
    `- [NexRemote privacy policy](${site}/nexremote/privacy/) and [terms](${site}/nexremote/terms/)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
