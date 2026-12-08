import { BaseComponent } from '../../../core/base/base.component';
import { fetchMagazineIssue } from './magazine-issue.service';
import { MagazineIssueDetail, MagazineSection } from './magazine-issue.types';
import './magazine-issue.page.scss';

const FLIPBOOK_PAGES = [
  '/magazine/images/book2/1.png',
  '/magazine/images/book2/2.jpg',
  '/magazine/images/book2/3.jpg',
  '/magazine/images/book2/4.jpg',
  '/magazine/images/book2/5.jpg',
  '/magazine/images/book2/6.jpg',
  '/magazine/images/book2/7.jpg',
  '/magazine/images/book2/8.jpg',
  '/magazine/images/book2/9.jpg',
  '/magazine/images/book2/10.jpg',
  '/magazine/images/book2/11.jpg',
  '/magazine/images/book2/12.jpg',
];

// Book layout: page 1 stands alone on the right (cover). After that, spreads are
// (2,3), (4,5), (6,7)… — even pages on the left, odd on the right, like a real magazine.
// Sheet k (0-based) has page (2k+1) on its front (right side) and page (2k+2) on its back (left side).
const SHEET_COUNT = Math.ceil((FLIPBOOK_PAGES.length - 1) / 2);
const TURN_MS = 750;

export class MagazineIssuePage extends BaseComponent {
  public routeParams: Record<string, string> = {};
  private issue: MagazineIssueDetail | null = null;
  private observer: IntersectionObserver | null = null;
  private flipIndex = 0;
  private flipping = false;
  private pageTurnAudio: HTMLAudioElement | null = null;

  constructor() {
    super('div', 'magazine-issue-page');
  }

  async render(): Promise<HTMLElement> {
    const slug = this.routeParams['slug'] || '';
    this.element.innerHTML = `
      <div class="reader-loading">
        <div class="reader-spinner"></div>
        <p>Opening the issue…</p>
      </div>
    `;

    try {
      this.issue = await fetchMagazineIssue(slug);
    } catch (err) {
      this.element.innerHTML = `
        <div class="reader-error">
          <h1>Issue not found</h1>
          <p>We couldn't load <strong>${this.escape(slug)}</strong>.</p>
          <a href="/magazine" data-route="/magazine">← Back to the shelf</a>
        </div>
      `;
      return this.element;
    }

    this.renderIssue();
    this.setupScrollReveals();
    this.setupFlipbook();
    return this.element;
  }

  destroy(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    this.pageTurnAudio = null;
    super.destroy();
  }

  private renderIssue(): void {
    const issue = this.issue!;
    const sections = issue.sections.map(s => this.renderSection(s)).join('');

    this.element.innerHTML = `
      <article class="reader">
        ${this.renderMasthead(issue)}
        ${this.renderFlipbook()}
        ${sections}
        ${this.renderColophon(issue)}
      </article>
    `;
  }

  private renderFlipbook(): string {
    // Sheet k: front = page 2k+1 (right), back = page 2k+2 (left after turn)
    const sheets = Array.from({ length: SHEET_COUNT }, (_, k) => {
      const front = FLIPBOOK_PAGES[k * 2];          // page 2k+1 (1-based)
      const back = FLIPBOOK_PAGES[k * 2 + 1];       // page 2k+2 (1-based)
      return `
        <div class="flip-sheet" data-sheet="${k}" style="z-index:${SHEET_COUNT - k}">
          <div class="flip-face flip-front">
            <img src="${front}" alt="Page ${k * 2 + 1}" draggable="false">
          </div>
          <div class="flip-face flip-back">
            ${back ? `<img src="${back}" alt="Page ${k * 2 + 2}" draggable="false">` : '<div class="flip-end">Fin.</div>'}
          </div>
        </div>
      `;
    }).join('');

    return `
      <section class="sec sec-flipbook is-visible">
        <p class="sec-kicker">Read the issue</p>
        <h2 class="sec-title">Flip through the pages</h2>
        <div class="flipbook">
          <div class="flipbook-stage">
            <div class="flipbook-spread">
              <div class="spread-under spread-left">
                <div class="under-blank"></div>
              </div>
              <div class="spread-under spread-right">
                <img class="under-img under-right" src="${FLIPBOOK_PAGES[FLIPBOOK_PAGES.length - 1]}" alt="" draggable="false">
              </div>
              ${sheets}
              <div class="book-spine"></div>
            </div>
          </div>
          <div class="flipbook-controls">
            <button type="button" class="flip-btn flip-prev" aria-label="Previous page">‹</button>
            <span class="flip-counter">Spread <span class="flip-current">1</span> / ${SHEET_COUNT}</span>
            <button type="button" class="flip-btn flip-next" aria-label="Next page">›</button>
          </div>
          <p class="flipbook-hint">Click the right page to turn forward, the left page to go back, or use ← →</p>
        </div>
      </section>
    `;
  }

