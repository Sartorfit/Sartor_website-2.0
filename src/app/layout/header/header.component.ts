import { BaseComponent } from '../../core/base/base.component';

export class HeaderComponent extends BaseComponent {
  constructor() {
    super('header', 'header-section');
  }

  render(): HTMLElement {
    // Get current path to set active menu
    const currentPath = window.location.pathname;
    
    this.element.innerHTML = `
      <div class="container">
        <div class="row">
          <div class="col-lg-2 col-md-2">
            <div class="log1o">
              <a href="/">
                <img src="/gallery/img/logo.png" alt="Sartor Logo" width="80" height="80" />
              </a>
            </div>
          </div>
          <div class="col-lg-10 col-md-10">
            <div class="main-menu mobile-menu">
              <ul>
                <li id="menu-home" class="${currentPath === '/' || currentPath === '/index' ? 'active' : ''}">
                  <div class="buttonic">
                    <a href="/">
                      <div class="btn ${currentPath === '/' || currentPath === '/index' ? 'btn-five' : 'btn-three'}"><span>Home</span></div>
                    </a>
                  </div>
                </li>
                
                <li id="menu-about" class="${currentPath === '/about' || currentPath.includes('/about') ? 'active' : ''}">
                  <div class="buttonic">
                    <a href="/about">
                      <div class="btn ${currentPath === '/about' || currentPath.includes('/about') ? 'btn-five' : 'btn-three'}"><span>About</span></div>
                    </a>
                  </div>
                </li>
                
                <li id="menu-showroom" class="${currentPath === '/showroom' || currentPath.includes('/showroom') ? 'active' : ''}">
                  <div class="buttonic">
                    <a href="/showroom">
                      <div class="btn ${currentPath === '/showroom' || currentPath.includes('/showroom') ? 'btn-five' : 'btn-three'}"><span>Show Room</span></div>
                    </a>
                  </div>
                </li>

                <li id="menu-magazine" class="${currentPath === '/magazine' || currentPath.includes('/magazine') ? 'active' : ''}">
                  <div class="buttonic">
                    <a href="/magazine">
                      <div class="btn ${currentPath === '/magazine' || currentPath.includes('/magazine') ? 'btn-five' : 'btn-three'}"><span>Magazine</span></div>
                    </a>
                  </div>
                </li>
                
                <li id="menu-download" class="${currentPath === '/download' || currentPath.includes('/download') || currentPath.includes('/install') ? 'active' : ''}">
                  <div class="buttonic">
                    <a href="/download">
                      <div class="btn ${currentPath === '/download' || currentPath.includes('/download') || currentPath.includes('/install') ? 'btn-five' : 'btn-three'}"><span>Download</span></div>
                    </a>
                  </div>
                </li>

              

                
              </ul>
            </div>
          </div>
        </div>
        <div id="mobile-menu-wrap"></div>
      </div>
    `;

    return this.element;
  }
}