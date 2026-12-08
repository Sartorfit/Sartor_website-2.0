import { BaseComponent } from '../../core/base/base.component';
import { FooterService } from './footer.service';
import { FooterConfig } from './footer.types';

export class FooterComponent extends BaseComponent {
  private footerService: FooterService;
  private config: FooterConfig;

  constructor() {
    super('footer', 'footer-section');
    this.footerService = FooterService.getInstance();
    this.config = this.footerService.getFooterConfig();
  }

  render(): HTMLElement {
    const socialLinksHtml = this.config.socialLinks.map(link =>
      `<a href="${link.url}" target="_blank" rel="noopener noreferrer" aria-label="${link.platform}">
        <i class="fa ${link.icon}"></i>
      </a>`
    ).join('');

    const exploreLinksHtml = this.config.exploreLinks.map(link =>
      `<li><a href="${link.url}" ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${link.label}</a></li>`
    ).join('');

    const companyLinksHtml = this.config.companyLinks.map(link =>
      `<li><a href="${link.url}" ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${link.label}</a></li>`
    ).join('');

    this.element.innerHTML = `
      <div class="footer-top">
        <div class="container">
          <div class="row">
            <!-- Brand column -->
            <div class="col-lg-4 col-md-6">
              <div class="footer-brand">
                <a href="./index" class="footer-logo">
                  <img src="${this.config.logo.src}" alt="${this.config.logo.alt}">
                </a>
                <p class="footer-tagline">${this.config.tagline}</p>
                <div class="fo-social">
                  ${socialLinksHtml}
                </div>
              </div>
            </div>

            <!-- Explore column -->
            <div class="col-lg-2 col-md-3 col-6">
              <div class="footer-widget fw-links">
                <h5>Explore</h5>
                <ul>
                  ${exploreLinksHtml}
                </ul>
              </div>
            </div>

            <!-- Company column -->
            <div class="col-lg-2 col-md-3 col-6">
              <div class="footer-widget fw-links">
                <h5>Company</h5>
                <ul>
                  ${companyLinksHtml}
                </ul>
              </div>
            </div>

            <!-- Newsletter column -->
            <div class="col-lg-4 col-md-12">
              <div class="footer-widget footer-newsletter">
                <h5>Join The Newsletter</h5>
                <p>Get e-mail updates about our latest shops and special offers.</p>
                <form action="${this.config.newsletter.action}" class="news-form" method="${this.config.newsletter.method}" id="wf-form-Email-Hero">
                  <div class="news-input-row">
                    <input type="email" required id="email" name="email" data-name="Email Address" placeholder="Enter your mail" maxlength="256">
                    <button class="btn btn-three" type="submit" data-wait="Please wait..." id="capture" name="capture">Subscribe</button>
                  </div>
                </form>
                <div id="return_status"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="copyright">
        <div class="container">
          <div class="copyright-row">
            <span>${this.config.copyright}</span>
            <span class="copyright-made">Made to measure, made in America.</span>
          </div>
        </div>
      </div>
    `;

    this.setupNewsletterForm();
    return this.element;
  }

  private setupNewsletterForm(): void {
    const form = this.element.querySelector('#wf-form-Email-Hero') as HTMLFormElement;
    if (!form) return;

    form.addEventListener('submit', (e: Event) => {
      e.preventDefault();
      const formData = new FormData(form);
      const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
      const statusDiv = this.element.querySelector('#return_status') as HTMLElement;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Please wait...';
      }

      fetch(form.action, {
        method: form.method,
        body: formData
      })
        .then(response => response.json())
        .then(data => {
          if (statusDiv) {
            statusDiv.className = 'success';
            statusDiv.textContent = data.message || 'Thank you for subscribing!';
          }
          form.reset();
        })
        .catch(() => {
          if (statusDiv) {
            statusDiv.className = 'error';
            statusDiv.textContent = 'Something went wrong. Please try again.';
          }
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Subscribe';
          }
        });
    });
  }
}
