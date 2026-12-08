import { BaseComponent } from '../../core/base/base.component';
import { BrandService } from './brand.service';
import './brand-showcase.component.scss';

interface BrandTile {
  name: string;
  tagline: string;
  image: string;
  url: string;
}

export class BrandShowcaseComponent extends BaseComponent {
  private brandService: BrandService;
  private images: string[] = [];

  // Placeholder brands shown until real ones publish. Image indexes map onto
  // the local /gallery/img/member/ set.
  private readonly placeholders: BrandTile[] = [
    { name: 'Gunio', tagline: 'Summer 2025', image: '', url: 'https://gunio.sartor.io' },
    { name: 'AfroChic', tagline: 'Heritage Collection', image: '', url: '' },
    { name: 'UrbanKente', tagline: 'Street Style', image: '', url: '' },
    { name: 'Sankofa', tagline: 'Timeless', image: '', url: '' },
    { name: 'Kwame', tagline: 'Luxury Edit', image: '', url: 'https://kwame.sartor.io' },
    { name: 'Atelier No.6', tagline: 'Made to Measure', image: '', url: '' }
  ];

  constructor() {
    super('section', 'member-section spad ap-member brand-marquee-section');
    this.brandService = BrandService.getInstance();
  }

  async render(): Promise<HTMLElement> {
    this.images = await this.brandService.getBrandImages();
    const tiles = this.buildTiles();

    this.element.innerHTML = `
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <div class="section-title">
              <span>Sartor Exclusive Brands</span>
              <h2>Crafted by Independent Makers</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="brand-marquee" data-marquee>
        <div class="brand-marquee-track">
          ${this.renderTrack(tiles)}
          ${this.renderTrack(tiles)}
        </div>
      </div>
    `;

    return this.element;
  }

  private buildTiles(): BrandTile[] {
    return this.placeholders.map((p, i) => ({
      ...p,
      image: this.images.length ? this.images[i % this.images.length] : ''
    }));
  }

  private renderTrack(tiles: BrandTile[]): string {
    return tiles.map(t => {
      const inner = `
        <div class="brand-card" style="${t.image ? `background-image:url('${t.image}')` : ''}">
          <div class="brand-card-overlay">
            <h3 class="brand-card-name">${t.name}</h3>
            <span class="brand-card-tag">${t.tagline}</span>
            ${t.url ? '<span class="brand-card-cta">Visit Store</span>' : ''}
          </div>
        </div>`;
      return t.url
        ? `<a class="brand-tile" href="${t.url}" target="_blank" rel="noopener noreferrer">${inner}</a>`
        : `<div class="brand-tile">${inner}</div>`;
    }).join('');
  }
}
