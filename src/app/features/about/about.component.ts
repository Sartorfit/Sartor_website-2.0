import { BaseComponent } from '../../core/base/base.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

export class AboutComponent extends BaseComponent {
  private joinBtn: ButtonComponent;
  private readMoreBtn: ButtonComponent;

  constructor() {
    super('section', 'about-us-section spad');
    this.joinBtn = new ButtonComponent({
      text: 'Join Sartor family',
      type: 'three',
      link: 'https://lolaguild.com/'
    });
    this.readMoreBtn = new ButtonComponent({
      text: 'READ MORE',
      type: 'three',
      link: '/about'
    });
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <div class="container">
        <!-- Top Text Section with Join Button -->
        <div class="row">
          <div class="col-lg-10 m-auto">
            <div class="as-text">
              <div class="ctc-text">
                <h2>Made-to-Measure Fashion, Built Around You</h2>
                <p class="f-para">
                  Welcome to Sartor, the made-to-measure fashion platform. We connect you with independent
                  designers and tailors who craft garments to your exact measurements. No guesswork, no
                  standard sizes, no compromises. Our smartphone-based body measurement technology captures
                  your dimensions with precision, so every piece you order is cut for you and you alone.
                  Whether you're looking for a bespoke suit, a custom dress, or everyday essentials made to
                  fit, Sartor brings the atelier experience online. Join us as we make personal, deliberate,
                  perfectly fitting fashion accessible to everyone, one stitch at a time.
                </p>
                <div class="button-wrapper1">
                  <div class="buttonicon">
                    ${this.joinBtn.render().outerHTML}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- About Us Section with Image and Read More Button -->
        <div class="row mt-5">
          <div class="col-lg-6">
            <div class="as-pic">
              <a class="bt btn-three">
                <img src="/gallery/img/sartor1.png" alt="Sartor Fashion" onerror="this.src='https://via.placeholder.com/600x400/333333/e2502c?text=Sartor+Fashion'" />
              </a>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="as-text">
              <div class="section-title">
                <span>About us</span>
                <h2>Our Story</h2>
              </div>
              <p class="f-para">
                Great fashion shouldn't come in fixed sizes. Sartor started with a simple idea:
                independent brands and makers deserve a modern atelier, and you deserve clothes cut
                for your body, not a mannequin's. Our smartphone measurement technology turns a few
                photos into a precise fit profile, so every brand on Sartor can make each piece to
                order, to your measurements. Classic American style, crafted on demand, delivered
                to your door.
              </p>
              <div class="buttonic" style="margin-top: 20px;">
                ${this.readMoreBtn.render().outerHTML}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    return this.element;
  }
}