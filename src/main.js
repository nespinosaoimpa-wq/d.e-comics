/* Chispa Creativa — Main App Entry Point */
import './styles/index.css';

import { renderHeader } from './components/header.js';
import { renderNavbar } from './components/navbar.js';

import { renderHub }       from './pages/hub.js';
import { renderPizarra }   from './pages/pizarra.js';
import { renderAnimar }    from './pages/animar.js';
import { renderPersonajes} from './pages/personajes.js';
import { renderEditor }    from './pages/editor.js';

const PAGES = {
  hub:        renderHub,
  pizarra:    renderPizarra,
  animar:     renderAnimar,
  personajes: renderPersonajes,
  editor:     renderEditor,
};

let currentPage = 'hub';

function navigate(page) {
  if (!PAGES[page]) page = 'hub';

  // Cleanup previous page state if needed
  document.removeEventListener('keydown', window.__keydownHandler);

  currentPage = page;
  history.pushState({ page }, '', `#${page}`);

  // Update header & nav
  renderHeader(page, navigate);
  renderNavbar(page, navigate);

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Render page
  const main = document.getElementById('app-main');
  main.style.opacity = '0';
  main.style.transform = 'translateY(8px)';

  requestAnimationFrame(() => {
    PAGES[page](navigate);
    requestAnimationFrame(() => {
      main.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      main.style.opacity = '1';
      main.style.transform = 'translateY(0)';
    });
  });
}

// Init
function init() {
  const hash = location.hash.replace('#', '') || 'hub';
  navigate(PAGES[hash] ? hash : 'hub');
}

// Browser back/forward
window.addEventListener('popstate', (e) => {
  const page = e.state?.page || 'hub';
  navigate(page);
});

// Hash change (direct URL)
window.addEventListener('hashchange', () => {
  const hash = location.hash.replace('#', '');
  if (hash !== currentPage) navigate(hash);
});

init();
