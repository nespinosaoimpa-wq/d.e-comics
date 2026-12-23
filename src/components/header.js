/* Header Component Pro with SFX */
import { triggerSparkleOnElement } from './sparkle.js';
import { sounds } from '../services/audio.js';

const PAGES = [
  { id: 'hub',        icon: 'home',        label: 'Hub' },
  { id: 'personajes', icon: 'face',        label: 'Personajes' },
  { id: 'animar',     icon: 'movie_edit',  label: 'Animar' },
  { id: 'editor',     icon: 'auto_stories',label: 'Editor' },
];

export function renderHeader(activePage, navigate) {
  const header = document.getElementById('app-header');
  if (!header) return;

  header.innerHTML = `
    <a class="header-logo squishy" id="logo-btn" href="#hub" aria-label="Ir al Hub Creativo">
      <span class="material-symbols-outlined logo-icon icon-filled" style="color:var(--primary);font-size:32px">auto_fix_high</span>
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
      <button class="btn btn-icon btn-surface squishy" id="audio-toggle-btn" title="Activar/Desactivar Sonidos" aria-label="Sonido">
        <span class="material-symbols-outlined icon-filled" id="audio-icon">volume_up</span>
      </button>
      <div class="avatar squishy" id="avatar-btn" role="button" tabindex="0" title="Mi Perfil">
        🦊
      </div>
    </div>
  `;

  // Navigation clicks
  header.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      navigate(btn.dataset.page);
    });
  });

  // Logo click
  header.querySelector('#logo-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    sounds.playSparkle();
    triggerSparkleOnElement(e.currentTarget);
    navigate('hub');
  });

  // Audio Toggle
  header.querySelector('#audio-toggle-btn')?.addEventListener('click', () => {
    sounds.muted = !sounds.muted;
    const icon = header.querySelector('#audio-icon');
    if (icon) icon.textContent = sounds.muted ? 'volume_off' : 'volume_up';
    sounds.playPop();
  });
}
