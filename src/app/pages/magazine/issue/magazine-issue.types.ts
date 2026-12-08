export type SectionKind =
  | 'hero'
  | 'text'
  | 'image_gallery'
  | 'video'
  | 'quote'
  | 'product_spotlight'
  | 'brand_profile';

export interface MagazineSectionProduct {
  id: number;
  name: string;
  price: number;
  brand: string;
  image_url: string;
}

export interface MagazineSectionBrand {
  id: string;
  name: string;
  tagline: string;
  location: string;
  country: string;
  website_url: string;
  instagram: string;
  showcase_video_url: string;
  tenant_host: string;
  listing_count: number;
}

export interface MagazineSection {
  id: number;
  kind: SectionKind;
  title: string;
  subtitle: string;
  body: string;
  image_url: string;
  video_url: string;
  background_color: string;
  text_alignment: 'left' | 'center' | 'right';
  is_full_bleed: boolean;
  gallery?: string[];
  quote_text?: string;
  quote_attribution?: string;
  products?: MagazineSectionProduct[];
  brand?: MagazineSectionBrand;
}

export interface MagazineIssueDetail {
  id: number;
  slug: string;
  title: string;
  edition: string;
  tagline: string;
  description: string;
  cover_image_url: string;
  hero_video_url: string;
  publish_date: string;
  is_featured: boolean;
  section_count: number;
  sections: MagazineSection[];
}
