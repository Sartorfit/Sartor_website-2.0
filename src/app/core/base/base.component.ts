export abstract class BaseComponent {
  protected element: HTMLElement;

  constructor(tagName: string = 'div', className?: string) {
    this.element = document.createElement(tagName);
    if (className) {
      this.element.className = className;
    }
  }

  abstract render(): HTMLElement | Promise<HTMLElement>;

  protected setAttribute(name: string, value: string): void {
    this.element.setAttribute(name, value);
  }

  protected addClass(className: string): void {
    this.element.classList.add(className);
  }

  protected removeClass(className: string): void {
    this.element.classList.remove(className);
  }

  protected toggleClass(className: string, force?: boolean): void {
    this.element.classList.toggle(className, force);
  }

  destroy(): void {
    this.element.remove();
  }
}