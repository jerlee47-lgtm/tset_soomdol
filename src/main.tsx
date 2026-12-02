import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined') {
  const currentUrl = window.location.origin + window.location.pathname;
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink && canonicalLink.getAttribute('href')?.startsWith('/')) {
    canonicalLink.setAttribute('href', currentUrl);
  }
  const ogUrlMeta = document.querySelector('meta[property="og:url"]');
  if (ogUrlMeta && ogUrlMeta.getAttribute('content')?.startsWith('/')) {
    ogUrlMeta.setAttribute('content', currentUrl);
  }
  const ogImageMeta = document.querySelector('meta[property="og:image"]');
  if (ogImageMeta && ogImageMeta.getAttribute('content')?.startsWith('/')) {
    ogImageMeta.setAttribute('content', `${window.location.origin}/assets/aistudio/soomdol_image_1_6a6020f6.png`);
  }
  const twitterImageMeta = document.querySelector('meta[name="twitter:image"]');
  if (twitterImageMeta && twitterImageMeta.getAttribute('content')?.startsWith('/')) {
    twitterImageMeta.setAttribute('content', `${window.location.origin}/assets/aistudio/soomdol_image_1_6a6020f6.png`);
  }
}

createRoot(document.getElementById('root')!).render(<App />);
