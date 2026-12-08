import { BaseComponent } from '../../core/base/base.component';
import { ShowroomService } from './showroom.service';
import { ShowroomImage } from './showroom.types';
import './showroom.page.scss';

/**
 * Showroom as a runway / walkway show.
 * Desktop: a 3D perspective catwalk — looks stand as panels along the runway and the
 * camera glides forward (wheel / drag / arrows / auto-advance). Center-stage look is lit.
 * Mobile: a vertical runway feed — looks walk toward you as you scroll.
 */
export class ShowroomPage extends BaseComponent {
  private service: ShowroomService;
  private images: ShowroomImage[] = [];
  private isMobile = false;
  private currentImageIndex = 0;

  // Runway state
  private trackPos = 0;          // in "steps" (1 step = one look)
  private targetPos = 0;
  private autoTimer: ReturnType<typeof setInterval> | null = null;
  private rafId: number | null = null;
  private panels: HTMLElement[] = [];
  private runwayEl: HTMLElement | null = null;
  private dragStartX = 0;
  private dragging = false;
  private dragMoved = false;

  constructor() {
    super('div', 'showroom-page');
    this.service = ShowroomService.getInstance();
    this.isMobile = window.innerWidth <= 768 || 'ontouchstart' in window;
  }

  async render(): Promise<HTMLElement> {
    // Prefer live looks from Odoo; fall back to the bundled gallery.
    await this.service.refreshFromOdoo('https://admin.lolaguild.com');
    this.images = this.service.getImages();

    this.element.innerHTML = `
      <!-- Gallery Modal -->
      <div id="galleryModal" class="gallery-modal">
        <span id="closeModal">&times;</span>
        <div class="modal-content">
          <img id="galleryModalImg" src="" alt="" />
          <div class="modal-info" id="modalInfo"></div>
          <div class="modal-nav">
            <button id="prevImage" class="modal-nav-btn">←</button>
            <button id="nextImage" class="modal-nav-btn">→</button>
          </div>
        </div>
      </div>

      <!-- Share Modal -->
      <div id="shareModal" class="share-modal">
        <div class="share-content">
          <h3>Share to Social</h3>
          <div class="share-options" id="shareOptions"></div>
          <button id="closeShare" class="close-share">×</button>
        </div>
      </div>

      <!-- Runway hero -->
      <section class="runway-hero">
        <p class="runway-kicker">SARTOR Presents</p>
        <h1 class="runway-title">The Showroom</h1>
        <p class="runway-sub">A walking show of our makers' latest looks</p>
      </section>

      <!-- Runway stage -->
      <section class="runway-stage" id="runwayStage">
        <div class="runway-beam beam-left"></div>
        <div class="runway-beam beam-right"></div>
        <div class="runway-haze"></div>
        <div class="runway-floor"></div>
        <div class="runway-track" id="runwayTrack">
          ${this.images.map((img, i) => this.renderPanel(img, i)).join('')}
        </div>
        <div class="runway-audience" aria-hidden="true"></div>
        <div class="runway-controls">
          <button class="rw-btn" id="rwPrev" aria-label="Previous look">‹</button>
          <button class="rw-btn rw-play" id="rwPlay" aria-label="Pause show">❚❚</button>
          <button class="rw-btn" id="rwNext" aria-label="Next look">›</button>
        </div>
        <p class="runway-hint">Scroll, drag, or use ← → to walk the runway</p>
      </section>
    `;

    setTimeout(() => {
      if (this.isMobile) {
        this.setupMobileRunway();
      } else {
        this.setupDesktopRunway();
      }
      this.setupModal();
      this.setupShareModal();
      this.openDeepLink();
    }, 50);

    return this.element;
  }

