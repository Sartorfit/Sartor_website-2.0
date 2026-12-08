import { BaseComponent } from '../../core/base/base.component';
import { MagazineService } from './magazine.service';
import { Magazine } from './magazine.types';
import './magazine.page.scss';

export class MagazinePage extends BaseComponent {
  private service: MagazineService;
  private magazines: Magazine[] = [];

  constructor() {
    super('div', 'magazine-page');
    this.service = MagazineService.getInstance();

    this.magazines = this.service.getMagazinesByShelf('wood')
      .concat(this.service.getMagazinesByShelf('glass'))
      .concat(this.service.getMagazinesByShelf('metal'));
  }

  render(): HTMLElement {
    const woodMagazines = this.service.getMagazinesByShelf('wood');
    const glassMagazines = this.service.getMagazinesByShelf('glass');
    const metalMagazines = this.service.getMagazinesByShelf('metal');

    this.element.innerHTML = `
      <!-- Breadcrumb -->
      <section class="breadcrumb-section">
        <div class="container">
          <div class="row">
            <div class="col-lg-6 col-md-6">
              <div class="breadcrumb-option">
                <a href="/">Home</a>
                <span>Magazine</span>
              </div>
            </div>
            <div class="col-lg-6 col-md-6 text-right">
              <div class="breadcrumb-text">
                <h3>Magazine</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Shelf Section -->
      <section class="shelf-section spad">
        <div class="container">
          <div class="row">
            <div class="col-lg-12">
              <div class="section-title">
                <h2>Our Magazine Collection</h2>
                <p>Browse our curated selection of fashion magazines displayed on our virtual shelves</p>
              </div>
            </div>
          </div>

          <!-- Wood Shelf -->
          <div class="shelf-container wood-shelf">
            <div class="shelf-header">
              <h3>Latest Editions</h3>
            </div>
            <div class="shelf">
              ${woodMagazines.map(mag => this.renderMagazineItem(mag)).join('')}
              <div class="shelf-board"></div>
              <div class="shelf-bracket left"></div>
              <div class="shelf-bracket right"></div>
            </div>
          </div>

          <!-- Glass Shelf -->
          <div class="shelf-container glass-shelf">
            <div class="shelf-header">
              <h3>Featured Issues</h3>
            </div>
            <div class="shelf">
              ${glassMagazines.map(mag => this.renderMagazineItem(mag)).join('')}
              <div class="shelf-board"></div>
              <div class="shelf-bracket left"></div>
              <div class="shelf-bracket right"></div>
            </div>
          </div>

          <!-- Metal Shelf -->
          <div class="shelf-container metal-shelf">
            <div class="shelf-header">
              <h3>Archive Collection</h3>
            </div>
            <div class="shelf">
              ${metalMagazines.map(mag => this.renderMagazineItem(mag)).join('')}
              <div class="shelf-board"></div>
              <div class="shelf-bracket left"></div>
              <div class="shelf-bracket right"></div>
            </div>
          </div>
        </div>
      </section>
    `;

    return this.element;
  }

  private renderMagazineItem(magazine: Magazine): string {
    const hasCover = Boolean(magazine.coverImage);
    return `
      <div class="magazine-item" data-id="${magazine.id}">
        <a href="/magazine/${magazine.id}" class="magazine-cover-link" aria-label="Open ${magazine.title}">
          <div class="magazine-cover ${hasCover ? '' : 'placeholder'}">
            ${hasCover
              ? `<img src="${magazine.coverImage}" alt="${magazine.title}">`
              : `<div class="placeholder-title">${magazine.title}</div>`}
            <div class="magazine-overlay">
              <div class="magazine-title">${magazine.title}</div>
              <div class="magazine-edition">${magazine.edition}</div>
            </div>
          </div>
        </a>
      </div>
    `;
  }
}
