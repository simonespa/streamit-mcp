export class NavBar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        if (!this.shadowRoot) return;
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background: #1f2937; /* gray-800 */
                    color: white;
                    padding: 1rem;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                }
                nav {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    max-width: 1280px;
                    margin: 0 auto;
                }
                .logo {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #60a5fa; /* blue-400 */
                    text-decoration: none;
                }
                .links {
                    display: flex;
                    gap: 1.5rem;
                }
                a {
                    color: #d1d5db; /* gray-300 */
                    text-decoration: none;
                    font-weight: 500;
                    transition: color 0.2s;
                }
                a:hover {
                    color: white;
                }
            </style>
            <nav>
                <div class="logo">StreamIt</div>
                <div class="links">
                    <a href="home.html" target="content-frame">Home</a>
                    <a href="stations.html" target="content-frame">Stations</a>
                    <a href="about.html" target="content-frame">About</a>
                </div>
            </nav>
        `;
    }
}

customElements.define('nav-bar', NavBar);
