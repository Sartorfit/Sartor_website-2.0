import { BaseComponent } from '../../core/base/base.component';

export class ServicesComponent extends BaseComponent {
  constructor() {
    super('section', 'services-section spad');
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <div class="section-title">
              <span>Our Technology</span>
              <h2>Discover how Sartor bridge's the gap between fashion and technology</h2>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-lg-4 col-md-6">
            <div class="service-item">
              <img src="/gallery/img/icon3.png" alt="Find Style" />
              <h4>FIND STYLE FOR YOUR LIFE</h4>
              <p>Shop the biggest brands you know and love. Discover Black independent brands in fashion.</p>
            </div>
          </div>
          <div class="col-lg-4 col-md-6">
            <div class="service-item">
              <img src="/gallery/img/icon1.png" alt="Fashion Recommendations" />
              <h4>FASHION RECOMMENDATIONS</h4>
              <p>Be more stylish with your wardrobe by geting fashion tip from fashion stars on the rise</p>
            </div>
          </div>
          <div class="col-lg-4 col-md-6">
            <div class="service-item">
              <img src="/gallery/img/icon31.png" alt="Virtual Sizing" />
              <h4>VIRTUAL SIZING</h4>
              <p>getting styled and fitted has never been easier: get fitted for your favorite styles with SartorAI</p>
            </div>
          </div>
        </div>
      </div>
    `;
    return this.element;
  }
}