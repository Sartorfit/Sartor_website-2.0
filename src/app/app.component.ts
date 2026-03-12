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

    // Create the base structure
    this.element.innerHTML = `
      ${headerEl.outerHTML}
      <main class="main-content"></main>
      ${footerEl.outerHTML}
    `;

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

    // Find the matching route
    const route = routes.find(r => r.path === path) || routes.find(r => r.path === '/');
    
    if (!route) {
      console.error('No route found for path:', path);
      return;
    }

    // Create new page instance
    this.currentPage = new route.page();
    
    // Render the page
    const pageEl = await this.currentPage.render();
    
    // Update the main content
    mainContent.innerHTML = pageEl.outerHTML;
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