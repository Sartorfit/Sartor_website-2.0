import { BaseComponent } from '../../core/base/base.component';

export class CtaComponent extends BaseComponent {
  constructor() {
    super('section', 'callto-section set-bg');
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <div class="container">
        <div class="row">
          <div class="col-lg-10 m-auto">
            <div class="ctc-text">
              <h2>DreamBig, DressWell</h2>
              <p>Style is a reflection of your attitude and your personality</p>
              <div class="d-flex justify-content-center gap-3">
                <a href="https://play.google.com/store/apps/details?id=io.sartor" class="btn-three">
                  <img src="/gallery/img/googlebadge.png" alt="Google Play" width="250" height="85" onerror="this.src='https://via.placeholder.com/250x85/333333/e2502c?text=Google+Play'" />
                </a>
                <a href="/error/ios.html" class="btn-three">
                  <img src="/gallery/img/appstore.png" alt="App Store" width="230" height="75" onerror="this.src='https://via.placeholder.com/230x75/333333/e2502c?text=App+Store'" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    return this.element;
  }
}