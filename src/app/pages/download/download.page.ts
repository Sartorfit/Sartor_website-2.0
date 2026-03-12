import { BaseComponent } from '../../core/base/base.component';
import { DownloadService } from './download.service';
import { CountryCode } from './download.types';
import './download.page.scss';

export class DownloadPage extends BaseComponent {
  private service: DownloadService;
  private countryCodes: CountryCode[] = [];
  private selectedCountry: string = 'US';
  private phoneNumber: string = '';
  private isSending: boolean = false;

  constructor() {
    super('div', 'download-page');
    this.service = DownloadService.getInstance();
    this.countryCodes = this.service.getCountryCodes();
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <!-- Animated Background -->
      <div class="animated-bg">
        <div class="gradient-sphere"></div>
        <div class="gradient-sphere-2"></div>
        <div class="grid-overlay"></div>
      </div>

      <!-- Breadcrumb -->
      <section class="breadcrumb-section">
        <div class="container">
          <div class="row">
            <div class="col-lg-6 col-md-6">
              <div class="breadcrumb-option">
                <a href="/">Home</a>
                <span>Download App</span>
              </div>
            </div>
            <div class="col-lg-6 col-md-6 text-right">
              <div class="breadcrumb-text">
                <h3>Get the App</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Hero Section -->
      <section class="download-hero">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-lg-6">
              <div class="hero-content">
                <span class="badge">NEW</span>
                <h1 class="hero-title">Sartor Mobile App</h1>
                <p class="hero-subtitle">Discover Black-Owned Fashion Brands</p>
                <div class="hero-stats">
                  <div class="stat-item">
                    <span class="stat-number">100+</span>
                    <span class="stat-label">Designers</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-number">10k+</span>
                    <span class="stat-label">Downloads</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-number">4.8</span>
                    <span class="stat-label">App Store</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-6">
              <div class="phone-mockup">
                <div class="phone-frame">
                  <video autoplay muted loop playsinline class="app-video">
                    <source src="/gallery/img/video2.mp4" type="video/mp4">
                  </video>
                </div>
                <div class="floating-element element-1"></div>
                <div class="floating-element element-2"></div>
                <div class="floating-element element-3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Download Options -->
      <section class="download-options">
        <div class="container">
          <div class="row">
            <div class="col-lg-8 offset-lg-2">
              <div class="download-card">
                <h2 class="card-title">Get Started with Sartor</h2>
                <p class="card-subtitle">Choose how you want to download</p>
                
                <!-- Direct Download Buttons -->
                <div class="store-buttons">
                  <a href="https://play.google.com/store/apps/details?id=io.sartor" 
                     class="store-button google-play" 
                     target="_blank"
                     rel="noopener noreferrer">
                    <i class="fa fa-google"></i>
                    <div class="button-text">
                      <span class="small">GET IT ON</span>
                      <span class="large">Google Play</span>
                    </div>
                  </a>
                  
                  <a href="/error/ios.html" 
                     class="store-button app-store" 
                     target="_blank"
                     rel="noopener noreferrer">
                    <i class="fa fa-apple"></i>
                    <div class="button-text">
                      <span class="small">Download on the</span>
                      <span class="large">App Store</span>
                    </div>
                  </a>
                </div>

                <!-- Divider -->
                <div class="divider">
                  <span class="divider-text">or send link to phone</span>
                </div>

                <!-- SMS Form -->
                <div class="sms-form">
                  <p class="sms-label">📱 Get download link via SMS</p>
                  
                  <div class="input-group">
                    <select class="country-select" id="countrySelect">
                      ${this.countryCodes.map(country => `
                        <option value="${country.code}" ${country.code === 'US' ? 'selected' : ''}>
                          ${country.dialCode} (${country.code})
                        </option>
                      `).join('')}
                    </select>
                    
                    <div class="phone-input-wrapper">
                      <input class="phone-input" 
                             type="tel" 
                             id="phoneInput" 
                             placeholder="Phone number"
                             value="${this.phoneNumber}">
                    </div>
                    
                    <button class="send-button" id="sendLinkBtn" ${this.isSending ? 'disabled' : ''}>
                      ${this.isSending ? 
                        '<i class="fa fa-spinner fa-spin"></i> Sending...' : 
                        '<i class="fa fa-paper-plane"></i> Send'}
                    </button>
                  </div>

                  <!-- Status Messages -->
                  <div class="status-messages">
                    <div class="message error-message" id="invalidNumberMsg" style="display: none;">
                      <i class="fa fa-exclamation-circle"></i>
                      Invalid phone number. Please enter a valid number.
                    </div>
                    
                    <div class="message error-message" id="serverErrorMsg" style="display: none;">
                      <i class="fa fa-exclamation-triangle"></i>
                      Something went wrong. Please try again.
                    </div>
                    
                    <div class="message success-message" id="successMsg" style="display: none;">
                      <i class="fa fa-check-circle"></i>
                      <span id="successMessageText">Download link sent! Check your phone.</span>
                    </div>
                  </div>

                  <!-- Legal -->
                  <div class="legal-text">
                    <p>By sending, you agree to our <a href="/faq">Privacy Policy</a> and <a href="#">Terms of Service</a>. Message and data rates may apply.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <div class="container">
          <h2 class="section-title">Why Download the App?</h2>
          <div class="row">
            <div class="col-md-4">
              <div class="feature-card">
                <div class="feature-icon">
                  <i class="fa fa-bolt"></i>
                </div>
                <h3>Lightning Fast</h3>
                <p>Browse thousands of items with smooth scrolling and instant loading</p>
              </div>
            </div>
            <div class="col-md-4">
              <div class="feature-card">
                <div class="feature-icon">
                  <i class="fa fa-bell"></i>
                </div>
                <h3>Push Notifications</h3>
                <p>Get alerts for new collections, sales, and exclusive drops</p>
              </div>
            </div>
            <div class="col-md-4">
              <div class="feature-card">
                <div class="feature-icon">
                  <i class="fa fa-heart"></i>
                </div>
                <h3>Save Favorites</h3>
                <p>Create wishlists and get notified when items go on sale</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    this.setupEventListeners();
    return this.element;
  }

