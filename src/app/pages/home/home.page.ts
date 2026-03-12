import { BaseComponent } from '../../core/base/base.component';
import { HeroComponent } from '../../features/hero/hero.component';
import { CardDeckComponent } from '../../features/card-deck/card-deck.component';
import { AboutComponent } from '../../features/about/about.component';
import { ServicesComponent } from '../../features/services/services.component';
import { CtaComponent } from '../../features/cta/cta.component';
import { BrandShowcaseComponent } from '../../features/brand-showcase/brand-showcase.component';

export class HomePage extends BaseComponent {
  private hero: HeroComponent;
  private cardDeck: CardDeckComponent;
  private about: AboutComponent;
  private services: ServicesComponent;
  private cta: CtaComponent;
  private brandShowcase: BrandShowcaseComponent;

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

    this.element.innerHTML = `
      <div class="home-container">
        ${heroEl.outerHTML}
        ${cardDeckEl.outerHTML}
        ${aboutEl.outerHTML}
        ${servicesEl.outerHTML}
        ${ctaEl.outerHTML}
        ${brandShowcaseEl.outerHTML}
      </div>
    `;
    
    return this.element;
  }
}