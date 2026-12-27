/**
 * Centralized brand and social configuration.
 * No environment variables, backend services, or API keys required.
 */
export const siteConfig = {
  name: 'ottopus',
  tagline: 'One intent. Every wallet. You still sign.',
  social: {
    xUrl: 'https://x.com/Ottopusfun',
    inkchainXUrl: 'https://x.com/inkonchain',
  },
};

export function hasXLink(): boolean {
  return Boolean(siteConfig.social.xUrl && /^https?:\/\//i.test(siteConfig.social.xUrl));
}

export function hasInkchainXLink(): boolean {
  return Boolean(
    siteConfig.social.inkchainXUrl && /^https?:\/\//i.test(siteConfig.social.inkchainXUrl)
  );
}
