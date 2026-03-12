export interface Magazine {
  id: string;
  title: string;
  edition: string;
  coverImage: string;
  pdfUrl: string;
  description: string;
  publishDate: string;
  shelfType: 'wood' | 'glass' | 'metal';
  pages?: number;
  featured?: boolean;
}

export interface Shelf {
  type: 'wood' | 'glass' | 'metal';
  title: string;
  magazines: Magazine[];
  position: 'top' | 'middle' | 'bottom';
}