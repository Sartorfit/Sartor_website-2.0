import { BaseComponent } from '../../core/base/base.component';

export class HeroComponent extends BaseComponent {
  constructor() {
    super('section', 'hero-section');
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <div class="container">
        <div class="row">
          <div class="col-lg-8">
            <div class="hs-text">
              <span>
                <h1>Made-to-Measure Fashion, Built Around You</h1>
              </span>
              <p>American-inspired independent brands, tailored to your exact measurements</p>
            </div>
            <div class="button-wrapper">
              <div class="buttonicon0">
                <a href="/showroom" class="btn btn-three"><span>SHOWROOM</span></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    return this.element;
  }
}