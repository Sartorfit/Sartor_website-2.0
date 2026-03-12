import { BaseComponent } from '../../core/base/base.component';
import { CardData, SocialLinks } from './card.types';

export class FlipCardComponent extends BaseComponent {
  private data: CardData;
  private flipInner: HTMLElement;
  private flipDuration: number = 800;
  private isHovering: boolean = false;
  private isFlipped: boolean = false;

  constructor(data: CardData) {
    super('div', 'card');
    this.data = data;
  }

  render(): HTMLElement {
    const socialHtml = this.renderSocialLinks(this.data.social);
    
    this.element.innerHTML = `
      <div class="flip-box">
        <div class="flip-box-inner">
          <div class="flip-box-front">
            <img class="card-image front" src="${this.data.frontImage}" alt="${this.data.brandName}" loading="lazy" />
          </div>
          <div class="flip-box-back">
            <div class="brand-info">
              <img class="brand-logo" src="${this.data.backImage}" alt="${this.data.brandName} Logo" />
              <h3 class="brand-name">${this.data.brandName}</h3>
              <p class="brand-collection">${this.data.collection || 'Latest Collection'}</p>
              <div class="brand-social">
                ${socialHtml}
              </div>
              <a href="https://${this.data.brandSlug}.sartor.io" class="brand-link" target="_blank" rel="noopener noreferrer">
                Visit Store
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    this.flipInner = this.element.querySelector('.flip-box-inner')!;
    
    // Hover handlers
    this.element.addEventListener('mouseenter', () => {
      this.isHovering = true;
      this.showBack();
    });
    
    this.element.addEventListener('mouseleave', () => {
      this.isHovering = false;
      this.hideBack();
    });

    // Click to toggle
    this.element.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleFlip();
    });

    return this.element;
  }

  private renderSocialLinks(social?: SocialLinks): string {
    if (!social) return '';
    
    const links = [];
    if (social.instagram) links.push(`<a href="${social.instagram}" target="_blank" rel="noopener noreferrer" class="social-icon instagram"><i class="fa fa-instagram"></i></a>`);
    if (social.twitter) links.push(`<a href="${social.twitter}" target="_blank" rel="noopener noreferrer" class="social-icon twitter"><i class="fa fa-twitter"></i></a>`);
    if (social.facebook) links.push(`<a href="${social.facebook}" target="_blank" rel="noopener noreferrer" class="social-icon facebook"><i class="fa fa-facebook"></i></a>`);
    if (social.pinterest) links.push(`<a href="${social.pinterest}" target="_blank" rel="noopener noreferrer" class="social-icon pinterest"><i class="fa fa-pinterest"></i></a>`);
    if (social.tiktok) links.push(`<a href="${social.tiktok}" target="_blank" rel="noopener noreferrer" class="social-icon tiktok"><i class="fa fa-tiktok"></i></a>`);
    if (social.website) links.push(`<a href="${social.website}" target="_blank" rel="noopener noreferrer" class="social-icon website"><i class="fa fa-globe"></i></a>`);
    
    return links.join('');
  }

  showBack(): void {
    this.isFlipped = true;
    this.flipInner.style.transition = `transform ${this.flipDuration}ms ease-in-out`;
    this.flipInner.style.transform = 'rotateY(180deg)';
  }

  hideBack(): void {
    if (!this.isHovering) {
      this.isFlipped = false;
      this.flipInner.style.transition = `transform ${this.flipDuration}ms ease-in-out`;
      this.flipInner.style.transform = 'rotateY(0deg)';
    }
  }

  toggleFlip(): void {
    if (this.isFlipped) {
      this.hideBack();
    } else {
      this.showBack();
    }
  }

  flip(): Promise<void> {
    return new Promise((resolve) => {
      if (this.isHovering) {
        resolve();
        return;
      }

      void this.flipInner.offsetWidth;
      this.flipInner.style.transition = `transform ${this.flipDuration}ms ease-in-out`;
      this.flipInner.style.transform = 'rotateY(180deg)';
      this.isFlipped = true;

      setTimeout(() => {
        if (!this.isHovering) {
          this.flipInner.style.transform = 'rotateY(0deg)';
          this.isFlipped = false;
        }
        resolve();
      }, this.flipDuration);
    });
  }

  setData(data: CardData): void {
    this.data = data;
    const frontImg = this.element.querySelector('.front') as HTMLImageElement;
    const brandLogo = this.element.querySelector('.brand-logo') as HTMLImageElement;
    const brandName = this.element.querySelector('.brand-name') as HTMLHeadingElement;
    const brandCollection = this.element.querySelector('.brand-collection') as HTMLParagraphElement;
    const brandLink = this.element.querySelector('.brand-link') as HTMLAnchorElement;
    const socialContainer = this.element.querySelector('.brand-social') as HTMLElement;
    
    if (frontImg) frontImg.src = data.frontImage;
    if (brandLogo) brandLogo.src = data.backImage;
    if (brandName) brandName.textContent = data.brandName;
    if (brandCollection) brandCollection.textContent = data.collection || 'Latest Collection';
    if (brandLink) brandLink.href = `https://${data.brandSlug}.sartor.io`;
    if (socialContainer) socialContainer.innerHTML = this.renderSocialLinks(data.social);
  }
}