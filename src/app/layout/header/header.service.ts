 
import { NavItem, HeaderConfig } from './header.types';

export class HeaderService {
  private static instance: HeaderService;
  private currentPath: string;

  private constructor() {
    this.currentPath = window.location.pathname;
  }

  static getInstance(): HeaderService {
    if (!HeaderService.instance) {
      HeaderService.instance = new HeaderService();
    }
    return HeaderService.instance;
  }

  getNavItems(): NavItem[] {
    return [
      {
        id: 'menu-home',
        label: 'Home',
        url: 'https://sartor.io',
        buttonType: this.isActive('/') || this.isActive('/index') ? 'five' : 'three',
        active: this.isActive('/') || this.isActive('/index')
      },
      {
        id: 'menu-about',
        label: 'About',
        url: 'https://sartor.io/aboutus',
        buttonType: this.isActive('/aboutus') ? 'five' : 'three',
        active: this.isActive('/aboutus')
      },
      {
        id: 'menu-showroom',
        label: 'Show Room',
        url: 'https://sartor.io/showroom',
        buttonType: this.isActive('/showroom') ? 'five' : 'three',
        active: this.isActive('/showroom')
      },
      {
        id: 'menu-magazine',
        label: 'Magazine',
        url: 'https://sartor.io/magazine/index.php',
        buttonType: this.isActive('/magazine') ? 'five' : 'three',
        active: this.isActive('/magazine')
      },
      {
        id: 'menu-download',
        label: 'Download',
        url: 'https://sartor.io/install',
        buttonType: this.isActive('/install') ? 'five' : 'three',
        active: this.isActive('/install')
      }
      
     
    ];
  }

  getHeaderConfig(): HeaderConfig {
    return {
      logoUrl: '/gallery/img/logo.png',
      logoAlt: 'Sartor Logo',
      logoWidth: 80,
      logoHeight: 80,
      navItems: this.getNavItems()
    };
  }

  isActive(path: string): boolean {
    return this.currentPath.includes(path);
  }

  setCurrentPath(path: string): void {
    this.currentPath = path;
  }

  getButtonClass(type: 'three' | 'five', isActive: boolean): string {
    if (isActive) {
      return type === 'five' ? 'btn-five active' : 'btn-three active';
    }
    return type === 'five' ? 'btn-five' : 'btn-three';
  }
}