import { ShowroomImage, Brand } from './showroom.types';

export class ShowroomService {
  private static instance: ShowroomService;
  private images: ShowroomImage[] = [];
  private brands: Brand[] = [];

  private constructor() {
    this.loadLocalImages();
  }

  static getInstance(): ShowroomService {
    if (!ShowroomService.instance) {
      ShowroomService.instance = new ShowroomService();
    }
    return ShowroomService.instance;
  }

  private loadLocalImages(): void {
    // SARTOR brands only
    this.brands = [
      { id: 'gunio', name: 'Gunio', slug: 'gunio', logo: '/gallery/img/logo.png' },
      { id: 'afrochic', name: 'AfroChic', slug: 'afrochic', logo: '/gallery/img/logo1.png' },
      { id: 'urbankente', name: 'UrbanKente', slug: 'urbankente', logo: '/gallery/img/icon1.png' },
      { id: 'sankofa', name: 'Sankofa', slug: 'sankofa', logo: '/gallery/img/icon3.png' },
      { id: 'kwame', name: 'Kwame', slug: 'kwame', logo: '/gallery/img/icon31.png' },
      { id: 'zuri', name: 'Zuri', slug: 'zuri', logo: '/gallery/img/logo.png' }
    ];

    // Images from your gallery folders
    const galleryImages = [
      // From gallery1 folder
      { url: '/gallery/img/gallery1/image1.jpg', brand: 'gunio', collection: 'Summer 2025' },
      { url: '/gallery/img/gallery1/image2.jpg', brand: 'afrochic', collection: 'Heritage' },
      { url: '/gallery/img/gallery1/image3.jpg', brand: 'urbankente', collection: 'Street' },
      { url: '/gallery/img/gallery1/image4.jpg', brand: 'sankofa', collection: 'Timeless' },
      { url: '/gallery/img/gallery1/image5.jpg', brand: 'kwame', collection: 'Luxury' },
      { url: '/gallery/img/gallery1/image6.jpg', brand: 'zuri', collection: 'Essentials' },
      
      // From main img folder
      { url: '/gallery/img/5.png', brand: 'gunio', collection: 'Summer' },
      { url: '/gallery/img/6.png', brand: 'afrochic', collection: 'Evening' },
      { url: '/gallery/img/banner1.png', brand: 'urbankente', collection: 'Casual' },
      { url: '/gallery/img/banner2.png', brand: 'sankofa', collection: 'Formal' },
      { url: '/gallery/img/banner3.png', brand: 'kwame', collection: 'Accessories' },
      { url: '/gallery/img/BlackandYellow.png', brand: 'zuri', collection: 'Signature' },
      { url: '/gallery/img/Untitled design (3).png', brand: 'gunio', collection: 'Limited' }
    ];

    // Build images array with brand data
    this.images = galleryImages.map((img, index) => {
      const brand = this.brands.find(b => b.id === img.brand)!;
      return {
        id: `img-${index + 1}`,
        url: img.url,
        brandId: brand.id,
        brandName: brand.name,
        brandSlug: brand.slug,
        collection: img.collection,
        likes: Math.floor(Math.random() * 200) + 50,
        shares: Math.floor(Math.random() * 100) + 20,
        views: Math.floor(Math.random() * 1000) + 500
      };
    });
  }

  getImages(): ShowroomImage[] {
    return this.images;
  }

  getBrands(): Brand[] {
    return this.brands;
  }

  incrementLikes(imageId: string): void {
    const image = this.images.find(i => i.id === imageId);
    if (image) image.likes++;
  }

  incrementShares(imageId: string): void {
    const image = this.images.find(i => i.id === imageId);
    if (image) image.shares++;
  }

  /**
   * Try to load looks from the Odoo catalog (published Sartor products).
   * Returns true when the API yielded at least one look; on any failure or
   * empty feed the caller keeps the bundled local gallery.
   */
  async refreshFromOdoo(apiBase: string): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6000);
      const res = await fetch(`${apiBase}/lola365/api/sartor/showroom`, {
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) return false;
      const data = await res.json();
      const looks = (data.looks || []) as any[];
      if (!looks.length) return false;

      this.images = looks.map(look => {
        const brandName: string = look.brand?.name || 'Sartor';
        const slug = (look.brand?.id || brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
        return {
          id: `odoo-${look.id}`,
          url: look.image_url ? apiBase + look.image_url : '',
          brandId: slug,
          brandName,
          brandSlug: slug,
          collection: look.collection || undefined,
          price: typeof look.price === 'number' ? look.price : undefined,
          storeUrl: look.brand?.website_url || undefined,
          instagram: look.brand?.instagram || undefined,
          likes: this.randomCount(50, 500),
          shares: this.randomCount(10, 200),
          views: this.randomCount(100, 2000),
        } as ShowroomImage;
      }).filter(i => i.url);
      return this.images.length > 0;
    } catch {
      return false;
    }
  }

  private randomCount(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // This will be replaced with actual Azure fetch later
  async refreshFromAzure(): Promise<void> {
    // Future implementation
    console.log('Will fetch from Azure Blob Storage');
  }
}