import { articlesMeta, type ArticleMeta } from './articlesMeta';

// Editorial topic clusters based on existing article subjects, not search-volume estimates.
// Keep the browser and the build-time HTML on exactly the same internal links.
const TOPIC_CLUSTERS: readonly (readonly string[])[] = [
  [
    'marital-infidelity-causes-signs-recovery',
    'why-people-cheat',
    'signs-of-cheating-partner',
    'emotional-vs-sexual-infidelity',
    'husband-infidelity-to-wife',
    'wife-infidelity-to-husband',
    'dealing-with-infidelity-shock',
    'rebuilding-trust-after-infidelity',
    'rebuilding-relationship-after-infidelity',
    'infidelity-counseling-qa',
    'phone-online-infidelity-counseling',
    'free-infidelity-phone-counseling',
    'infidelity-counseling-mashhad',
  ],
  [
    'anger-management-in-marriage',
    'managing-spouse-anger-arguments',
    'safe-communication-in-relationships',
    'family-interference-boundaries',
    'cultural-class-differences-marriage',
    'jealousy-and-trust-issues',
  ],
  [
    'attachment-style-in-marriage',
    'five-love-languages',
    'emotional-distance-in-marriage',
    'emotional-divorce',
    'emotional-divorce-men-vs-women',
    'silent-divorce-emotional-separation',
  ],
  [
    'deciding-about-divorce',
    'signs-marriage-is-over-test',
    'consensual-divorce-counseling',
  ],
  [
    'controlling-paranoid-spouse',
    'gaslighting-in-relationships',
    'living-with-narcissistic-spouse',
    'toxic-relationship-signs',
    'how-to-leave-toxic-relationship',
  ],
  [
    'mismatched-libido-couples-therapy',
    'sex-therapy-marital-intimacy',
    'sexual-dysfunction-emotional-divorce',
    'vaginismus-fear-of-intercourse',
  ],
  [
    'what-is-couples-therapy',
    'how-many-sessions-couples-therapy',
    'couples-therapy-approaches-comparison',
    'gottman-couples-therapy',
    'emotionally-focused-therapy-eft',
    'schema-therapy-couples',
    'what-is-clinical-psychology',
  ],
  [
    'engagement-period-conflicts',
    'premarital-counseling-questions',
    'premarital-psychological-tests',
  ],
  [
    'online-couples-therapist',
    'online-psychological-counseling',
    'online-psychologist-selection-guide',
    'psychology-and-counseling-in-english',
    'free-psychological-counseling-tests',
  ],
  [
    'financial-infidelity-in-marriage',
    'psychology-of-money-in-marriage',
  ],
];

const REGIONAL_ARTICLES = new Set([
  'good-couples-therapist-in-tehran',
  'couples-therapy-karaj',
  'couples-therapy-shiraz',
  'couples-therapy-mashhad',
  'couples-therapy-esfahan',
  'couples-therapy-kerman',
  'couples-therapy-tabriz',
  'couples-therapy-ahvaz',
  'couples-therapy-rasht',
]);
const REGIONAL_GUIDES = [
  'online-couples-therapist',
  'what-is-couples-therapy',
  'how-many-sessions-couples-therapy',
];

const bySlug = new Map(articlesMeta.map((article) => [article.slug, article]));

export function getRelatedArticleMeta(slug: string): ArticleMeta[] {
  const current = bySlug.get(slug);
  if (!current) return [];

  if (REGIONAL_ARTICLES.has(slug)) {
    return REGIONAL_GUIDES.flatMap((candidate) => {
      const match = bySlug.get(candidate);
      return match && match.slug !== slug ? [match] : [];
    });
  }

  const cluster = TOPIC_CLUSTERS.find((members) => members.includes(slug));
  // Rotate through the topic so every article can receive links (not just the first three).
  const index = cluster?.indexOf(slug) ?? -1;
  const peers = cluster
    ? [...cluster.slice(index + 1), ...cluster.slice(0, index)]
    : articlesMeta.filter((article) => article.category === current.category).map((article) => article.slug);

  return [...new Set(peers)]
    .filter((candidate) => candidate !== slug)
    .flatMap((candidate) => {
      const match = bySlug.get(candidate);
      return match ? [match] : [];
    })
    .slice(0, 3);
}
