import { BaseComponent } from './core/base/base.component';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HomePage } from './pages/home/home.page';
import { AboutPage } from './pages/about/about.page';
import { CustomCursor } from './shared/components/cursor/cursor.component';
import { Preloader } from './shared/components/preloader/preloader.component';
import { routes } from './app.routes';

export class App extends BaseComponent {
  private header: HeaderComponent;
  private footer: FooterComponent;
  private cursor: CustomCursor;
  private preloader: Preloader;
  private currentPage: BaseComponent | null = null;

  constructor() {
    super('div', 'app');
    this.header = new HeaderComponent();
    this.footer = new FooterComponent();
    this.cursor = new CustomCursor();
    this.preloader = new Preloader();
  }

  async render(): Promise<HTMLElement> {
    // Add preloader and cursor to body
    document.body.appendChild(this.preloader.render());
    document.body.appendChild(this.cursor.render());

    // Render header and footer (these are static)
    const headerEl = this.header.render();
    const footerEl = this.footer.render();

    // Mount live elements (NOT outerHTML) so listeners survive.
    this.element.innerHTML = '';
    this.element.appendChild(headerEl);
    const main = document.createElement('main');
    main.className = 'main-content';
    this.element.appendChild(main);
    this.element.appendChild(footerEl);

    // Load the appropriate page based on current URL
    await this.loadPage(window.location.pathname);

    // Handle browser back/forward buttons
    window.addEventListener('popstate', () => {
      this.loadPage(window.location.pathname);
    });

    // Handle navigation clicks
    this.setupNavigation();

    return this.element;
  }

  private async loadPage(path: string): Promise<void> {
    const mainContent = this.element.querySelector('.main-content');
    if (!mainContent) return;

    // Find the matching route. Exact match first, then parameterized.
    let route = routes.find(r => r.path === path);
    let routeParams: Record<string, string> = {};

    if (!route) {
      for (const r of routes) {
        const m = this.matchParameterized(r.path, path);
        if (m) {
          route = r;
          routeParams = m;
          break;
        }
      }
    }
    if (!route) route = routes.find(r => r.path === '/');
    
    if (!route) {
      console.error('No route found for path:', path);
      return;
    }

    // Create new page instance, passing route params when the page accepts them
    this.currentPage = new route.page();
    if (Object.keys(routeParams).length > 0) {
      (this.currentPage as any).routeParams = routeParams;
    }

    // Render the page
    const pageEl = await this.currentPage.render();

    // Mount the live element (NOT outerHTML) so event listeners and
    // element references captured during render() stay intact.
    mainContent.innerHTML = '';
    mainContent.appendChild(pageEl);

    // Update the menu active state for the new path
    this.header.refresh();
  }

  private matchParameterized(
    pattern: string, path: string,
  ): Record<string, string> | null {
    const patternSegs = pattern.split('/').filter(Boolean);
    const pathSegs = path.split('/').filter(Boolean);
    if (patternSegs.length !== pathSegs.length) return null;
    const params: Record<string, string> = {};
    for (let i = 0; i < patternSegs.length; i++) {
      const p = patternSegs[i];
      const s = pathSegs[i];
      if (p.startsWith(':')) {
        params[p.slice(1)] = decodeURIComponent(s);
      } else if (p !== s) {
        return null;
      }
    }
    return params;
  }

  private setupNavigation(): void {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      
      if (link && link.getAttribute('href')?.startsWith('/')) {
        e.preventDefault();
        const path = link.getAttribute('href') || '/';
        
        // Update URL without page reload
        history.pushState({}, '', path);
        
        // Load the new page
        this.loadPage(path);
      }
    });
  }
}