/* Bottom Navigation Bar (Mobile) Pro with SFX */
import { sounds } from '../services/audio.js';

const PAGES = [
  { id: 'hub',        icon: 'home',         label: 'Hub' },
  { id: 'personajes', icon: 'face',         label: 'Personajes' },
  { id: 'animar',     icon: 'movie_edit',   label: 'Animar' },
  { id: 'editor',     icon: 'auto_stories', label: 'Editor' },
];

export function renderNavbar(activePage, navigate) {
  const nav = document.getElementById('app-nav');
  if (!nav) return;

  nav.innerHTML = PAGES.map(p => `
    <button class="nav-item ${p.id === activePage ? 'active' : ''} squishy"
            data-page="${p.id}"
            aria-label="${p.label}">
      <span class="material-symbols-outlined ${p.id === activePage ? 'icon-filled' : ''}">${p.icon}</span>
      <span>${p.label}</span>
    </button>
  `).join('');

  nav.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      navigate(btn.dataset.page);
    });
  });
}
