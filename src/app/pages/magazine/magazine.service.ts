import { Magazine, Shelf } from './magazine.types';

export class MagazineService {
  private static instance: MagazineService;
  private magazines: Magazine[] = [];

  private constructor() {
    this.loadMagazines();
  }

  static getInstance(): MagazineService {
    if (!MagazineService.instance) {
      MagazineService.instance = new MagazineService();
    }
    return MagazineService.instance;
  }

  private loadMagazines(): void {
    this.magazines = [
      // Wood shelf (top) - Latest Editions
      {
        id: 'rose-edition',
        title: 'ROSE EDITION',
        edition: 'Spring/Summer 2025',
        coverImage: '/magazine/images/covers/rose-edition.png',
        pdfUrl: '/magazine/pdf/rose-edition.pdf',
        description: 'A celebration of Black-Afro inspired fashion and culture, as envisioned through Sartor\'s innovative lens. This inaugural issue unfolds stories of artistry, heritage, and inclusivity, weaving together narratives of cultural pride with modern sustainability and technology-driven fashion.',
        publishDate: '2025-03-15',
        shelfType: 'wood',
        pages: 48,
        featured: true
      },
      {
        id: 'heritage-issue',
        title: 'HERITAGE ISSUE',
        edition: 'Winter 2024',
        coverImage: '/magazine/images/covers/heritage-issue.png',
        pdfUrl: '/magazine/pdf/heritage.pdf',
        description: 'Exploring the rich tapestry of African heritage in modern fashion. From traditional textiles to contemporary designs, discover how the past influences the future of Black fashion.',
        publishDate: '2024-12-10',
        shelfType: 'wood',
        pages: 52
      },
      
      // Glass shelf (middle) - Featured Issues
      {
        id: 'street-style',
        title: 'STREET STYLE',
        edition: 'Fall 2024',
        coverImage: '/magazine/images/covers/street-style.png',
        pdfUrl: '/magazine/pdf/street-style.pdf',
        description: 'Urban fashion meets African aesthetics. A deep dive into how street culture is being transformed by Black designers across the globe.',
        publishDate: '2024-09-22',
        shelfType: 'glass',
        pages: 44
      },
      {
        id: 'luxury-edit',
        title: 'LUXURY EDIT',
        edition: 'Summer 2024',
        coverImage: '/magazine/images/covers/luxury-edit.png',
        pdfUrl: '/magazine/pdf/luxury.pdf',
        description: 'The finest in Black-owned luxury fashion. From haute couture to exclusive accessories, discover the brands redefining luxury.',
        publishDate: '2024-06-05',
        shelfType: 'glass',
        pages: 56
      },
      
      // Metal shelf (bottom) - Archive
      {
        id: 'emerging-designers',
        title: 'EMERGING DESIGNERS',
        edition: 'Spring 2024',
        coverImage: '/magazine/images/covers/emerging-designers.png',
        pdfUrl: '/magazine/pdf/emerging.pdf',
        description: 'Spotlight on the next generation of Black fashion designers. Meet the visionaries shaping the future of the industry.',
        publishDate: '2024-03-18',
        shelfType: 'metal',
        pages: 38
      },
      {
        id: 'sustainable-fashion',
        title: 'SUSTAINABLE FASHION',
        edition: 'Winter 2023',
        coverImage: '/magazine/images/covers/sustainable-fashion.png',
        pdfUrl: '/magazine/pdf/sustainable.pdf',
        description: 'How Black designers are leading the charge in sustainable and ethical fashion. Innovation meets responsibility.',
        publishDate: '2023-12-02',
        shelfType: 'metal',
        pages: 42
      },
      {
        id: 'afrofuturism',
        title: 'AFROFUTURISM',
        edition: 'Fall 2023',
        coverImage: '/magazine/images/covers/afrofuturism.png',
        pdfUrl: '/magazine/pdf/afrofuturism.pdf',
        description: 'Where fashion meets the future. Explore the Afrofuturist movement through the lens of visionary designers.',
        publishDate: '2023-09-14',
        shelfType: 'metal',
        pages: 46
      }
    ];

    console.log('Magazines loaded:', this.magazines.length);
  }

  getShelves(): Shelf[] {
    const woodMagazines = this.magazines.filter(m => m.shelfType === 'wood');
    const glassMagazines = this.magazines.filter(m => m.shelfType === 'glass');
    const metalMagazines = this.magazines.filter(m => m.shelfType === 'metal');
    
    console.log('Wood shelf magazines:', woodMagazines.length);
    console.log('Glass shelf magazines:', glassMagazines.length);
    console.log('Metal shelf magazines:', metalMagazines.length);
    
    const shelves: Shelf[] = [
      {
        type: 'wood',
        title: 'Latest Editions',
        position: 'top',
        magazines: woodMagazines
      },
      {
        type: 'glass',
        title: 'Featured Issues',
        position: 'middle',
        magazines: glassMagazines
      },
      {
        type: 'metal',
        title: 'Archive',
        position: 'bottom',
        magazines: metalMagazines
      }
    ];
    
    return shelves;
  }

  getMagazineById(id: string): Magazine | undefined {
    return this.magazines.find(m => m.id === id);
  }

  getFeaturedMagazines(): Magazine[] {
    return this.magazines.filter(m => m.featured);
  }

  getMagazinesByShelf(shelfType: 'wood' | 'glass' | 'metal'): Magazine[] {
    return this.magazines.filter(m => m.shelfType === shelfType);
  }

  addMagazine(magazine: Magazine): void {
    this.magazines.push(magazine);
  }

  updateMagazine(id: string, updates: Partial<Magazine>): void {
    const index = this.magazines.findIndex(m => m.id === id);
    if (index !== -1) {
      this.magazines[index] = { ...this.magazines[index], ...updates };
    }
  }

  deleteMagazine(id: string): void {
    this.magazines = this.magazines.filter(m => m.id !== id);
  }
}