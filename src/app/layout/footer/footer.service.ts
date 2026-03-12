import { FooterConfig, SocialLink, FooterLink } from './footer.types';

export class FooterService {
  private static instance: FooterService;

  private constructor() {}

  static getInstance(): FooterService {
    if (!FooterService.instance) {
      FooterService.instance = new FooterService();
    }
    return FooterService.instance;
  }

  getFooterConfig(): FooterConfig {
    return {
      logo: {
        src: '/gallery/img/logo.png',
        alt: 'Sartor Logo'
      },
      socialLinks: this.getSocialLinks(),
      usefulLinks: this.getUsefulLinks(),
      newsletter: {
        action: '/admin/actions/customersub.php',
        method: 'POST'
      },
      supportImages: this.getSupportImages(),
      copyright: 'Copyright © 2019, All Right Reserved sartor'
    };
  }

  private getSocialLinks(): SocialLink[] {
    return [
      {
        platform: 'instagram',
        url: 'https://www.instagram.com/sartorusa/',
        icon: 'fa-instagram'
      },
      {
        platform: 'linkedin',
        url: 'https://www.linkedin.com/company/sartorfit/',
        icon: 'fa-linkedin'
      },
      {
        platform: 'pinterest',
        url: 'https://www.pinterest.com/sartorusa/',
        icon: 'fa-pinterest'
      }
    ];
  }

  private getUsefulLinks(): FooterLink[] {
    return [
      { label: 'Home', url: './index' },
      { label: 'About us', url: './aboutus' },
      { label: 'ShowRoom', url: './showroom' },
      { label: 'Magazine', url: 'https://sartor.io/magazine/index.php', external: true },
      { label: 'Download', url: './install' },
      { label: 'Brands', url: 'https://brands.sartor.io', external: true },
      { label: 'SartorGuide AI', url: 'https://ai.sartorfit.com/', external: true },
      { label: 'Career', url: 'https://career.sartorfit.com/', external: true },
      { label: 'Contact', url: './contact' },
      { label: 'Return Policy & FAQ', url: 'https://policy.sartor.io/', external: true }
    ];
  }

  private getSupportImages(): { src: string; alt: string; url?: string }[] {
    return [
      {
        src: 'https://sartor.io/gallery/img/afrotech.png',
        alt: 'AfroTech'
      }
    ];
  }
}