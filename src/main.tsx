import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { trackEvent } from '@/lib/analytics';

createRoot(document.getElementById("root")!).render(
  <App />
);

// simple scroll depth tracking
let maxScroll = 0;
window.addEventListener('scroll', () => {
  const total = document.body.scrollHeight - window.innerHeight;
  if (total <= 0) return;
  const scrolled = Math.round((window.scrollY / total) * 100);
  if (scrolled > maxScroll) {
    maxScroll = scrolled;
    if (maxScroll === 25 || maxScroll === 50 || maxScroll === 75 || maxScroll === 100) {
      trackEvent('scroll_depth', { percent: maxScroll });
    }
  }
}, { passive: true });
