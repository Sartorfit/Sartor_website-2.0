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
                <h1>BLK-AFRO inspired fashion</h1>
              </span>
              <p>Shop high-end fashion brands from designers on the rise</p>
            </div>
            <div class="button-wrapper">
              <div class="buttonicon0">
                <a href="./showroom.php" class="btn btn-three"><span>SHOWROOM</span></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    return this.element;
  }
}