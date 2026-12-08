export interface ShowroomImage {
  id: string;
  url: string;
  brandId: string;
  brandName: string;
  brandSlug: string;
  collection?: string;
  price?: number;
  storeUrl?: string;
  instagram?: string;
  likes: number;
  shares: number;
  views: number;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
}