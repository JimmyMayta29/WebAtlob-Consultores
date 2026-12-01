import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root')!;
const hasSsrContent =
  container.innerHTML.trim().length > 0 &&
  !container.innerHTML.includes('<!--ssr-outlet-->');

if (hasSsrContent) {
  hydrateRoot(container, <App initialPath={window.location.pathname} />);
} else {
  createRoot(container).render(<App initialPath={window.location.pathname} />);
}
