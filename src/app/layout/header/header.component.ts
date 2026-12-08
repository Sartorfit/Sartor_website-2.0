import { BaseComponent } from '../../core/base/base.component';

interface NavLink {
  label: string;
  href: string;
  match: (path: string) => boolean;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/', match: p => p === '/' || p === '/index' },
  { label: 'About', href: '/about', match: p => p.startsWith('/about') },
  { label: 'Show Room', href: '/showroom', match: p => p.startsWith('/showroom') },
  { label: 'Magazine', href: '/magazine', match: p => p.startsWith('/magazine') },
  { label: 'Download', href: '/download', match: p => p.startsWith('/download') || p.startsWith('/install') },
];

export class HeaderComponent extends BaseComponent {
  private drawerOpen = false;

  constructor() {
    super('header', 'header-section');
  }

  render(): HTMLElement {
    const currentPath = window.location.pathname;

    const desktopLinks = NAV_LINKS.map(l => `
      <li class="${l.match(currentPath) ? 'active' : ''}">
        <a class="nav-link" href="${l.href}"><span>${l.label}</span></a>
      </li>`).join('');

    const drawerLinks = NAV_LINKS.map((l, i) => `
      <li class="${l.match(currentPath) ? 'active' : ''}" style="transition-delay:${80 + i * 60}ms">
        <a class="drawer-link" href="${l.href}"><span>${l.label}</span></a>
      </li>`).join('');

    this.element.innerHTML = `
      <div class="nav-bar">
        <a href="/" class="nav-logo" aria-label="Sartor home">
          <img src="/gallery/img/blog/logo.png" alt="Sartor Logo" width="44" height="44" />
          <span class="nav-wordmark">SARTOR</span>
        </a>

        <nav class="main-menu" aria-label="Primary">
          <ul>${desktopLinks}</ul>
        </nav>

        <button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-drawer">
          <span></span><span></span><span></span>
        </button>
      </div>

      <div class="nav-overlay" aria-hidden="true"></div>

      <nav class="nav-drawer" id="nav-drawer" aria-label="Mobile">
        <ul>${drawerLinks}</ul>
        <p class="drawer-foot">Made to measure, made in America.</p>
      </nav>
    `;

    this.bindDrawer();
    return this.element;
  }

  /** Re-render so the active menu item matches the current path. */
  refresh(): void {
    this.render();
  }

  private bindDrawer(): void {
    const toggle = this.element.querySelector<HTMLButtonElement>('.nav-toggle')!;
    const overlay = this.element.querySelector<HTMLElement>('.nav-overlay')!;

    const setOpen = (open: boolean) => {
      this.drawerOpen = open;
      this.element.classList.toggle('drawer-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('nav-locked', open);
    };

    toggle.addEventListener('click', () => setOpen(!this.drawerOpen));
    overlay.addEventListener('click', () => setOpen(false));

    // Close the drawer as soon as a drawer link is tapped (header persists across routes).
    this.element.querySelectorAll<HTMLAnchorElement>('.drawer-link').forEach(a =>
      a.addEventListener('click', () => setOpen(false)),
    );

    // Escape closes too.
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && this.drawerOpen) setOpen(false);
    });
  }
}
