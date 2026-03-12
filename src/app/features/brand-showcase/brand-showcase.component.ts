import { BaseComponent } from '../../core/base/base.component';
import { BrandService } from './brand.service';
import './brand-showcase.component.scss';

export class BrandShowcaseComponent extends BaseComponent {
  private brandService: BrandService;
  private memberItems: HTMLElement[] = [];
  private rotationInterval: number = 3000;
  private intervalId: number | null = null;

  constructor() {
    super('section', 'member-section spad ap-member');
    this.brandService = BrandService.getInstance();
  }

  async render(): Promise<HTMLElement> {
    this.element.innerHTML = `
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <div class="section-title">
              <span>Sartor Exclusive Brands</span>
              <h2>Sartor Exclusive Brands</h2>
            </div>
          </div>
        </div>
        <div class="row">
          ${[1,2,3,4,5,6].map(i => `
            <div class="col-lg-4 col-md-6">
              <div class="member-item" id="member-${i}"></div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    this.memberItems = Array.from(this.element.querySelectorAll('.member-item'));
    await this.loadBrandImages();

    return this.element;
  }

  private async loadBrandImages(): Promise<void> {
    try {
      const images = await this.brandService.getBrandImages();
      this.startImageRotation(images);
    } catch (error) {
      console.error('Failed to load brand images:', error);
      // Use fallback images with placeholders
      const fallbackImages = [
        'https://via.placeholder.com/435x435/e2502c/ffffff?text=Brand+1',
        'https://via.placeholder.com/435x435/333333/e2502c?text=Brand+2',
        'https://via.placeholder.com/435x435/e2502c/ffffff?text=Brand+3',
        'https://via.placeholder.com/435x435/333333/e2502c?text=Brand+4',
        'https://via.placeholder.com/435x435/e2502c/ffffff?text=Brand+5',
        'https://via.placeholder.com/435x435/333333/e2502c?text=Brand+6'
      ];
      this.startImageRotation(fallbackImages);
    }
  }

  private startImageRotation(images: string[]): void {
    if (images.length === 0 || this.memberItems.length === 0) return;

    // Set initial images
    this.memberItems.forEach((item, index) => {
      item.style.backgroundImage = `url(${images[index % images.length]})`;
      item.style.backgroundSize = 'cover';
      item.style.backgroundPosition = 'center';
      item.style.transition = 'background-image 1s ease-in-out';
    });

    // Rotate all images together every 3 seconds
    let currentOffset = 0;
    this.intervalId = window.setInterval(() => {
      currentOffset = (currentOffset + 1) % images.length;
      
      this.memberItems.forEach((item, index) => {
        const imageIndex = (index + currentOffset) % images.length;
        item.style.backgroundImage = `url(${images[imageIndex]})`;
      });
    }, this.rotationInterval);
  }

  destroy(): void {
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
    }
    super.destroy();
  }
}