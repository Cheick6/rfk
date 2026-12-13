const DEFAULT_SITE_URL = 'https://rkh-industry.fr';

/** URL canonique du site, sans barre oblique finale. */
export const SITE_URL = (process.env.EXPO_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/+$/, '');

export function absoluteUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
