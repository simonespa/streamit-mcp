import './style.css';
import './components/AudioPlayer.ts';
import './components/NavBar.ts';
import { bus } from './lib/bus';

console.log('Shell initialized, Tab ID:', bus.tabId);

// Handle iframe navigation? 
// Actually, iframe handles its own navigation. 
// We might want to update the URL bar if possible, but the prompt says "no client-side routing".
// If we change the URL bar, it might trigger a reload if not careful.
// For now, let's just let the iframe be.
