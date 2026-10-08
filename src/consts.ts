export const SITE = {
  name: 'geniussalt.com',
  title: 'geniussalt.com | Premium Domain for Sale | Genius Salt',
  description:
    'Buy geniussalt.com, a premium .com domain for sale. A memorable, brandable name for AI, wellness, education, creativity, and peak-performance ventures. Request acquisition terms today.',
  url: 'https://geniussalt.com/',
  locale: 'en_US',
  acquisitionEmail: 'sales@desertrich.com',
  updated: '2026-06-23',
} as const;

export const ACQUISITION_MAILTO = `mailto:${SITE.acquisitionEmail}?subject=${encodeURIComponent(
  `${SITE.name} — Domain Acquisition Inquiry`,
)}&body=${encodeURIComponent(
  'Hello,\n\nI am interested in acquiring geniussalt.com. Please share availability, terms, and next steps.\n\n— ',
)}`;