  private renderMasthead(issue: MagazineIssueDetail): string {
    const heroMedia = issue.hero_video_url
      ? `<video class="masthead-media" src="${this.escape(issue.hero_video_url)}"
                autoplay muted loop playsinline></video>`
      : issue.cover_image_url
        ? `<img class="masthead-media" src="${this.escape(issue.cover_image_url)}" alt="">`
        : '';

    return `
      <header class="masthead">
        ${heroMedia}
        <div class="masthead-scrim"></div>
        <div class="masthead-copy is-visible">
          <p class="masthead-kicker">${this.escape(issue.edition)}</p>
          <h1 class="masthead-title">${this.escape(issue.title)}</h1>
          <p class="masthead-tagline">${this.escape(issue.tagline)}</p>
          <p class="masthead-standfirst">${this.escape(issue.description)}</p>
        </div>
      </header>
    `;
  }

  private renderColophon(issue: MagazineIssueDetail): string {
    return `
      <footer class="colophon is-visible">
        <p class="colophon-edition">${this.escape(issue.edition)}</p>
        <p class="colophon-brand">SARTOR. Made to measure, made in America.</p>
        <a href="/magazine" data-route="/magazine" class="colophon-back">← Back to the shelf</a>
      </footer>
    `;
  }

  private renderSection(s: MagazineSection): string {
    const style = this.sectionStyle(s);
    const align = `align-${s.text_alignment}`;
    const bleed = s.is_full_bleed ? 'is-full-bleed' : '';

    switch (s.kind) {
      case 'hero':           return this.renderHero(s, style, align, bleed);
      case 'text':           return this.renderText(s, style, align);
      case 'image_gallery':  return this.renderGallery(s, style, align);
      case 'video':          return this.renderVideo(s, style, align);
      case 'quote':          return this.renderQuote(s, style);
      case 'product_spotlight': return this.renderProducts(s, style, align);
      case 'brand_profile':  return this.renderBrand(s, style, align);
      default:               return '';
    }
  }

  private sectionStyle(s: MagazineSection): string {
    const rules: string[] = [];
    if (s.background_color) rules.push(`background-color:${s.background_color}`);
    return rules.length ? ` style="${rules.join(';')}"` : '';
  }

  private renderHero(s: MagazineSection, style: string, align: string, bleed: string): string {
    const media = s.video_url
      ? `<video class="hero-media" src="${this.escape(s.video_url)}" autoplay muted loop playsinline></video>`
      : s.image_url
        ? `<img class="hero-media" src="${this.escape(s.image_url)}" alt="">`
        : '';
    return `
      <section class="sec sec-hero reveal ${align} ${bleed}"${style}>
        ${media}
        <div class="hero-scrim"></div>
        <div class="hero-copy">
          ${s.subtitle ? `<p class="hero-kicker">${this.escape(s.subtitle)}</p>` : ''}
          ${s.title ? `<h2 class="hero-title">${this.escape(s.title)}</h2>` : ''}
          ${s.body ? `<div class="hero-body">${s.body}</div>` : ''}
        </div>
      </section>
    `;
  }

  private renderText(s: MagazineSection, style: string, align: string): string {
    return `
      <section class="sec sec-text reveal ${align}"${style}>
        ${s.subtitle ? `<p class="sec-kicker">${this.escape(s.subtitle)}</p>` : ''}
        ${s.title ? `<h2 class="sec-title">${this.escape(s.title)}</h2>` : ''}
        <div class="sec-body">${s.body}</div>
      </section>
    `;
  }

