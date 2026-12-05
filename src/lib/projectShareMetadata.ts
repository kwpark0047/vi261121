import firebaseConfig from '../../firebase-applet-config.json' with { type: 'json' };
import { CURATED_SEED_PROJECTS, HERO_IMAGE_PATH } from '../data/seedCatalog.js';

const fields = ['name', 'tagline', 'taglineKo', 'thumbnailUrl'] as const;
type Preview = Pick<(typeof CURATED_SEED_PROJECTS)[number], typeof fields[number]>;
type QueryRow = { document?: { fields?: Partial<Record<typeof fields[number], { stringValue?: string }>> } };

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => entities[character]);

async function lookupProject(slug: string): Promise<Preview | undefined> {
  const seed = CURATED_SEED_PROJECTS.find((project) => project.slug === slug);
  const { projectId, firestoreDatabaseId, apiKey } = firebaseConfig;
  const endpoint = new URL(
    `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${firestoreDatabaseId || '(default)'}/documents:runQuery`
  );
  endpoint.searchParams.set('key', apiKey);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(3000),
      body: JSON.stringify({
        structuredQuery: {
          select: { fields: fields.map((fieldPath) => ({ fieldPath })) },
          from: [{ collectionId: 'projects' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'slug' },
              op: 'EQUAL',
              value: { stringValue: slug },
            },
          },
          limit: 1,
        },
      }),
    });
    if (!response.ok) return seed;
    const rows = await response.json() as QueryRow[];
    const data = rows.find((row) => row.document)?.document?.fields;
    if (!data) return seed;
    const name = data.name?.stringValue?.trim();
    if (!name) return seed;
    return {
      name,
      tagline: data.tagline?.stringValue ?? '',
      taglineKo: data.taglineKo?.stringValue ?? '',
      thumbnailUrl: data.thumbnailUrl?.stringValue ?? '',
    };
  } catch {
    return seed;
  }
}

function getImageUrl(thumbnail: string, origin: string): string {
  try {
    const image = new URL(thumbnail.trim() || HERO_IMAGE_PATH, origin);
    if (['https:', 'http:'].includes(image.protocol) && !image.username && !image.password) {
      return image.href;
    }
  } catch {
    // Older catalog entries can contain invalid image URLs.
  }
  return new URL(HERO_IMAGE_PATH, origin).href;
}

export async function renderProjectShareHtml(indexHtml: string, requestUrl: URL): Promise<string> {
  const slug = requestUrl.searchParams.get('project')?.trim();
  if (!slug || !/^[a-z0-9-]{2,100}$/.test(slug)) return indexHtml;
  const project = await lookupProject(slug);
  if (!project) return indexHtml;

  const url = new URL(`/share/${slug}`, requestUrl);
  const descriptionText = project.taglineKo.trim() || project.tagline.trim();
  const title = escapeHtml(descriptionText ? `${project.name} — ${descriptionText}` : project.name);
  const description = escapeHtml(descriptionText);
  const imageUrl = getImageUrl(project.thumbnailUrl, url.origin);
  const image = escapeHtml(imageUrl);
  const canonical = escapeHtml(url.href);
  const metadata = `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:locale" content="ko_KR" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="W-Vibe" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:secure_url" content="${image}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:alt" content="${title}" />
    <meta property="og:url" content="${canonical}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
  `;

  return indexHtml
    .replace(/<title>[^<]*<\/title>/i, '')
    .replace(/<meta\s+(?:name="(?:description|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/gi, '')
    .replace('</head>', () => `${metadata}</head>`);
}
