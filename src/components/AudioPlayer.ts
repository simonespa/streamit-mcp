import * as dashjs from 'dashjs';
import { bus } from '../lib/bus';
import { getStreamUrl, STATIONS_DATA } from '../lib/stations';

export class AudioPlayer extends HTMLElement {
    private player: any = null;
    private currentStationId: string | null = null;
    private isPlaying: boolean = false;
    private isLeader: boolean = true;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.initPlayer();
        this.setupListeners();
    }

    initPlayer() {
        const audio = this.shadowRoot?.querySelector('audio');
        if (audio) {
            // Check for different import shapes of dashjs
            const factory = (dashjs as any).default?.MediaPlayer || dashjs.MediaPlayer || (window as any).dashjs?.MediaPlayer;

            if (factory) {
                this.player = factory().create();
                this.player.initialize(audio, null, true);
                console.log('DashJS Player Initialized');
            } else {
                console.error('DashJS MediaPlayer not found', dashjs);
            }
        }
    }

    setupListeners() {
        bus.subscribe((event) => {
            if (event.type === 'PLAY_REQUEST') {
                const { stationId } = event.payload;
                if (event.sourceId === bus.tabId) {
                    this.playStation(stationId);
                } else {
                    this.stopPlayback();
                    this.syncUI(stationId);
                }
            } else if (event.type === 'STATUS_REQUEST') {
                if (this.isLeader && this.isPlaying && this.currentStationId) {
                    bus.send('STATUS_UPDATE', {
                        isPlaying: true,
                        stationId: this.currentStationId
                    });
                }
            } else if (event.type === 'STATUS_UPDATE') {
                if (event.sourceId !== bus.tabId) {
                    this.syncUI(event.payload.stationId);
                    if (this.isPlaying) this.stopPlayback();
                }
            }
        });

        bus.send('STATUS_REQUEST');
    }

    playStation(stationId: string) {
        if (!this.player) return;
        this.isLeader = true;
        this.currentStationId = stationId;
        const url = getStreamUrl(stationId);
        console.log('Playing (Leader):', url);

        const station = STATIONS_DATA.find(s => s.id === stationId);
        this.updateMetadata(station?.name || 'Unknown Station');

        this.player.attachSource(url);
        // this.player.play(); // Auto-play enabled
        this.isPlaying = true;
    }

    stopPlayback() {
        if (!this.player) return;
        this.isLeader = false;
        this.isPlaying = false;
        this.player.pause();
        console.log('Stopping playback (Follower)');
    }

    syncUI(stationId: string) {
        this.currentStationId = stationId;
        const station = STATIONS_DATA.find(s => s.id === stationId);
        this.updateMetadata(`(Remote) ${station?.name || 'Unknown Station'}`);
    }

    updateMetadata(stationName: string) {
        const infoEl = this.shadowRoot?.querySelector('.station-info');
        if (infoEl) infoEl.textContent = `Playing: ${stationName}`;
    }

    render() {
        if (!this.shadowRoot) return;
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background: #111827; /* gray-900 */
                    color: white;
                    padding: 1rem;
                    border-top: 1px solid #374151;
                    width: 100%;
                    height: 80px;
                    box-sizing: border-box;
                    z-index: 50;
                }
                .player-container {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    max-width: 1280px;
                    margin: 0 auto;
                    height: 100%;
                }
                .controls {
                    display: flex;
                    gap: 1rem;
                }
                button {
                    background: #3b82f6;
                    border: none;
                    color: white;
                    padding: 0.5rem 1rem;
                    border-radius: 0.25rem;
                    cursor: pointer;
                }
                .station-info {
                    font-weight: bold;
                }
            </style>
            <div class="player-container">
                <div class="station-info">Select a station</div>
                <audio></audio>
                <div class="controls">
                </div>
            </div>
        `;
    }
}

customElements.define('audio-player', AudioPlayer);
