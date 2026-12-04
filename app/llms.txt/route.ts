import { residenceCareIndexEntry } from '@/lib/residence-care';
import { docsLlms } from '@/lib/source';

export const revalidate = false;

/** Every help article by category, then the Residence Care page, which is not an MDX article. */
export async function GET() {
  const articles = await (await docsLlms.serve('/llms.txt'))!.text();
  return new Response(`${articles.trimEnd()}\n${residenceCareIndexEntry()}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
