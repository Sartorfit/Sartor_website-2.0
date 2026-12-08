export interface FooterConfig {
  logo: {
    src: string;
    alt: string;
  };
  tagline: string;
  socialLinks: SocialLink[];
  exploreLinks: FooterLink[];
  companyLinks: FooterLink[];
  newsletter: {
    action: string;
    method: string;
  };
  copyright: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface FooterLink {
  label: string;
  url: string;
  external?: boolean;
}