  private renderGallery(s: MagazineSection, style: string, align: string): string {
    const imgs = (s.gallery || []).map(url =>
      `<figure class="gallery-item"><img src="${this.escape(url)}" alt="" loading="lazy"></figure>`
    ).join('');
    return `
      <section class="sec sec-gallery reveal ${align}"${style}>
        ${s.title ? `<h2 class="sec-title">${this.escape(s.title)}</h2>` : ''}
        ${s.subtitle ? `<p class="sec-kicker">${this.escape(s.subtitle)}</p>` : ''}
        <div class="gallery-strip">${imgs}</div>
        ${s.body ? `<div class="sec-body">${s.body}</div>` : ''}
      </section>
    `;
  }

  private renderVideo(s: MagazineSection, style: string, align: string): string {
    return `
      <section class="sec sec-video reveal ${align}"${style}>
        ${s.title ? `<h2 class="sec-title">${this.escape(s.title)}</h2>` : ''}
        <div class="video-frame">
          <video src="${this.escape(s.video_url)}" controls playsinline preload="metadata"></video>
        </div>
        ${s.body ? `<div class="sec-body">${s.body}</div>` : ''}
      </section>
    `;
  }

  private renderQuote(s: MagazineSection, style: string): string {
    return `
      <section class="sec sec-quote reveal"${style}>
        <blockquote class="quote-mark">
          <p>${this.escape(s.quote_text || '')}</p>
          ${s.quote_attribution ? `<cite>— ${this.escape(s.quote_attribution)}</cite>` : ''}
        </blockquote>
      </section>
    `;
  }

  private renderProducts(s: MagazineSection, style: string, align: string): string {
    const cards = (s.products || []).map(p => `
      <a class="product-card" href="/showroom" data-route="/showroom">
        <div class="product-image" style="background-image:url('${this.escape(p.image_url)}')"></div>
        <p class="product-brand">${this.escape(p.brand)}</p>
        <p class="product-name">${this.escape(p.name)}</p>
        <p class="product-price">$${p.price.toFixed(2)}</p>
      </a>
    `).join('');
    return `
      <section class="sec sec-products reveal ${align}"${style}>
        ${s.subtitle ? `<p class="sec-kicker">${this.escape(s.subtitle)}</p>` : ''}
        ${s.title ? `<h2 class="sec-title">${this.escape(s.title)}</h2>` : ''}
        <div class="product-grid">${cards}</div>
        ${s.body ? `<div class="sec-body">${s.body}</div>` : ''}
      </section>
    `;
  }

  private renderBrand(s: MagazineSection, style: string, align: string): string {
    const b = s.brand;
    if (!b) return '';
    const visitUrl = b.tenant_host ? `https://${b.tenant_host}` : (b.website_url || '#');
    return `
      <section class="sec sec-brand reveal ${align}"${style}>
        ${s.subtitle ? `<p class="sec-kicker">${this.escape(s.subtitle)}</p>` : ''}
        ${s.title ? `<h2 class="sec-title">${this.escape(s.title)}</h2>` : ''}
        <div class="brand-card">
          <div class="brand-head">
            <h3 class="brand-name">${this.escape(b.name)}</h3>
            <p class="brand-loc">${this.escape(b.location)}${b.country ? ` · ${this.escape(b.country)}` : ''}</p>
          </div>
          ${b.tagline ? `<p class="brand-tagline">${this.escape(b.tagline)}</p>` : ''}
          ${s.image_url ? `<img class="brand-image" src="${this.escape(s.image_url)}" alt="">` : ''}
          ${s.body ? `<div class="sec-body">${s.body}</div>` : ''}
          <div class="brand-actions">
            <a class="brand-visit" href="${this.escape(visitUrl)}" target="_blank" rel="noopener">
              Visit ${this.escape(b.name)}
            </a>
            <span class="brand-count">${b.listing_count} pieces</span>
          </div>
        </div>
      </section>
    `;
  }

