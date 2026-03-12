import { BaseComponent } from '../../core/base/base.component';
import { FaqService } from './faq.service';
import { FaqCategory, FaqItem } from './faq.types';
import './faq.page.scss';

export class FaqPage extends BaseComponent {
  private service: FaqService;
  private categories: FaqCategory[] = [];
  private activeCategory: string = 'orders';
  private activeItem: string | null = null;

  constructor() {
    super('div', 'faq-page');
    this.service = FaqService.getInstance();
    this.categories = this.service.getCategories();
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <!-- Header -->
      <header class="faq-header">
        <div class="container">
          <div class="logo">
            <a href="/">
              <img src="https://sartor.io/gallery/img/logo.png" alt="Sartor Logo" width="80" height="80">
            </a>
          </div>
          <div class="text-component text-center">
            <h1>Return Policy & FAQ</h1>
          </div>
        </div>
      </header>

      <!-- FAQ Section -->
      <section class="faq-section">
        <div class="container">
          <div class="faq-layout">
            <!-- Category Navigation -->
            <ul class="faq-categories">
              ${this.categories.map(cat => `
                <li>
                  <a class="faq-category ${this.activeCategory === cat.id ? 'active' : ''}" 
                     href="#${cat.id}" 
                     data-category="${cat.id}">
                    ${cat.title}
                  </a>
                </li>
              `).join('')}
            </ul>

            <!-- FAQ Items -->
            <div class="faq-items">
              ${this.categories.map(cat => `
                <div id="${cat.id}" class="faq-group ${this.activeCategory === cat.id ? 'active' : ''}">
                  <h2 class="faq-group-title">${cat.title}</h2>
                  ${cat.items.map(item => `
                    <div class="faq-item" data-item-id="${item.id}">
                      <a class="faq-question" href="#" data-item="${item.id}">
                        <span>${item.question}</span>
                      </a>
                      <div class="faq-answer">
                        <div class="text-component">
                          ${item.answer}
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Close Panel & Overlay -->
        <a href="#" class="faq-close-panel">Close</a>
        <div class="faq-overlay"></div>
      </section>
    `;

    this.setupEventListeners();
    return this.element;
  }

  private setupEventListeners(): void {
    console.log('Setting up FAQ event listeners');
    
    // Category click handlers
    const categoryLinks = this.element.querySelectorAll('.faq-category');
    categoryLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.currentTarget as HTMLElement;
        const categoryId = target.getAttribute('data-category');
        
        if (categoryId) {
          console.log('Category clicked:', categoryId);
          this.switchCategory(categoryId);
          
          // Update URL hash without scrolling
          history.pushState(null, '', `#${categoryId}`);
        }
      });
    });

    // Question click handlers - using direct event binding
    const questions = this.element.querySelectorAll('.faq-question');
    console.log('Found questions:', questions.length);
    
    questions.forEach((question, index) => {
      question.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const target = e.currentTarget as HTMLElement;
        const faqItem = target.closest('.faq-item') as HTMLElement;
        const itemId = target.getAttribute('data-item');
        
        console.log('Question clicked:', itemId, index);
        
        if (faqItem) {
          this.toggleItem(faqItem);
        }
      });
    });

    // Close panel button
    const closeBtn = this.element.querySelector('.faq-close-panel');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeAllItems();
      });
    }

    // Overlay click
    const overlay = this.element.querySelector('.faq-overlay');
    if (overlay) {
      overlay.addEventListener('click', () => {
        this.closeAllItems();
      });
    }

    // Check URL hash on load
    setTimeout(() => {
      this.checkHash();
    }, 100);
    
    // Listen for hash changes
    window.addEventListener('hashchange', () => {
      this.checkHash();
    });
  }

  private checkHash(): void {
    const hash = window.location.hash.substring(1); // Remove the # symbol
    console.log('Hash detected:', hash);
    
    if (hash) {
      // Check if hash matches a category
      const categoryExists = this.categories.some(c => c.id === hash);
      if (categoryExists) {
        this.switchCategory(hash);
        
        // Scroll to the category
        const categoryElement = this.element.querySelector(`#${hash}`);
        if (categoryElement) {
          setTimeout(() => {
            categoryElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 200);
        }
      }
    }
  }

  private switchCategory(categoryId: string): void {
    console.log('Switching to category:', categoryId);
    this.activeCategory = categoryId;
    
    // Update category links
    const categories = this.element.querySelectorAll('.faq-category');
    categories.forEach(cat => {
      if (cat.getAttribute('data-category') === categoryId) {
        cat.classList.add('active');
      } else {
        cat.classList.remove('active');
      }
    });

    // Update category groups
    const groups = this.element.querySelectorAll('.faq-group');
    groups.forEach(group => {
      if (group.id === categoryId) {
        group.classList.add('active');
      } else {
        group.classList.remove('active');
      }
    });

    // Close all open items
    this.closeAllItems();
  }

  private toggleItem(item: HTMLElement): void {
    const itemId = item.getAttribute('data-item-id');
    console.log('Toggling item:', itemId);
    
    if (item.classList.contains('active')) {
      // Close this item
      console.log('Closing item');
      item.classList.remove('active');
      this.activeItem = null;
    } else {
      // Close all other items first
      this.closeAllItems();
      
      // Open this item
      console.log('Opening item');
      item.classList.add('active');
      this.activeItem = itemId;
      
      // Scroll to the item
      setTimeout(() => {
        item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    }
  }

  private closeAllItems(): void {
    console.log('Closing all items');
    const openItems = this.element.querySelectorAll('.faq-item.active');
    openItems.forEach(item => {
      item.classList.remove('active');
    });
    this.activeItem = null;
  }
}