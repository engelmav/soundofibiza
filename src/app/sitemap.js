import { SITE_ORIGIN } from '../lib/business';

export default function sitemap() {
  return [
    {
      url: `${SITE_ORIGIN}/`,
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${SITE_ORIGIN}/speaker-and-microphone-rental`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_ORIGIN}/audio-rental-new-brunswick-nj`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_ORIGIN}/wedding-sound-system-rental`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_ORIGIN}/how-to-use-our-subwoofer`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];
}
