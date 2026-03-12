import './assets/styles/main.scss';
import { App } from './app/app.component';

document.addEventListener('DOMContentLoaded', async () => {
  const root = document.getElementById('app');
  if (root) {
    const app = new App();
    const appElement = await app.render(); // Await the promise
    root.appendChild(appElement);
  }
});