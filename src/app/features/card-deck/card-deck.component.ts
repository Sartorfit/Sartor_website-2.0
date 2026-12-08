import { BaseComponent } from '../../core/base/base.component';
import { FlipCardComponent } from './flip-card.component';
import { CardData, SocialLinks } from './card.types';
import { CardDeckService } from './card-deck.service';

interface ShopEntry {
  name: string;
  slug: string;
  collection: string;
  social: SocialLinks;
}

interface SartorShop {
  brand_id: string;
  name: string;
  tagline: string;
  location: string;
  showcase_video_url: string;
  listings: number;
  website_url: string;
  tenant_host: string;
  instagram: string;
}

const PLACEHOLDER_BRANDS: ShopEntry[] = [
  {
    name: 'Gunio',
    slug: 'gunio',
    collection: 'Summer 2025',
    social: {
      instagram: 'https://instagram.com/gunio',
      twitter: 'https://twitter.com/gunio',
      facebook: 'https://facebook.com/gunio',
      pinterest: 'https://pinterest.com/gunio',
      website: 'https://gunio.sartor.io'
    }
  },
  {
    name: 'AfroChic',
    slug: 'afrochic',
    collection: 'Heritage Collection',
    social: {
      instagram: 'https://instagram.com/afrochic',
      twitter: 'https://twitter.com/afrochic',
      tiktok: 'https://tiktok.com/@afrochic'
    }
  },
  {
    name: 'UrbanKente',
    slug: 'urbankente',
    collection: 'Street Style',
    social: {
      instagram: 'https://instagram.com/urbankente',
      pinterest: 'https://pinterest.com/urbankente'
    }
  },
  {
    name: 'Sankofa',
    slug: 'sankofa',
    collection: 'Timeless',
    social: {
      instagram: 'https://instagram.com/sankofa',
      facebook: 'https://facebook.com/sankofa'
    }
  },
  {
    name: 'Kwame',
    slug: 'kwame',
    collection: 'Luxury Edit',
    social: {
      instagram: 'https://instagram.com/kwame',
      twitter: 'https://twitter.com/kwame',
      website: 'https://kwame.sartor.io'
    }
  }
];

export class CardDeckComponent extends BaseComponent {
  private cards: FlipCardComponent[] = [];
  private images: { fashion: string[], logos: string[] } = {
    fashion: [],
    logos: []
  };
  private flipInterval: number = 5000;
  private intervalId: number | null = null;
  private seenImages: Set<string> = new Set();
  private service: CardDeckService;
  private liveShops: ShopEntry[] = [];

  constructor() {
    super('div', 'card-deck-grid');
    this.service = CardDeckService.getInstance();
  }

  async render(): Promise<HTMLElement> {
    this.element.innerHTML = '';
    await this.loadImages();
    this.createCards();
    setTimeout(() => this.startAutoFlip(), 1000);
    this.setupResizeListener();
    return this.element;
  }

  private async loadImages(): Promise<void> {
    this.images.fashion = [
      '/gallery/img/5.png',
      '/gallery/img/6.png',
      '/gallery/img/banner1.png',
      '/gallery/img/banner2.png',
      '/gallery/img/banner3.png',
      '/gallery/img/BlackandYellow.png',
      '/gallery/img/Untitled design (3).png'
    ];
    
    this.images.logos = [
      '/gallery/img/logo.png',
      '/gallery/img/logo1.png',
      '/gallery/img/icon1.png',
      '/gallery/img/icon3.png',
      '/gallery/img/icon31.png'
    ];

    // Fire-and-forget: render placeholders immediately, upgrade to live
    // shops in the background if the endpoint returns any.
    this.loadLiveShops().then(() => {
      if (this.liveShops.length) {
        const container = this.element.querySelector('.card-deck');
        if (container) {
          container.innerHTML = '';
          this.cards = [];
          this.seenImages.clear();
          this.createCards();
        }
      }
    });
  }

