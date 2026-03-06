export const CHANNEL_NAME = 'streamit_state';

export type EventType = 'PLAY_REQUEST' | 'STATUS_UPDATE' | 'LEADER_CLAIM' | 'STATUS_REQUEST';

export interface AppEvent {
    type: EventType;
    payload?: any;
    sourceId: string; // Unique ID for the tab
    timestamp: number;
}

export const generateTabId = () => Math.random().toString(36).substr(2, 9);

export class EventBus {
    private channel: BroadcastChannel;
    private listeners: ((event: AppEvent) => void)[] = [];
    public tabId: string;

    constructor() {
        this.channel = new BroadcastChannel(CHANNEL_NAME);
        // Use sessionStorage to share ID between Shell and Iframe in the same tab
        let id = sessionStorage.getItem('streamit_tab_id');
        if (!id) {
            id = generateTabId();
            sessionStorage.setItem('streamit_tab_id', id);
        }
        this.tabId = id;

        this.channel.onmessage = (msg) => {
            // We need to ignore our own messages if BroadcastChannel sends them back (it usually doesn't, but safe to check)
            // Actually, we WANT to hear our own messages if they come from the Iframe (same ID) to the Shell (same ID)?
            // BroadcastChannel typically DOES NOT send to self.
            // But if Shell and Iframe are separate contexts with same Channel Name, they ARE separate connections.
            // So Shell WILL receive Iframe's message.
            this.listeners.forEach(l => l(msg.data as AppEvent));
        };
    }

    send(type: EventType, payload?: any) {
        const event: AppEvent = {
            type,
            payload,
            sourceId: this.tabId,
            timestamp: Date.now()
        };
        this.channel.postMessage(event);
    }

    subscribe(callback: (event: AppEvent) => void) {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter(l => l !== callback);
        };
    }
}

export const bus = new EventBus();
