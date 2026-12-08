import { BaseComponent } from '../../core/base/base.component';

export class ServicesComponent extends BaseComponent {
  private services: Array<{icon: string, title: string, description: string}> = [
    {
      icon: '/gallery/img/icon3.png',
      title: 'FIND STYLE FOR YOUR LIFE',
      description: 'Shop independent designers and tailors you\'ll love. Every piece is made to your measurements. Whatever your style, find the designers and garments made for you on Sartor.'
    },
    {
      icon: '/gallery/img/icon1.png',
      title: 'FASHION RECOMMENDATIONS',
      description: 'Be more stylish with your wardrobe by geting fashion tip from fashion stars on the rise'
    },
    {
      icon: '/gallery/img/icon31.png',
      title: 'VIRTUAL SIZING',
      description: 'getting styled and fitted has never been easier: get fitted for your favorite styles with SartorAI, and worry less about your size'
    }
  ];

  constructor() {
    super('section', 'services-section spad');
  }

  render(): HTMLElement {
    const servicesHtml = this.services.map(service => `
      <div class="col-lg-4 col-md-6">
        <a class="bt btn-three">
          <div class="service-item">
            <img src="${service.icon}" alt="${service.title}" onerror="this.src='https://via.placeholder.com/100x100/333333/e2502c?text=Icon'" />
            <h4>${service.title}</h4>
            <p>${service.description}</p>
          </div>
        </a>
      </div>
    `).join('');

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
          ${servicesHtml}
        </div>
      </div>
    `;
    return this.element;
  }
}