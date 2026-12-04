import { residenceCare, residenceCareMarkdown } from '@/lib/residence-care';
import { docsLlms } from '@/lib/source';

export const revalidate = false;
// other paths are 404s, never cached responses
export const dynamicParams = false;

const residenceCareFile = `${residenceCare.path}.md`;

export async function GET(_req: Request, { params }: RouteContext<'/llms.mdx/[...path]'>) {
  const { path } = await params;
  const file = `/${path.join('/')}`;
  if (file === residenceCareFile) {
    return new Response(residenceCareMarkdown(), {
      headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    });
  }
  return (await docsLlms.serve(file)) ?? new Response(null, { status: 404 });
}

export async function generateStaticParams() {
  const params: { path: string[] }[] = [{ path: residenceCareFile.slice(1).split('/') }];
  for (const file of await docsLlms.files()) {
    // `/llms.txt` and `/llms-full.txt` have their own routes
    if (!/^\/llms(-full)?\.txt$/.test(file))
      params.push({ path: decodeURI(file).slice(1).split('/') });
  }
  return params;
}
