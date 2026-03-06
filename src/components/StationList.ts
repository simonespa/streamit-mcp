import { STATIONS_DATA, getIconUrl } from '../lib/stations';
import { bus } from '../lib/bus';

export class StationList extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    playStation(id: string) {
        bus.send('PLAY_REQUEST', { stationId: id });
    }

    render() {
        if (!this.shadowRoot) return;

        const listHtml = STATIONS_DATA.map(station => `
            <div class="station-card" data-id="${station.id}">
                <div class="icon-container">
                    <img src="${getIconUrl(station.id)}" alt="${station.name}" loading="lazy" />
                </div>
                <div class="station-info-content">
                    <h3>${station.name}</h3>
                    <button>Play</button>
                </div>
            </div>
        `).join('');

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                    gap: 2rem;
                    padding: 2rem;
                }
                .station-card {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    cursor: pointer;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    user-select: none;
                }
                .icon-container {
                    width: 140px;
                    height: 140px;
                    border-radius: 50%;
                    overflow: hidden;
                    background: white;
                    margin-bottom: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 4px solid #e5e7eb;
                    transition: all 0.3s;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                }
                .station-card:hover .icon-container {
                    transform: scale(1.05);
                    border-color: #3b82f6;
                    box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.3);
                }
                .station-card:active .icon-container {
                    transform: scale(0.95);
                }
                .icon-container img {
                    width: 80%;
                    height: 80%;
                    object-fit: contain;
                }
                h3 {
                    margin: 0;
                    color: #1f2937;
                    font-size: 1rem;
                    font-weight: 600;
                    text-align: center;
                    line-height: 1.4;
                    max-width: 150px;
                    white-space: normal;
                }
                button {
                    display: none; /* Minimalist design, click the card */
                }
            </style>
            ${listHtml}
        `;

        this.shadowRoot.querySelectorAll('.station-card').forEach(card => {
            (card as HTMLElement).onclick = () => {
                const id = card.getAttribute('data-id');
                if (id) {
                    this.playStation(id);
                }
            };
        });
    }
}

customElements.define('station-list', StationList);
