import { MagazineIssueDetail, MagazineSection } from './magazine-issue.types';

const API_BASE = '/lola365/api/sartor/magazine';

interface ShelfMagazineSeed {
  slug: string;
  title: string;
  edition: string;
  tagline: string;
  description: string;
  coverImage: string;
}

const SHELF_SEEDS: ShelfMagazineSeed[] = [
  {
    slug: 'rose-edition',
    title: 'ROSE EDITION',
    edition: 'Spring/Summer 2025',
    tagline: 'Craftsmanship, made to measure',
    description: 'A celebration of made-to-measure fashion, as envisioned through Sartor\'s innovative lens. This inaugural issue unfolds stories of artistry, craftsmanship, and timeless style.',
    coverImage: '/magazine/images/covers/rose-edition.png',
  },
  {
    slug: 'heritage-issue',
    title: 'HERITAGE ISSUE',
    edition: 'Winter 2024',
    tagline: 'Where the past shapes the future',
    description: 'Exploring the heritage of the tailoring tradition in modern fashion. From classic bespoke craftsmanship to contemporary designs, discover how the past influences the future of made-to-measure.',
    coverImage: '',
  },
  {
    slug: 'street-style',
    title: 'STREET STYLE',
    edition: 'Fall 2024',
    tagline: 'Urban fashion meets made-to-measure tailoring',
    description: 'A deep dive into how street culture is being transformed by independent designers across the country.',
    coverImage: '',
  },
  {
    slug: 'luxury-edit',
    title: 'LUXURY EDIT',
    edition: 'Summer 2024',
    tagline: 'The finest in made-to-measure luxury',
    description: 'From bespoke suits to exclusive accessories, discover the brands redefining luxury.',
    coverImage: '',
  },
  {
    slug: 'emerging-designers',
    title: 'EMERGING DESIGNERS',
    edition: 'Spring 2024',
    tagline: 'The next generation',
    description: 'Spotlight on the next generation of made-to-measure fashion designers. Meet the visionaries shaping the future of the industry.',
    coverImage: '',
  },
  {
    slug: 'sustainable-fashion',
    title: 'SUSTAINABLE FASHION',
    edition: 'Winter 2023',
    tagline: 'Innovation meets responsibility',
    description: 'How independent designers are leading the charge in sustainable and ethical fashion.',
    coverImage: '',
  },
  {
    slug: 'future-of-fashion',
    title: 'FUTURE OF FASHION',
    edition: 'Fall 2023',
    tagline: 'Where technology meets craftsmanship',
    description: 'Explore the intersection of technology and craftsmanship through the lens of visionary designers.',
    coverImage: '',
  },
];

function buildSections(seed: ShelfMagazineSeed): MagazineSection[] {
  return [
    {
      id: 1,
      kind: 'text',
      title: 'The Story',
      subtitle: seed.edition,
      body: `<p>${seed.description}</p><p>This issue explores the makers, materials, and methods behind today's finest made-to-measure garments, from hand-cut patterns to final fitting.</p>`,
      image_url: '',
      video_url: '',
      background_color: '',
      text_alignment: 'left',
      is_full_bleed: false,
    },
    {
      id: 2,
      kind: 'quote',
      title: '',
      subtitle: '',
      body: '',
      image_url: '',
      video_url: '',
      background_color: '',
      text_alignment: 'center',
      is_full_bleed: false,
      quote_text: 'True style is not bought off the rack. It is built, one stitch at a time.',
      quote_attribution: 'Sartor Editorial',
    },
    {
      id: 3,
      kind: 'text',
      title: 'The Craft',
      subtitle: 'Inside the atelier',
      body: '<p>Every piece in this issue is the product of a working relationship between designer and client. Measurements are taken, fabrics chosen, silhouettes drafted, then refined across multiple fittings until the garment feels like a second skin.</p><p>This is fashion as it was meant to be: personal, deliberate, and built to last.</p>',
      image_url: '',
      video_url: '',
      background_color: '',
      text_alignment: 'left',
      is_full_bleed: false,
    },
  ];
}

function buildMockIssue(seed: ShelfMagazineSeed): MagazineIssueDetail {
  const sections = buildSections(seed);
  return {
    id: 0,
    slug: seed.slug,
    title: seed.title,
    edition: seed.edition,
    tagline: seed.tagline,
    description: seed.description,
    cover_image_url: seed.coverImage,
    hero_video_url: '',
    publish_date: '',
    is_featured: seed.slug === 'rose-edition',
    section_count: sections.length,
    sections,
  };
}

export async function fetchMagazineIssue(slug: string): Promise<MagazineIssueDetail> {
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(slug)}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      throw new Error(`Magazine issue not found (${res.status})`);
    }
    return res.json();
  } catch (err) {
    // Dev fallback: build mock issue from shelf data when backend is unreachable
    const seed = SHELF_SEEDS.find(s => s.slug === slug);
    if (seed) {
      return buildMockIssue(seed);
    }
    throw err;
  }
}
