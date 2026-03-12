 
import { BaseComponent } from '../../../core/base/base.component';
import { ButtonType, ButtonProps } from './button.types';
import './button.component.scss';

export class ButtonComponent extends BaseComponent {
  private props: ButtonProps;

  constructor(props: ButtonProps) {
    super('a', `btn btn-${props.type || 'three'}`);
    this.props = props;
    
    if (props.link) {
      this.element.setAttribute('href', props.link);
    }
  }

  render(): HTMLElement {
    this.element.innerHTML = `<span>${this.props.text}</span>`;
    
    if (this.props.onClick) {
      this.element.addEventListener('click', (e) => {
        e.preventDefault();
        this.props.onClick?.(e);
      });
    }
    
    return this.element;
  }
}