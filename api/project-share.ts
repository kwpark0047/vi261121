import { renderProjectShareHtml } from '../src/lib/projectShareMetadata.js';

export async function GET(request: Request): Promise<Response> {
  const requestUrl = new URL(request.url);
  const routeSlug = /^\/share\/([a-z0-9-]{2,100})\/?$/.exec(requestUrl.pathname)?.[1];
  const slug = requestUrl.searchParams.get('project') ?? routeSlug ?? '';
  if (!/^[a-z0-9-]{2,100}$/.test(slug)) {
    return new Response('Project not found', { status: 404 });
  }

  requestUrl.searchParams.set('project', slug);
  const projectPath = `/?tab=discover&project=${slug}`;
  const template = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>W-Vibe</title>
  <meta name="robots" content="noindex" />
</head>
<body>
  <p><a href="${projectPath.replace('&', '&amp;')}">W-Vibe 프로젝트 열기 / Open project</a></p>
  <script>window.location.replace(${JSON.stringify(projectPath)});</script>
</body>
</html>`;
  const html = await renderProjectShareHtml(template, requestUrl);
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

export async function HEAD(request: Request): Promise<Response> {
  const response = await GET(request);
  return new Response(null, { status: response.status, headers: response.headers });
}
