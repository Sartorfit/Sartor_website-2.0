export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  categoryId: string;
}