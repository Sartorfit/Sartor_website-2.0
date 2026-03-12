 
export interface NavItem {
  id: string;
  label: string;
  url: string;
  buttonType: 'three' | 'five';
  active?: boolean;
}

export interface HeaderConfig {
  logoUrl: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  navItems: NavItem[];
}

export type ButtonVariant = 'three' | 'five';