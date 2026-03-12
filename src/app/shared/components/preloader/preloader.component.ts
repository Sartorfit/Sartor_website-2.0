 
import { BaseComponent } from '../../../core/base/base.component';

export class Preloader extends BaseComponent {
  constructor() {
    super('div', 'preloader');
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <img src="/gallery/img/giphy.gif" alt="Loading...">
    `;

    window.addEventListener('load', () => {
      setTimeout(() => {
        this.element.style.display = 'none';
      }, 200);
    });

    return this.element;
  }
}