export interface SocialLinks {
  instagram?: string;
  twitter?: string;
  facebook?: string;
  pinterest?: string;
  tiktok?: string;
  website?: string;
}

export interface CardData {
  id: string;
  frontImage: string;
  backImage: string;
  brandName: string;
  brandSlug: string;
  brandLogo?: string;
  brandDescription?: string;
  collection?: string;
  social?: SocialLinks; // New social media field
}