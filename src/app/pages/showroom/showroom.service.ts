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

  // This will be replaced with actual Azure fetch later
  async refreshFromAzure(): Promise<void> {
    // Future implementation
    console.log('Will fetch from Azure Blob Storage');
  }
}