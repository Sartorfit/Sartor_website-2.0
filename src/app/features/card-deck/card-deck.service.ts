export class CardDeckService {
  private static instance: CardDeckService;

  private constructor() {}

  static getInstance(): CardDeckService {
    if (!CardDeckService.instance) {
      CardDeckService.instance = new CardDeckService();
    }
    return CardDeckService.instance;
  }

  getCardCount(): number {
    // Force 5 cards always for testing, but keep responsive for production
    const width = window.innerWidth;
    if (width >= 1200) return 5;
    if (width >= 992) return 5;
    if (width >= 768) return 4;
    if (width >= 576) return 3;
    return 2; // At least 2 cards on mobile
  }
}