import { BaseComponent } from '../../../core/base/base.component';

export class CustomCursor extends BaseComponent {
  constructor() {
    super('div', 'cursor');
  }

  render(): HTMLElement {
    // Set initial styles
    this.element.style.position = 'fixed';
    this.element.style.width = '20px';
    this.element.style.height = '20px';
    this.element.style.borderRadius = '50%';
    this.element.style.backgroundColor = 'transparent';
    this.element.style.border = '2px solid #e2502c';
    this.element.style.pointerEvents = 'none';
    this.element.style.zIndex = '9999';
    this.element.style.transition = 'transform 0.2s ease, width 0.2s ease, height 0.2s ease, background-color 0.2s ease';
    this.element.style.transform = 'translate(-50%, -50%)';
    this.element.style.opacity = '1';
    this.element.style.boxShadow = '0 0 10px rgba(226, 80, 44, 0.3)';

    // Mouse move event
    document.addEventListener('mousemove', (e) => {
      this.element.style.left = e.clientX + 'px';
      this.element.style.top = e.clientY + 'px';
    });

    // Mouse down event (click)
    document.addEventListener('mousedown', () => {
      this.element.style.transform = 'translate(-50%, -50%) scale(0.8)';
      this.element.style.backgroundColor = 'rgba(226, 80, 44, 0.2)';
      this.element.style.width = '25px';
      this.element.style.height = '25px';
    });

    // Mouse up event
    document.addEventListener('mouseup', () => {
      this.element.style.transform = 'translate(-50%, -50%) scale(1)';
      this.element.style.backgroundColor = 'transparent';
      this.element.style.width = '20px';
      this.element.style.height = '20px';
    });

    // Mouse enter for interactive elements
    const interactiveElements = 'a, button, .btn, .card, .service-item, .member-item, .overlay-image, .waterfall-image, .action-btn, .share-option, .modal-nav-btn';
    
    document.querySelectorAll(interactiveElements).forEach(el => {
      el.addEventListener('mouseenter', () => {
        this.element.style.transform = 'translate(-50%, -50%) scale(1.5)';
        this.element.style.backgroundColor = 'rgba(226, 80, 44, 0.15)';
        this.element.style.borderColor = '#e2502c';
        this.element.style.width = '30px';
        this.element.style.height = '30px';
        this.element.style.boxShadow = '0 0 15px rgba(226, 80, 44, 0.5)';
      });
      
      el.addEventListener('mouseleave', () => {
        this.element.style.transform = 'translate(-50%, -50%) scale(1)';
        this.element.style.backgroundColor = 'transparent';
        this.element.style.borderColor = '#e2502c';
        this.element.style.width = '20px';
        this.element.style.height = '20px';
        this.element.style.boxShadow = '0 0 10px rgba(226, 80, 44, 0.3)';
      });
    });

    // Special handling for overlay gallery - hide default cursor
    const overlayGallery = document.getElementById('overlayGallery');
    if (overlayGallery) {
      overlayGallery.style.cursor = 'none';
    }

    // Hide default cursor on body
    document.body.style.cursor = 'none';
    
    // Also hide cursor on all elements
    const style = document.createElement('style');
    style.textContent = `
      * {
        cursor: none !important;
      }
      a, button, .btn, .card, .service-item, .member-item, .overlay-image, .waterfall-image, .action-btn, .share-option, .modal-nav-btn {
        cursor: none !important;
      }
    `;
    document.head.appendChild(style);

    return this.element;
  }
}