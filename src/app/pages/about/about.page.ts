 
import { BaseComponent } from '../../core/base/base.component';
import { AboutService } from './about.service';
import { AboutContent } from './about.types';
import './about.page.scss';

export class AboutPage extends BaseComponent {
  private service: AboutService;
  private content: AboutContent;

  constructor() {
    super('div', 'about-page');
    this.service = AboutService.getInstance();
    this.content = this.service.getAboutContent();
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <!-- Breadcrumb Section -->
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

      <!-- About Banner Section -->
      <section id="about-banner" class="about-banner-section">
        <div class="container">
          <div class="row text-center">
            <div class="col-lg-12">
              <h2>${this.content.title}</h2>
              <p>${this.content.description}</p>
              
              <h2>${this.content.mission.title}</h2>
              <p>${this.content.mission.description}</p>
              
              <h2>${this.content.vision.title}</h2>
              <p>${this.content.vision.description}</p>
              
              <div class="model-image">
                <a href="#" class="bt btn-three">
                  <img src="${this.content.model.image}" alt="Model">
                </a>
              </div>
              
              <h2>${this.content.model.title}</h2>
              ${this.content.model.description.map(desc => `<p class="about-p">${desc}</p>`).join('')}
              
              <div class="row mt-5">
                <div class="col-lg-6">
                  <a href="#" class="bt btn-three">
                    <div class="banner-inner-section-img">
                      <img src="${this.content.authenticity.image}" alt="Authenticity">
                    </div>
                  </a>
                </div>
                <div class="col-lg-6">
                  <div class="banner-inner-section">
                    <h2 style="padding-top: 120px;">${this.content.authenticity.title}</h2>
                    <p style="padding: 0px 69px 15px; font-style: italic;">${this.content.authenticity.description}</p>
                  </div>
                </div>
              </div>
              
              <h2 style="padding-top: 120px;">${this.content.sustainability.title}</h2>
              <p style="padding: 0px 168px;">${this.content.sustainability.description}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Luxury/Brands Section -->
      <section id="luxery-part" class="luxury-section">
        <div class="container">
          <div class="row text-center">
            <div class="col-lg-12">
              <div class="row" style="padding-top: 50px;">
                <div class="col-lg-6">
                  <a href="#" class="bt btn-three">
                    <div class="banner-inner-section-img">
                      <img src="${this.content.brands.image}" alt="Real Brands">
                    </div>
                  </a>
                </div>
                <div class="col-lg-6">
                  <div class="banner-inner-section">
                    <h2 style="padding-top: 120px;">${this.content.brands.title}</h2>
                    <p style="padding: 0px 69px 15px; font-style: italic;">${this.content.brands.description}</p>
                    <div class="buttonicon010">
                      <a href="${this.content.brands.buttonLink}" class="bt btn-five" target="_blank" rel="noopener noreferrer">
                        <span>${this.content.brands.buttonText}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    return this.element;
  }
}