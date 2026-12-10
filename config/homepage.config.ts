/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["tour","review","museum"],
    guides: ["battlefield","history","guide"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Walk The Ground They Walked',
    heroFallbackDescription: 'Battlefield travel guides, museum reviews and WWI history.',
    heroCtaText: 'Read The Guide',

    featuredEyebrow: 'The Front',
    featuredTitle: 'Featured Guides',

    destinationsEyebrow: 'Visited',
    destinationsTitle: 'Tour & Museum Reviews',
    destinationsSubtitle: 'Tours, museums and memorials, reviewed',

    guidesEyebrow: 'Remember',
    guidesTitle: 'Battlefield Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest History Posts',

    emptyStateTitle: 'Marching Orders Pending',
    emptyStateDescription: 'Battlefield guides are being drafted from the field notes.',

    newsletterTitle: 'Letters From The Front',
    newsletterDescription: 'Battlefield guides and WWI history, monthly',
  },
};
