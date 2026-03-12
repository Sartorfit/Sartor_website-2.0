 
export type ButtonType = 'three' | 'five' | 'primary';

export interface ButtonProps {
  text: string;
  type?: ButtonType;
  link?: string;
  onClick?: (event: Event) => void;
  disabled?: boolean;
}