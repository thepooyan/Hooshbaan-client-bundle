/* @refresh reload */
import { render } from 'solid-js/web'
import App from './App.tsx'
import { STATIC } from './config/config.ts';

class SolidFloatingButton extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    render(() => <App />, shadow);
  }
}

customElements.define(STATIC.componentName, SolidFloatingButton);
document.body.appendChild(document.createElement(STATIC.componentName));
