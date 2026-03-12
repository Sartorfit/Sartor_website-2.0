import { BaseComponent } from '../../core/base/base.component';
import { FooterService } from './footer.service';
import { FooterConfig } from './footer.types';

export class FooterComponent extends BaseComponent {
  private service: FooterService;
  private config: FooterConfig;

  constructor() {
    super('footer', 'footer-section');
    this.service = FooterService.getInstance();
    this.config = this.service.getFooterConfig();
  }

  render(): HTMLElement {
    const socialLinksHtml = this.config.socialLinks.map(link => 
      `<a href="${link.url}" target="_blank" rel="noopener noreferrer"><i class="fa ${link.icon}"></i></a>`
    ).join('');

    const usefulLinksHtml = this.config.usefulLinks.map(link => 
      `<li><a href="${link.url}" ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${link.label}</a></li>`
    ).join('');

    const supportImagesHtml = this.config.supportImages.map(img => 
      `<li>
        <a href="${img.url || '#'}" class="bt btn-three" ${img.url ? 'target="_blank" rel="noopener noreferrer"' : ''}>
          <img src="${img.src}" alt="${img.alt}">
        </a>
      </li>`
    ).join('');

    this.element.innerHTML = `
      <div class="container">
        <div class="row">
          <!-- Logo and Social Section -->
          <div class="col-lg-3 col-md-6">
            <div class="footer-option">
              <div class="fo-logo">
                <button class="bt btn-three">
                  <a href="#">
                    <img src="${this.config.logo.src}" alt="${this.config.logo.alt}">
                  </a>
                </button>
              </div>
              <div class="fo-social">
                ${socialLinksHtml}
              </div>
            </div>
          </div>

          <!-- Useful Links Section -->
          <div class="col-lg-3 col-md-6">
            <div class="footer-widget fw-links">
              <h5>Useful Links</h5>
              <ul>
                ${usefulLinksHtml}
              </ul>
            </div>
          </div>

          <!-- Newsletter Section -->
          <div class="col-lg-3 col-md-6">
            <div class="footer-widget">
              <h5>Join The Newsletter</h5>
              <p>Get E-mail updates about our latest shop and special offers.</p>
              <form action="${this.config.newsletter.action}" class="news-form" method="${this.config.newsletter.method}" id="wf-form-Email-Hero">
                <input type="email" required id="email" name="email" data-name="Email Address" placeholder="Enter your mail" maxlength="256">
                <button class="btn btn-three" type="submit" data-wait="Please wait..." id="capture" name="capture">Subscribe</button>
              </form>
              <div id="return_status"></div>
            </div>
          </div>

          <!-- Support Black-Owned Business Section -->
          <div class="col-lg-3 col-md-6">
            <div class="footer-widget">
              <h5>Support Black-Owned Business</h5>
              <ul class="support-images">
                ${supportImagesHtml}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Copyright Section -->
      <div class="copyright">
        <div class="container">
          <div class="row">
            <div class="col-md-6">
              <span>${this.config.copyright}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    // Add newsletter form submission handler
    this.setupNewsletterForm();

    return this.element;
  }

  private setupNewsletterForm(): void {
    const form = this.element.querySelector('.news-form') as HTMLFormElement;
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitNewsletter(form);
      });
    }
  }

  private submitNewsletter(form: HTMLFormElement): void {
    const email = (form.querySelector('#email') as HTMLInputElement).value;
    const returnStatus = document.getElementById('return_status');
    
    if (returnStatus) {
      returnStatus.innerHTML = 'Submitting...';
    }

    // You can implement the actual AJAX submission here
    fetch(form.action, {
      method: form.method,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        email: email
      })
    })
    .then(response => response.text())
    .then(data => {
      if (returnStatus) {
        returnStatus.innerHTML = 'Thank you for subscribing!';
        returnStatus.className = 'success';
      }
      form.reset();
    })
    .catch(error => {
      if (returnStatus) {
        returnStatus.innerHTML = 'An error occurred. Please try again.';
        returnStatus.className = 'error';
      }
    });
  }
}