  private setupFlipbook(): void {
    const stage = this.element.querySelector<HTMLElement>('.flipbook-stage');
    if (!stage) return;

    this.pageTurnAudio = new Audio('/magazine/mp3/turnPage.mp3');
    this.pageTurnAudio.volume = 0.4;

    this.element.querySelector<HTMLButtonElement>('.flip-prev')
      ?.addEventListener('click', () => this.flipPrev());
    this.element.querySelector<HTMLButtonElement>('.flip-next')
      ?.addEventListener('click', () => this.flipNext());

    // Click the right page to turn forward, the left page to turn back
    stage.addEventListener('click', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e as MouseEvent).clientX - rect.left;
      if (x > rect.width / 2) this.flipNext();
      else this.flipPrev();
    });

    const onKey = (e: KeyboardEvent) => {
      if (!document.body.contains(this.element)) {
        document.removeEventListener('keydown', onKey);
        return;
      }
      if (e.key === 'ArrowRight') this.flipNext();
      else if (e.key === 'ArrowLeft') this.flipPrev();
    };
    document.addEventListener('keydown', onKey);

    this.updateFlipUI();
  }

  private flipNext(): void {
    if (this.flipping || this.flipIndex >= SHEET_COUNT) return;
    this.flipping = true;
    this.playPageTurn();

    const k = this.flipIndex;
    const sheet = this.element.querySelector<HTMLElement>(`.flip-sheet[data-sheet="${k}"]`);
    if (!sheet) { this.flipping = false; return; }

    // While turning, lift the sheet above everything so the rotation is visible
    sheet.style.zIndex = String(SHEET_COUNT + 1);
    sheet.classList.add('is-flipped');

    this.flipIndex++;
    this.updateFlipUI();

    // After the turn completes, drop the flipped sheet to its resting z-order
    // (below all unflipped sheets, above already-flipped ones)
    setTimeout(() => {
      sheet.style.zIndex = String(k + 1);
      this.flipping = false;
    }, TURN_MS);
  }

  private flipPrev(): void {
    if (this.flipping || this.flipIndex <= 0) return;
    this.flipping = true;
    this.playPageTurn();

    this.flipIndex--;
    const k = this.flipIndex;
    const sheet = this.element.querySelector<HTMLElement>(`.flip-sheet[data-sheet="${k}"]`);
    if (!sheet) { this.flipping = false; return; }

    // Lift above everything while turning back
    sheet.style.zIndex = String(SHEET_COUNT + 1);
    sheet.classList.remove('is-flipped');

    this.updateFlipUI();

    setTimeout(() => {
      sheet.style.zIndex = String(SHEET_COUNT - k);
      this.flipping = false;
    }, TURN_MS);
  }

  private updateFlipUI(): void {
    const current = this.element.querySelector<HTMLElement>('.flip-current');
    if (current) current.textContent = String(this.flipIndex + 1);

    const prevBtn = this.element.querySelector<HTMLButtonElement>('.flip-prev');
    const nextBtn = this.element.querySelector<HTMLButtonElement>('.flip-next');
    if (prevBtn) prevBtn.disabled = this.flipIndex <= 0;
    if (nextBtn) nextBtn.disabled = this.flipIndex >= SHEET_COUNT;
  }

  private playPageTurn(): void {
    if (!this.pageTurnAudio) return;
    try {
      this.pageTurnAudio.currentTime = 0;
      void this.pageTurnAudio.play().catch(() => { /* ignore autoplay blocks */ });
    } catch { /* ignore */ }
  }

  private setupScrollReveals(): void {
    const targets = Array.from(this.element.querySelectorAll('.reveal'));
    const showAll = () => targets.forEach(t => t.classList.add('is-visible'));

    if (!('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    // render() runs before the element is attached to the document — observing
    // a detached element never fires an intersection, so defer until attached.
    requestAnimationFrame(() => {
      if (!this.element.isConnected) {
        showAll();
        return;
      }
      this.observer = new IntersectionObserver(
        entries => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible');
              this.observer?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
      );
      targets.forEach(t => this.observer!.observe(t));

      // Safety net: if nothing revealed shortly after attach, show everything
      // rather than leave the page blank.
      setTimeout(() => {
        if (!targets.some(t => t.classList.contains('is-visible'))) showAll();
      }, 1200);
    });
  }

  private escape(s: string): string {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}
