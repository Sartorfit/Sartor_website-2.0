import { BaseComponent } from '../../core/base/base.component';
import { HeroComponent } from '../../features/hero/hero.component';
import { CardDeckComponent } from '../../features/card-deck/card-deck.component';
import { AboutComponent } from '../../features/about/about.component';
import { ServicesComponent } from '../../features/services/services.component';
import { CtaComponent } from '../../features/cta/cta.component';
import { BrandShowcaseComponent } from '../../features/brand-showcase/brand-showcase.component';
import './home.page.scss';

export class HomePage extends BaseComponent {
  private hero: HeroComponent;
  private cardDeck: CardDeckComponent;
  private about: AboutComponent;
  private services: ServicesComponent;
  private cta: CtaComponent;
  private brandShowcase: BrandShowcaseComponent;
  private observer: IntersectionObserver | null = null;

  constructor() {
    super('div', 'home-page');
    this.hero = new HeroComponent();
    this.cardDeck = new CardDeckComponent();
    this.about = new AboutComponent();
    this.services = new ServicesComponent();
    this.cta = new CtaComponent();
    this.brandShowcase = new BrandShowcaseComponent();
  }

  async render(): Promise<HTMLElement> {
    // Await all async renders
    const heroEl = this.hero.render();
    const cardDeckEl = await this.cardDeck.render();
    const aboutEl = this.about.render();
    const servicesEl = this.services.render();
    const ctaEl = this.cta.render();
    const brandShowcaseEl = await this.brandShowcase.render();

    const container = document.createElement('div');
    container.className = 'home-container';
    // Mount live elements (NOT outerHTML) so event listeners survive.
    container.appendChild(heroEl);
    container.appendChild(cardDeckEl);
    container.appendChild(aboutEl);
    container.appendChild(servicesEl);
    container.appendChild(ctaEl);
    container.appendChild(brandShowcaseEl);

    this.element.innerHTML = '';
    this.element.appendChild(container);

    // Tag each section for the scroll-reveal animation (everything except the hero).
    [cardDeckEl, aboutEl, servicesEl, ctaEl, brandShowcaseEl].forEach(el =>
      el.classList.add('reveal'),
    );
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