 
import { BaseComponent } from '../../../core/base/base.component';

export class Preloader extends BaseComponent {
  constructor() {
    super('div', 'preloader');
  }

  render(): HTMLElement {
    this.element.innerHTML = `
      <img src="/gallery/img/giphy.gif" alt="Loading...">
    `;

    const hide = () => {
      setTimeout(() => {
        this.element.style.display = 'none';
      }, 200);
    };

    // HMR/dev-server can execute this bundle after window load already fired,
    // which would leave the preloader up forever.
    if (document.readyState === 'complete') {
      hide();
    } else {
      window.addEventListener('load', hide, { once: true });
      // Safety net: never show the loader for more than 3s.
      setTimeout(hide, 3000);
    }

    return this.element;
  }
}