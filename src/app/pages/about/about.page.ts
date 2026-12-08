
import { BaseComponent } from '../../core/base/base.component';
import { AboutService } from './about.service';
import { AboutContent } from './about.types';
import './about.page.scss';

export class AboutPage extends BaseComponent {
  private service: AboutService;
  private content: AboutContent;
  private observer: IntersectionObserver | null = null;

  constructor() {
    super('div', 'about-page');
    this.service = AboutService.getInstance();
    this.content = this.service.getAboutContent();
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <!-- Breadcrumb -->
      <section class="breadcrumb-section">
        <div class="container">
          <div class="row">
            <div class="col-lg-6 col-md-6">
              <div class="breadcrumb-option">
                <a href="/">Home</a>
                <span>About Us</span>
              </div>
            </div>
            <div class="col-lg-6 col-md-6 text-right">
              <div class="breadcrumb-text">
                <h3>About Us</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Hero -->
      <section class="about-hero">
        <div class="container">
          <p class="about-kicker">Made-to-measure fashion platform</p>
          <h1 class="about-title">${this.content.title}</h1>
          <p class="about-lede">${this.content.description}</p>
        </div>
      </section>

      <!-- Mission & Vision cards -->
      <section class="about-values reveal">
        <div class="container">
          <div class="row">
            <div class="col-lg-6">
              <div class="value-card">
                <p class="value-kicker">${this.content.mission.title}</p>
                <p class="value-text">${this.content.mission.description}</p>
              </div>
            </div>
            <div class="col-lg-6">
              <div class="value-card">
                <p class="value-kicker">${this.content.vision.title}</p>
                <p class="value-text value-quote">${this.content.vision.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Model / technology — full-width image + copy -->
      <section class="about-model reveal">
        <div class="container">
          <div class="model-media">
            <img src="${this.content.model.image}" alt="${this.content.model.title}">
          </div>
          <div class="model-copy">
            <h2>${this.content.model.title}</h2>
            ${this.content.model.description.map(desc => `<p>${desc}</p>`).join('')}
          </div>
        </div>
      </section>

      <!-- Authenticity — alternating row -->
      <section class="about-split reveal">
        <div class="container">
          <div class="row about-split-row">
            <div class="col-lg-6 about-split-media">
              <img src="${this.content.authenticity.image}" alt="${this.content.authenticity.title}">
            </div>
            <div class="col-lg-6 about-split-copy">
              <h2>${this.content.authenticity.title}</h2>
              <p>${this.content.authenticity.description}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Sustainability -->
      <section class="about-sustain reveal">
        <div class="container">
          <h2>${this.content.sustainability.title}</h2>
          <p>${this.content.sustainability.description}</p>
        </div>
      </section>

      <!-- Careers / brands CTA — alternating row reversed -->
      <section class="about-split about-split--cta reveal">
        <div class="container">
          <div class="row about-split-row about-split-row--reverse">
            <div class="col-lg-6 about-split-media">
              <img src="${this.content.brands.image}" alt="${this.content.brands.title}">
            </div>
            <div class="col-lg-6 about-split-copy">
              <h2>${this.content.brands.title}</h2>
              <p>${this.content.brands.description}</p>
              <a href="${this.content.brands.buttonLink}" class="about-cta-btn" target="_blank" rel="noopener noreferrer">
                ${this.content.brands.buttonText}
              </a>
            </div>
          </div>
        </div>
      </section>
    `;

    this.setupScrollReveals();
    return this.element;
  }

  private setupScrollReveals(): void {
    // Purely additive: sections are visible by default; .is-visible only
    // plays a fade-up keyframe. If anything here fails, nothing is hidden.
    if (!('IntersectionObserver' in window)) return;
    const targets = Array.from(this.element.querySelectorAll<HTMLElement>('.reveal'));
    requestAnimationFrame(() => {
      if (!this.element.isConnected) return;
      this.observer = new IntersectionObserver(
        entries => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible');
              this.observer?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.1 },
      );
      targets.forEach(t => this.observer!.observe(t));
    });
  }

  destroy(): void {
    this.observer?.disconnect();
    this.observer = null;
    super.destroy();
  }
}
