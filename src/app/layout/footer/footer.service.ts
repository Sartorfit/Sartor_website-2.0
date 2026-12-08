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
      tagline: 'Made-to-measure fashion, built around you.',
      socialLinks: this.getSocialLinks(),
      exploreLinks: this.getExploreLinks(),
      companyLinks: this.getCompanyLinks(),
      newsletter: {
        action: '/admin/actions/customersub.php',
        method: 'POST'
      },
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

  private getExploreLinks(): FooterLink[] {
    return [
      { label: 'Home', url: './index' },
      { label: 'About us', url: './aboutus' },
      { label: 'ShowRoom', url: './showroom' },
      { label: 'Magazine', url: 'https://sartor.io/magazine/index.php', external: true },
      { label: 'Download', url: './install' }
    ];
  }

  private getCompanyLinks(): FooterLink[] {
    return [
      { label: 'The Guild', url: 'https://lolaguild.com', external: true },
      { label: 'SartorGuide AI', url: 'https://ai.sartorfit.com/', external: true },
      { label: 'Return Policy & FAQ', url: './faq' }
    ];
  }
}
