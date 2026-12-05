import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { renderProjectShareHtml } from '../src/lib/projectShareMetadata';

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const template = await readFile(path.join(process.cwd(), 'dist', 'index.html'), 'utf8');
  const html = await renderProjectShareHtml(template, new URL(request.url));
  return new Response(request.method === 'HEAD' ? null : html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
