 
export interface FooterLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface SocialLink {
  platform: 'instagram' | 'linkedin' | 'pinterest' | 'facebook';
  url: string;
  icon: string;
}

export interface FooterConfig {
  logo: {
    src: string;
    alt: string;
  };
  socialLinks: SocialLink[];
  usefulLinks: FooterLink[];
  newsletter: {
    action: string;
    method: string;
  };
  supportImages: {
    src: string;
    alt: string;
    url?: string;
  }[];
  copyright: string;
}