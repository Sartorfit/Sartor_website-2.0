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
      link: 'https://brands.sartor.io/'
    });
    this.readMoreBtn = new ButtonComponent({
      text: 'READ MORE',
      type: 'three',
      link: './aboutus.php'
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
                <h2>Discover Authentic Black Fashion and Cultural Inspiration with Sartor</h2>
                <p class="f-para">
                  Welcome to Sartor, your gateway to a vibrant world of authentic Black fashion and cultural inspiration. 
                  Immerse yourself in the richness of Afro heritage as you explore a diverse range of fashion styles, patterns,
                  and designs meticulously curated from talented designers across the world. At Sartor, we celebrate the artistry 
                  and craftsmanship of Black fashion, bringing you unique and exclusive pieces that embody the essence of
                  Black's diverse cultures and traditions. Whether you're seeking contemporary Black fashion or timeless classics, 
                  our platform connects you with a community of designers who are passionate about sharing their stories
                  through their creations. Join us on this exciting journey of self-expression, empowerment, and cultural 
                  appreciation, as we redefine the global fashion landscape one stitch at a time.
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
                In this day and age What does skin color have to do with making great fashion? Nothing; 
                yet for years, Black artists and designers have struggled to get eyes on their work, 
                been passed over for opportunities, and made to feel like there isn't a spot for them at the table....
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