  private async loadLiveShops(): Promise<void> {
    try {
      const res = await fetch('/lola365/api/sartor/shops', {
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) return;
      const data = await res.json();
      const shops: SartorShop[] = Array.isArray(data?.shops) ? data.shops : [];
      this.liveShops = shops
        .filter(s => s && s.name)
        .map(s => {
          const website = s.website_url || (s.tenant_host ? `https://${s.tenant_host}` : '');
          const social: SocialLinks = {};
          if (s.instagram) {
            social.instagram = s.instagram.startsWith('http')
              ? s.instagram
              : `https://instagram.com/${s.instagram.replace(/^@/, '')}`;
          }
          if (website) {
            social.website = website.startsWith('http') ? website : `https://${website}`;
          }
          return {
            name: s.name,
            slug: s.brand_id || s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            collection: s.tagline || s.location || '',
            social
          };
        });
    } catch {
      this.liveShops = [];
    }
  }

  private getBrands(cardCount: number): ShopEntry[] {
    const brands: ShopEntry[] = [];
    const seen = new Set<string>();
    for (const shop of this.liveShops) {
      const key = shop.slug || shop.name;
      if (seen.has(key)) continue;
      seen.add(key);
      brands.push(shop);
    }
    for (const ph of PLACEHOLDER_BRANDS) {
      if (brands.length >= cardCount) break;
      if (seen.has(ph.slug)) continue;
      seen.add(ph.slug);
      brands.push(ph);
    }
    return brands.length ? brands : PLACEHOLDER_BRANDS.slice(0, cardCount);
  }

  private createCards(): void {
    const cardCount = this.service.getCardCount();
    const brands = this.getBrands(cardCount);

    for (let i = 0; i < cardCount; i++) {
      const brandIndex = i % brands.length;
      const brand = brands[brandIndex];
      
      const frontImage = this.getRandomFashionImage();
      const backImage = this.images.logos[brandIndex % this.images.logos.length];
      
      const cardData: CardData = {
        id: `card-${i}-${Date.now()}`,
        frontImage: frontImage,
        backImage: backImage,
        brandName: brand.name,
        brandSlug: brand.slug,
        collection: brand.collection,
        social: brand.social
      };
      
      const card = new FlipCardComponent(cardData);
      this.cards.push(card);
      this.element.appendChild(card.render());
    }
  }

  private getRandomFashionImage(): string {
    if (this.images.fashion.length === 0) {
      return 'https://via.placeholder.com/350x500/e2502c/ffffff?text=Fashion';
    }
    
    if (this.seenImages.size >= this.images.fashion.length) {
      this.seenImages.clear();
    }
    
    const available = this.images.fashion.filter(img => !this.seenImages.has(img));
    
    if (available.length === 0) {
      this.seenImages.clear();
      const randomIndex = Math.floor(Math.random() * this.images.fashion.length);
      const selected = this.images.fashion[randomIndex];
      this.seenImages.add(selected);
      return selected;
    }
    
    const randomIndex = Math.floor(Math.random() * available.length);
    const selected = available[randomIndex];
    this.seenImages.add(selected);
    return selected;
  }

  private startAutoFlip(): void {
    if (this.intervalId) window.clearInterval(this.intervalId);
    setTimeout(() => this.flipAllCards(), 500);
    this.intervalId = window.setInterval(() => this.flipAllCards(), this.flipInterval);
  }

  private async flipAllCards(): Promise<void> {
    await Promise.all(this.cards.map(card => card.flip()));
  }

  private setupResizeListener(): void {
    let timeout: number | null = null;
    window.addEventListener('resize', () => {
      if (timeout) clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        const newCount = this.service.getCardCount();
        this.updateRelationVariable();
        if (newCount !== this.cards.length) {
          this.element.innerHTML = '';
          this.cards = [];
          this.createCards();
        }
        timeout = null;
      }, 250);
    });
    this.updateRelationVariable();
  }

  private updateRelationVariable(): void {
    const width = window.innerWidth;
    if (width <= 400) this.element.style.setProperty('--relation', '0.6');
    else if (width <= 600) this.element.style.setProperty('--relation', '0.7');
    else if (width <= 1000) this.element.style.setProperty('--relation', '0.8');
    else this.element.style.setProperty('--relation', '1');
  }

  destroy(): void {
    if (this.intervalId) window.clearInterval(this.intervalId);
    super.destroy();
  }
}