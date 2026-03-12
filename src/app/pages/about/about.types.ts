 
export interface AboutContent {
  title: string;
  description: string;
  mission: {
    title: string;
    description: string;
  };
  vision: {
    title: string;
    description: string;
  };
  model: {
    title: string;
    description: string[];
    image: string;
  };
  authenticity: {
    title: string;
    description: string;
    image: string;
  };
  sustainability: {
    title: string;
    description: string;
  };
  brands: {
    title: string;
    description: string;
    image: string;
    buttonText: string;
    buttonLink: string;
  };
}