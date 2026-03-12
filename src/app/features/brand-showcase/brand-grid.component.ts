 
import { BaseComponent } from '../../core/base/base.component';
import { BrandService } from './brand.service';
import './brand-showcase.component.scss';

export class BrandShowcaseComponent extends BaseComponent {
  private brandService: BrandService;
  private memberItems: HTMLElement[] = [];
  private rotationInterval: number = 3000;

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

    // Initialize member items
    this.memberItems = Array.from(this.element.querySelectorAll('.member-item'));
    
    // Load and rotate brand images
    await this.loadBrandImages();

    return this.element;
  }

  private async loadBrandImages(): Promise<void> {
    try {
      const images = await this.brandService.getBrandImages();
      this.startImageRotation(images);
    } catch (error) {
      console.error('Failed to load brand images:', error);
    }
  }

  private startImageRotation(images: string[]): void {
    if (images.length === 0) return;

    let currentIndex = 0;
    this.memberItems.forEach(item => {
      const updateImage = () => {
        item.style.backgroundImage = `url(${images[currentIndex]})`;
        currentIndex = (currentIndex + 1) % images.length;
        setTimeout(updateImage, this.rotationInterval);
      };
      updateImage();
    });
  }
}