import { residenceCareAndroidUrl, siteUrl } from './shared';

/**
 * The Residence Care page's words, kept in one place so the page, `/llms.txt`,
 * `/residence-care.md` and `/llms-full.txt` never drift apart. Kit reads the
 * Markdown to answer "where do tenants get the app?".
 */
export const residenceCare = {
  path: '/residence-care',
  title: 'Residence Care',
  heading: 'Get the Residence Care app',
  description:
    'Get the Residence Care app to see your bills, send proof of payment and report repairs from your phone.',
  intro:
    'Residence Care is the app for tenants. See your bills, send proof of payment and report repairs from your phone.',
  signIn:
    'Set your password from the invite in your email first, then sign in to the app with that email. No invite yet? Ask your property office.',
  /** Section ids on the page, so a citation lands on the right part of it. */
  ids: { download: 'download', signIn: 'sign-in' },
} as const;

const pageUrl = new URL(residenceCare.path, siteUrl).href;

/** The category and entry `/llms.txt` lists the app under, after the help articles. */
export function residenceCareIndexEntry(): string {
  return [
    '- Apps: The Leaseting apps for tenants.',
    `  - [${residenceCare.title}](${pageUrl}.md): ${residenceCare.description}`,
  ].join('\n');
}

/** The page as Markdown, in the same shape as every article's `.md`. */
export function residenceCareMarkdown(): string {
  return `# ${residenceCare.title}

URL: ${pageUrl}

> ${residenceCare.description}

${residenceCare.intro}

## Download [#${residenceCare.ids.download}]

Tenants download Residence Care from this page. On Android, tap Download for Android: [Download for Android](${residenceCareAndroidUrl}). The iPhone app is coming soon.

## Sign in [#${residenceCare.ids.signIn}]

${residenceCare.signIn}
`;
}
