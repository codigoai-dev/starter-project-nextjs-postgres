import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Welcome page for a bare project. To make a real home page, delete this file and welcome.html.
export async function GET() {
  const html = await readFile(join(process.cwd(), 'welcome.html'), 'utf8');
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
