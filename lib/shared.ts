import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Leaseting Docs';
export const siteUrl = 'https://docs.leaseting.com';
/** Articles live at the site root, like `/billing/utility-bills`. */
export const docsRoute = '/';
export const docsImageRoute = '/og/docs';

/** The Android build of Residence Care. Swap it here when a new build is out. */
export const residenceCareAndroidUrl =
  'https://expo.dev/accounts/icarusautomation/projects/residence-care/builds/d9172c37-62bc-4541-9b3a-7c44db2a18b9';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
