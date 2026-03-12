import { BaseComponent } from '../../core/base/base.component';
import { MagazineService } from './magazine.service';
import { Magazine } from './magazine.types';
import './magazine.page.scss';

export class MagazinePage extends BaseComponent {
  private service: MagazineService;
  private magazines: Magazine[] = [];
  private selectedMagazine: Magazine | null = null;

  constructor() {
    super('div', 'magazine-page');
    this.service = MagazineService.getInstance();

    this.magazines = this.service.getMagazinesByShelf('wood')
      .concat(this.service.getMagazinesByShelf('glass'))
      .concat(this.service.getMagazinesByShelf('metal'));

    (window as any).magazinePage = this;
  }

  render(): HTMLElement {
    const woodMagazines = this.service.getMagazinesByShelf('wood');
    const glassMagazines = this.service.getMagazinesByShelf('glass');
    const metalMagazines = this.service.getMagazinesByShelf('metal');

    this.element.innerHTML = `
      <!-- Magazine Modal -->
      <div id="magazineModal" class="magazine-modal" style="display: none;">
        <div class="modal-overlay" id="modalOverlay"></div>
        <div class="modal-container">
          <span class="close-modal" id="closeModal">&times;</span>
          <div class="modal-content" id="modalContent"></div>
        </div>
      </div>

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

      <!-- Bookshelf Gallery -->
      <section class="bookshelf-gallery">
        <div class="container">
          <!-- Wood Shelf (Top) -->
          <div class="bookshelf wood-shelf">
            <h3 class="shelf-label">Latest Editions</h3>
            <div class="covers">
              ${woodMagazines.map(mag => `
                <div class="thumb" data-magazine-id="${mag.id}">
                  <img src="${mag.coverImage}" alt="${mag.title}"
                  onerror="this.src='https://placehold.co/120x160/e2502c/white?text=${mag.title}'">
                </div>
              `).join('')}
            </div>
            <img class="shelf-img" src="/magazine/images/shelves/shelf_wood.png" alt="Wood Shelf"
                 onerror="this.style.display='none'; this.parentElement.style.background='#8B4513'; this.parentElement.style.padding='20px';">
          </div>

          <!-- Glass Shelf (Middle) -->
          <div class="bookshelf glass-shelf">
            <h3 class="shelf-label">Featured Issues</h3>
            <div class="covers">
              ${glassMagazines.map(mag => `
                <div class="thumb" data-magazine-id="${mag.id}">
                  <img src="${mag.coverImage}" alt="${mag.title}"
                  onerror="this.src='https://placehold.co/120x160/e2502c/white?text=${mag.title}'">
                </div>
              `).join('')}
            </div>
            <img class="shelf-img" src="/magazine/images/shelves/shelf_glass.png" alt="Glass Shelf"
                 onerror="this.style.display='none'; this.parentElement.style.background='#87CEEB'; this.parentElement.style.padding='20px';">
          </div>

          <!-- Metal Shelf (Bottom) -->
          <div class="bookshelf metal-shelf">
            <h3 class="shelf-label">Archive</h3>
            <div class="covers">
              ${metalMagazines.map(mag => `
                <div class="thumb" data-magazine-id="${mag.id}">
                  <img src="${mag.coverImage}" alt="${mag.title}"
                  onerror="this.src='https://placehold.co/120x160/e2502c/white?text=${mag.title}'">
                </div>
              `).join('')}
            </div>
            <img class="shelf-img" src="/magazine/images/shelves/shelf_metal.png" alt="Metal Shelf"
                 onerror="this.style.display='none'; this.parentElement.style.background='#C0C0C0'; this.parentElement.style.padding='20px';">
          </div>
        </div>
      </section>
    `;

    this.setupEventListeners();
    this.setupModalHandlers();
    return this.element;
  }

  private setupEventListeners(): void {
    console.log("📡 Delegated click system ready");

    this.element.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      const thumb = target.closest(".thumb") as HTMLElement;

      if (!thumb) return;

      const id = thumb.getAttribute("data-magazine-id");
      console.log("🎯 Magazine clicked:", id);

      if (!id) return;

      const magazine = this.service.getMagazineById(id);

      if (!magazine) {
        console.warn("Magazine not found:", id);
        return;
      }

      this.openMagazineDescription(magazine);
    });
  }

  private setupModalHandlers(): void {
    const modal = document.getElementById('magazineModal');
    const closeBtn = document.getElementById('closeModal');
    const overlay = document.getElementById('modalOverlay');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeModal());
    }

    if (overlay) {
      overlay.addEventListener('click', () => this.closeModal());
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = document.getElementById('magazineModal');
        if (modal && modal.style.display === 'flex') {
          this.closeModal();
        }
      }
    });
  }

  private openMagazineDescription(mag: Magazine): void {
    console.log('📖 OPENING MODAL FOR:', mag.title);
    
    const modal = document.getElementById('magazineModal');
    const modalContent = document.getElementById('modalContent');

    if (!modal || !modalContent) {
      console.error("❌ Modal elements missing");
      return;
    }

    this.selectedMagazine = mag;

    // Set the content
    modalContent.innerHTML = this.renderMagazineDescription(mag);

    // FORCE the modal to show with inline styles
    modal.style.cssText = `
      display: flex !important;
      opacity: 1 !important;
      visibility: visible !important;
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      width: 100% !important;
      height: 100% !important;
      z-index: 999999 !important;
      align-items: center !important;
      justify-content: center !important;
      background: rgba(0,0,0,0.9) !important;
    `;

    // Also ensure the modal container is visible
    const container = modal.querySelector('.modal-container') as HTMLElement;
    if (container) {
      container.style.cssText = `
        position: relative !important;
        z-index: 1000000 !important;
        background: #222 !important;
        border-radius: 10px !important;
        padding: 30px !important;
        max-width: 900px !important;
        width: 90% !important;
        max-height: 85vh !important;
        overflow-y: auto !important;
        box-shadow: 0 20px 40px rgba(0,0,0,0.4) !important;
      `;
    }

    modal.classList.add('show');
    console.log("✅ Modal forced open with inline styles");
  }

  private closeModal(): void {
    const modal = document.getElementById('magazineModal');
    if (!modal) return;

    modal.classList.remove('show');
    modal.style.display = 'none';
    modal.style.opacity = '0';
    
    console.log("❌ Modal closed");
  }

  private renderMagazineDescription(mag: Magazine): string {
    const date = new Date(mag.publishDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    return `
      <div class="magazine-description-view">
        <div class="row">
          <div class="col-md-5">
            <img src="${mag.coverImage}"
              alt="${mag.title}"
              class="modal-cover"
              onerror="this.src='https://placehold.co/300x400/e2502c/white?text=${mag.title}'">
          </div>
          <div class="col-md-7">
            <h2 class="modal-title">${mag.title}</h2>
            <p class="modal-volume">${mag.edition}</p>
            <p class="modal-date">
              <i class="fa fa-calendar"></i> ${date}
            </p>
            <div class="modal-description">
              <p>${mag.description}</p>
            </div>
            <div class="modal-actions">
              <a href="${mag.pdfUrl}"
                class="btn btn-five"
                target="_blank"
                rel="noopener noreferrer">
                <i class="fa fa-book"></i> Read Now
              </a>
              <a href="${mag.pdfUrl}"
                download
                class="btn btn-three">
                <i class="fa fa-download"></i> Download PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}