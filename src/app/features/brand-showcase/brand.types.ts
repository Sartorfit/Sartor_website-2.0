 
export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  description: string;
  website?: string;
}

export interface BrandImage {
  id: string;
  url: string;
  brandId: string;
  brandName: string;
  brandSlug: string;
}