import { BaseComponent } from '../../core/base/base.component';
import { FlipCardComponent } from './flip-card.component';
import { CardData } from './card.types';
import { CardDeckService } from './card-deck.service';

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
  }

  private createCards(): void {
    const cardCount = this.service.getCardCount();
    
    const brands = [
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