/*
 * Kakuro Revisited. GPL-3.0-or-later; see LICENSE.
 * Every outbound link the side panel shows. No network request is made from here.
 */

export const LINKS = {
  /** Held until a Kakuro Revisited iOS listing exists. The footer hides the link while empty. */
  ios: '',
  android: 'https://play.google.com/store/apps/details?id=com.revisitedlabs.kakuro',
  site: 'https://revisitedlabs.com/',
  website: 'https://kakurorevisited.com/',
} as const;