  private setupEventListeners(): void {
    const phoneInput = this.element.querySelector('#phoneInput') as HTMLInputElement;
    const countrySelect = this.element.querySelector('#countrySelect') as HTMLSelectElement;
    const sendButton = this.element.querySelector('#sendLinkBtn') as HTMLButtonElement;

    if (phoneInput) {
      phoneInput.addEventListener('input', (e) => {
        this.phoneNumber = (e.target as HTMLInputElement).value;
        this.hideAllMessages();
      });
    }

    if (countrySelect) {
      countrySelect.addEventListener('change', (e) => {
        this.selectedCountry = (e.target as HTMLSelectElement).value;
        this.hideAllMessages();
      });
    }

    if (sendButton) {
      sendButton.addEventListener('click', () => this.handleSendLink());
    }

    // Enter key on phone input
    if (phoneInput) {
      phoneInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.handleSendLink();
        }
      });
    }
  }

  private hideAllMessages(): void {
    const messages = this.element.querySelectorAll('.message');
    messages.forEach(msg => (msg as HTMLElement).style.display = 'none');
  }

  private showMessage(selector: string, customMessage?: string): void {
    const msg = this.element.querySelector(selector) as HTMLElement;
    if (msg) {
      if (customMessage && selector === '#successMsg') {
        const textSpan = msg.querySelector('#successMessageText');
        if (textSpan) textSpan.textContent = customMessage;
      }
      msg.style.display = 'flex';
      setTimeout(() => {
        msg.style.display = 'none';
      }, 5000);
    }
  }

  private async handleSendLink(): Promise<void> {
    const phoneInput = this.element.querySelector('#phoneInput') as HTMLInputElement;
    const sendButton = this.element.querySelector('#sendLinkBtn') as HTMLButtonElement;

    if (!phoneInput || !sendButton) return;

    const phone = phoneInput.value.trim();

    if (!this.service.validatePhoneNumber(phone)) {
      this.showMessage('#invalidNumberMsg');
      return;
    }

    // Disable button while sending
    sendButton.disabled = true;
    this.isSending = true;
    sendButton.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Sending...';

    try {
      const selectedCountry = this.countryCodes.find(c => c.code === this.selectedCountry);
      const dialCode = selectedCountry?.dialCode || '+1';

      const response = await this.service.sendDownloadLink(phone, dialCode);

      if (response.success) {
        this.showMessage('#successMsg', response.message);
        phoneInput.value = '';
      } else {
        this.showMessage('#serverErrorMsg');
      }
    } catch (error) {
      this.showMessage('#serverErrorMsg');
    } finally {
      sendButton.disabled = false;
      this.isSending = false;
      sendButton.innerHTML = '<i class="fa fa-paper-plane"></i> Send';
    }
  }
}