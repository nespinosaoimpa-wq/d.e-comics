/* Header Component — Simple & Kid-Friendly */
import { triggerSparkleOnElement } from './sparkle.js';
import { sounds } from '../services/audio.js';

const PAGES = [
  { id: 'hub',        icon: 'home',         label: 'Inicio' },
  { id: 'personajes', icon: 'face',         label: 'Personajes' },
  { id: 'editor',     icon: 'auto_stories', label: 'Historietas' },
];

export function renderHeader(activePage, navigate) {
  const header = document.getElementById('app-header');
  if (!header) return;

  header.innerHTML = `
    <a class="header-logo squishy" id="logo-btn" href="#hub" aria-label="Ir al Inicio">
      <span class="header-logo-badge">
        <span class="material-symbols-outlined icon-filled" style="font-size:22px">auto_fix_high</span>
      </span>
      <span class="header-logo-text">Chispa Creativa</span>
    </a>

    <nav class="header-nav" aria-label="Navegación principal">
      ${PAGES.map(p => `
        <button class="header-nav-item ${p.id === activePage ? 'active' : ''} squishy"
                data-page="${p.id}"
                aria-label="${p.label}">
          <span class="material-symbols-outlined ${p.id === activePage ? 'icon-filled' : ''}">${p.icon}</span>
          <span>${p.label}</span>
        </button>
      `).join('')}
    </nav>

    <div class="header-actions" style="display:flex;align-items:center;gap:12px">
      <button class="btn btn-icon btn-surface squishy" id="audio-toggle-btn" title="Sonido" aria-label="Activar o desactivar sonido">
        <span class="material-symbols-outlined icon-filled" id="audio-icon">${sounds.muted ? 'volume_off' : 'volume_up'}</span>
      </button>
    </div>
  `;

  header.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      navigate(btn.dataset.page);
    });
  });

  header.querySelector('#logo-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    sounds.playSparkle();
    triggerSparkleOnElement(e.currentTarget);
    navigate('hub');
  });

  header.querySelector('#audio-toggle-btn')?.addEventListener('click', () => {
    sounds.muted = !sounds.muted;
    const icon = header.querySelector('#audio-icon');
    if (icon) icon.textContent = sounds.muted ? 'volume_off' : 'volume_up';
    sounds.playPop();
  });
}
