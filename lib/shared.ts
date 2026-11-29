import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Leaseting Docs';
export const siteUrl = 'https://docs.leaseting.com';
/** Articles live at the site root, like `/billing/utility-bills`. */
export const docsRoute = '/';
export const docsImageRoute = '/og/docs';

/** The Android build of Residence Care. Swap it here when a new build is out. */
export const residenceCareAndroidUrl =
  'https://expo.dev/accounts/icarusautomation/projects/residence-care/builds/dce5953a-0767-4958-8ce8-c83ac8ec843e';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
