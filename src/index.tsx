/* @refresh reload */
import { render } from 'solid-js/web'
import App from './App.tsx'
import { STATIC } from './config/config.ts';
import css from "./App.css?inline"
import "./Host.css"

class SolidFloatingButton extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = css;
    shadow.appendChild(style);
    render(() => <App />, shadow);
  }
}

customElements.define(STATIC.componentName, SolidFloatingButton);
document.body.appendChild(document.createElement(STATIC.componentName));