  private renderPanel(img: ShowroomImage, i: number): string {
    const side = i % 2 === 0 ? 'left' : 'right';
    return `
      <figure class="runway-panel ${side}" data-index="${i}" data-id="${img.id}">
        <img src="${img.url}" alt="${img.brandName} ${img.collection || ''}" draggable="false" loading="lazy" />
        <figcaption>
          <span class="rp-brand">${img.brandName}</span>
          <span class="rp-collection">${img.collection || 'Latest'}</span>
          ${img.price != null ? `<span class="rp-price">$${img.price.toFixed(2)}</span>` : ''}
        </figcaption>
        <span class="rp-reflection" aria-hidden="true" style="background-image:url('${img.url}')"></span>
      </figure>
    `;
  }

  /* ---------------- Desktop runway ---------------- */

  private setupDesktopRunway(): void {
    this.runwayEl = this.element.querySelector('#runwayTrack');
    if (!this.runwayEl) return;
    this.panels = Array.from(this.runwayEl.querySelectorAll<HTMLElement>('.runway-panel'));

    this.layoutRunway();

    // Controls
    this.element.querySelector('#rwNext')?.addEventListener('click', () => this.stepTo(this.targetPos + 1, true));
    this.element.querySelector('#rwPrev')?.addEventListener('click', () => this.stepTo(this.targetPos - 1, true));
    this.element.querySelector('#rwPlay')?.addEventListener('click', (e) => this.toggleAuto(e.currentTarget as HTMLElement));

    // Wheel = walk
    const stage = this.element.querySelector('#runwayStage') as HTMLElement;
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.stepTo(this.targetPos + (e.deltaY > 0 ? 1 : -1), true);
    }, { passive: false });

    // Drag to walk
    stage.addEventListener('pointerdown', (e) => {
      this.dragging = true; this.dragMoved = false;
      this.dragStartX = e.clientX;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.dragStartX;
      if (Math.abs(dx) > 40) {
        this.dragMoved = true;
        this.stepTo(this.targetPos + (dx < 0 ? 1 : -1), true);
        this.dragStartX = e.clientX;
      }
    });
    stage.addEventListener('pointerup', () => { this.dragging = false; });

    // Keys
    document.addEventListener('keydown', this.onKey);

    // Click a panel to open modal (only if it wasn't a drag)
    this.panels.forEach(p => p.addEventListener('click', () => {
      if (this.dragMoved) return;
      const idx = Number(p.dataset.index);
      if (Math.round(this.targetPos) === idx) this.openModal(p.dataset.id || '');
      else this.stepTo(idx, true);
    }));

    this.startAuto();
    this.animate();
  }

  private onKey = (e: KeyboardEvent): void => {
    if (!document.body.contains(this.element)) return;
    if (e.key === 'ArrowRight') this.stepTo(this.targetPos + 1, true);
    else if (e.key === 'ArrowLeft') this.stepTo(this.targetPos - 1, true);
  };

  private stepTo(pos: number, user: boolean): void {
    const max = this.images.length - 1;
    this.targetPos = Math.max(0, Math.min(max, pos));
    if (user) this.restartAuto();
  }

  private layoutRunway(): void {
    // Position each panel in 3D relative to current track position.
    const SPACING = 1.0;
    this.panels.forEach((panel, i) => {
      const offset = (i - this.trackPos) * SPACING;   // 0 = center stage
      const abs = Math.abs(offset);
      const isCenter = abs < 0.5;

      // Depth + lateral placement
      const z = -abs * 420;                 // push back as it recedes
      const xSide = panel.classList.contains('left') ? -1 : 1;
      const x = isCenter ? 0 : xSide * Math.min(abs * 26, 34); // spread off-center
      const y = abs * 6;                     // slight rise
      const rotY = isCenter ? 0 : -xSide * 38; // angle toward viewer like a catwalk
      const opacity = Math.max(0, 1 - abs * 0.22);
      const scale = Math.max(0.6, 1 - abs * 0.08);

      panel.style.transform =
        `translate(-50%,-50%) translate3d(${x}vw, ${y}px, ${z}px) rotateY(${rotY}deg) scale(${scale})`;
      panel.style.opacity = String(opacity);
      panel.style.zIndex = String(1000 - Math.round(abs * 10));
      panel.classList.toggle('is-center', isCenter);
      panel.style.pointerEvents = abs > 4 ? 'none' : 'auto';
    });
  }

  private animate = (): void => {
    // ease trackPos toward targetPos
    this.trackPos += (this.targetPos - this.trackPos) * 0.08;
    if (Math.abs(this.targetPos - this.trackPos) < 0.001) this.trackPos = this.targetPos;
    this.layoutRunway();
    this.rafId = requestAnimationFrame(this.animate);
  };

  private startAuto(): void {
    this.stopAuto();
    this.autoTimer = setInterval(() => {
      const next = this.targetPos >= this.images.length - 1 ? 0 : this.targetPos + 1;
      this.stepTo(next, false);
    }, 3500);
    const play = this.element.querySelector('#rwPlay');
    if (play) play.textContent = '❚❚';
  }

  private stopAuto(): void {
    if (this.autoTimer) { clearInterval(this.autoTimer); this.autoTimer = null; }
  }

  private restartAuto(): void {
    this.startAuto();
  }

  private toggleAuto(btn: HTMLElement): void {
    if (this.autoTimer) {
      this.stopAuto();
      btn.textContent = '▶';
    } else {
      this.startAuto();
    }
  }

  /* ---------------- Mobile runway ---------------- */

  private setupMobileRunway(): void {
    const stage = this.element.querySelector('#runwayStage') as HTMLElement;
    stage.classList.add('mobile-runway');
    const track = this.element.querySelector('#runwayTrack') as HTMLElement;
    track.classList.add('mobile-track');

    // Fixed venue backdrop that stays behind the feed while you scroll
    stage.insertAdjacentHTML('afterbegin', `
      <div class="mobile-venue" aria-hidden="true">
        <div class="mv-beam"></div>
        <div class="mv-haze"></div>
        <div class="mv-floorline"></div>
      </div>
    `);

    const panels = Array.from(track.querySelectorAll<HTMLElement>('.runway-panel'));
    panels.forEach((p, i) => {
      p.style.transform = '';
      p.style.opacity = '';
      p.style.position = 'relative';
      // "LOOK 04" tag, like a show programme
      p.insertAdjacentHTML('afterbegin',
        `<span class="rp-lookno">Look ${String(i + 1).padStart(2, '0')}</span>`);
    });

    // Looks "walk toward you" as they enter the viewport
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('walk-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    panels.forEach(p => io.observe(p));

    // Front-row seat marker at the head of the feed
    if (panels[0]) {
      panels[0].insertAdjacentHTML('beforebegin', `
        <div class="front-row" aria-hidden="true">
          <span class="fr-line"></span>
          <span class="fr-label">Front Row · Seat 1A</span>
          <span class="fr-line"></span>
        </div>
      `);
    }

    panels.forEach(p => p.addEventListener('click', () => this.openModal(p.dataset.id || '')));

    const controls = this.element.querySelector('.runway-controls') as HTMLElement;
    if (controls) controls.style.display = 'none';
    const hint = this.element.querySelector('.runway-hint') as HTMLElement;
    if (hint) hint.textContent = 'Scroll to walk the runway · tap a look';
  }

  /* ---------------- Modal + Share (unchanged) ---------------- */

  private setupModal(): void {
    const modal = document.getElementById('galleryModal');
    const closeBtn = document.getElementById('closeModal');
    const prevBtn = document.getElementById('prevImage');
    const nextBtn = document.getElementById('nextImage');

    const close = () => {
      if (!modal) return;
      modal.style.opacity = '0';
      setTimeout(() => { modal.style.display = 'none'; }, 200);
      this.startAuto();
    };

    closeBtn?.addEventListener('click', close);
    prevBtn?.addEventListener('click', () => this.navigateModal(-1));
    nextBtn?.addEventListener('click', () => this.navigateModal(1));
    window.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => {
      if (modal?.style.display === 'flex') {
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') this.navigateModal(-1);
        if (e.key === 'ArrowRight') this.navigateModal(1);
      }
    });
  }

  private setupShareModal(): void {
    const shareModal = document.getElementById('shareModal');
    const closeShare = document.getElementById('closeShare');
    const close = () => {
      if (!shareModal) return;
      shareModal.style.opacity = '0';
      setTimeout(() => { shareModal.style.display = 'none'; }, 200);
    };
    closeShare?.addEventListener('click', close);
    window.addEventListener('click', (e) => { if (e.target === shareModal) close(); });
  }

  private openModal(imageId: string): void {
    const index = this.images.findIndex(i => i.id === imageId);
    if (index === -1) return;
    this.stopAuto();
    this.currentImageIndex = index;
    this.updateModalContent();
    const modal = document.getElementById('galleryModal');
    if (modal) {
      modal.style.display = 'flex';
      setTimeout(() => { modal.style.opacity = '1'; }, 10);
    }
  }

  private navigateModal(direction: number): void {
    const newIndex = this.currentImageIndex + direction;
    if (newIndex >= 0 && newIndex < this.images.length) {
      this.currentImageIndex = newIndex;
      this.updateModalContent();
    }
  }

  private updateModalContent(): void {
    const image = this.images[this.currentImageIndex];
    const modalImg = document.getElementById('galleryModalImg') as HTMLImageElement;
    const modalInfo = document.getElementById('modalInfo');
    if (!modalImg || !modalInfo || !image) return;

    modalImg.src = image.url;
    modalInfo.innerHTML = `
      <div class="brand-header">
        <h3>${image.brandName}</h3>
        <span class="collection">${image.collection || 'Latest Collection'}</span>
      </div>
      <div class="stats">
        <span><i class="fa fa-heart"></i> ${image.likes}</span>
        <span><i class="fa fa-share"></i> ${image.shares}</span>
        <span><i class="fa fa-eye"></i> ${image.views}</span>
      </div>
      <div class="action-buttons">
        <button class="action-btn like-btn" data-id="${image.id}"><i class="fa fa-heart"></i> Like</button>
        <button class="action-btn share-btn" data-id="${image.id}"><i class="fa fa-share"></i> Share</button>
        ${image.collection ? `
        <button class="action-btn share-collection-btn" data-id="${image.id}"><i class="fa fa-layer-group"></i> Share This Collection</button>` : ''}
        ${image.storeUrl ? `
        <a href="${image.storeUrl}" class="action-btn" target="_blank" rel="noopener noreferrer">
          <i class="fa fa-store"></i> Visit Store
        </a>` : ''}
        ${image.instagram ? `
        <a href="https://instagram.com/${image.instagram}" class="action-btn" target="_blank" rel="noopener noreferrer">
          <i class="fa fa-instagram"></i> ${image.instagram}
        </a>` : ''}
      </div>
      ${image.price != null ? `<p class="modal-price">$${image.price.toFixed(2)} — made to measure</p>` : ''}
    `;

    modalInfo.querySelector('.like-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.service.incrementLikes(image.id);
      image.likes++;
      (e.currentTarget as HTMLElement).innerHTML = `<i class="fa fa-heart"></i> Liked! (${image.likes})`;
    });
    modalInfo.querySelector('.share-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.openShareModal(image);
    });
    modalInfo.querySelector('.share-collection-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.openShareModal(image, true);
    });
  }

  private openShareModal(image: ShowroomImage, collectionMode = false): void {
    const shareModal = document.getElementById('shareModal');
    const shareOptions = document.getElementById('shareOptions');
    const shareTitle = shareModal?.querySelector('h3');
    if (!shareModal || !shareOptions) return;

    this.service.incrementShares(image.id);
    image.shares++;

    const useCollection = collectionMode && image.collection;
    const collectionParam = useCollection
      ? image.collection!.toLowerCase().replace(/[^a-z0-9]+/g, '-')
      : '';
    const target = useCollection
      ? `collection=${encodeURIComponent(collectionParam)}`
      : `brand=${image.brandSlug}&id=${image.id}`;
    const rawUrl = `${window.location.origin}/showroom?${target}`;
    const rawText = useCollection
      ? `Check out the ${image.collection} collection by ${image.brandName} on SARTOR`
      : `Discover ${image.brandName} on SARTOR`;

    const shareText = encodeURIComponent(rawText);
    const shareUrl = encodeURIComponent(rawUrl);
    const shareImage = encodeURIComponent(
      image.url.startsWith('http') ? image.url : window.location.origin + image.url,
    );

    if (shareTitle) {
      shareTitle.textContent = useCollection
        ? `Share the ${image.collection} collection`
        : 'Share to Social';
    }

    shareOptions.innerHTML = `
      <a href="https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}" target="_blank" rel="noopener noreferrer" class="share-option twitter"><i class="fa fa-twitter"></i> Twitter</a>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener noreferrer" class="share-option facebook"><i class="fa fa-facebook"></i> Facebook</a>
      <a href="https://wa.me/?text=${shareText}%20${shareUrl}" target="_blank" rel="noopener noreferrer" class="share-option whatsapp"><i class="fa fa-whatsapp"></i> WhatsApp</a>
      <a href="https://t.me/share/url?url=${shareUrl}&text=${shareText}" target="_blank" rel="noopener noreferrer" class="share-option telegram"><i class="fa fa-telegram"></i> Telegram</a>
      <a href="https://pinterest.com/pin/create/button/?url=${shareUrl}&media=${shareImage}&description=${shareText}" target="_blank" rel="noopener noreferrer" class="share-option pinterest"><i class="fa fa-pinterest"></i> Pinterest</a>
      <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" class="share-option instagram"><i class="fa fa-instagram"></i> Instagram</a>
      ${typeof navigator.share === 'function'
        ? '<button class="share-option native-share"><i class="fa fa-share-alt"></i> More…</button>'
        : ''}
      <button class="share-option copy-link" data-url="${rawUrl}"><i class="fa fa-link"></i> Copy Link</button>
    `;

    shareOptions.querySelector('.copy-link')?.addEventListener('click', (e) => {
      e.preventDefault();
      const btn = e.currentTarget as HTMLElement;
      const url = btn.dataset.url || '';
      const done = () => { btn.innerHTML = '<i class="fa fa-check"></i> Copied!'; };
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(() => this.fallbackCopy(url, done));
      } else {
        this.fallbackCopy(url, done);
      }
    });
    shareOptions.querySelector('.native-share')?.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof navigator.share === 'function') {
        navigator.share({ title: 'SARTOR Showroom', text: rawText, url: rawUrl }).catch(() => {});
      }
    });

    shareModal.style.display = 'flex';
    setTimeout(() => { shareModal.style.opacity = '1'; }, 10);
  }

  /** Clipboard fallback for non-secure (http) contexts. */
  private fallbackCopy(text: string, done: () => void): void {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch { /* leave button as-is */ }
    document.body.removeChild(ta);
  }

  /** Open the look a shared link points at (?collection= or ?id=). */
  private openDeepLink(): void {
    const params = new URLSearchParams(window.location.search);
    let index = -1;

    const collectionParam = params.get('collection');
    if (collectionParam) {
      index = this.images.findIndex(i =>
        (i.collection || '').toLowerCase().replace(/[^a-z0-9]+/g, '-') === collectionParam,
      );
    }
    const idParam = params.get('id');
    if (index === -1 && idParam) {
      index = this.images.findIndex(i => i.id === idParam);
    }
    if (index === -1) return;

    if (this.isMobile) {
      this.openModal(this.images[index].id);
    } else {
      this.targetPos = index;
      this.trackPos = index;
      this.layoutRunway();
    }
  }

  destroy(): void {
    this.stopAuto();
    if (this.rafId) cancelAnimationFrame(this.rafId);
    document.removeEventListener('keydown', this.onKey);
    super.destroy();
  }
}
