/* ============================================
   CHISPA CREATIVA — Hub Creativo Pro
   With Mascot Assistant, Sound SFX & Vibrant Toy-Box UX
   ============================================ */

import { triggerSparkle, triggerSparkleOnElement } from '../components/sparkle.js';
import { showModal, showToast } from '../components/modal.js';
import { sounds } from '../services/audio.js';
import { renderMascot } from '../components/mascot.js';

const TOOLS = [
  {
    id: 'pizarra',
    name: 'Pizarra Mágica',
    desc: 'Dibuja con pinceles mágicos y da vida a tus creaciones',
    emoji: '🎨',
    icon: 'draw',
    color: 'blue',
    page: 'pizarra',
  },
  {
    id: 'animar',
    name: 'Animar Dibujos',
    desc: 'Movimientos mágicos automáticos + Grabadora de voz',
    emoji: '🎬',
    icon: 'movie_edit',
    color: 'lime',
    page: 'animar',
  },
  {
    id: 'personajes',
    name: 'Mis Personajes',
    desc: 'Crea personajes Anime, LEGO y guárdalos en tu Mochila',
    emoji: '🎭',
    icon: 'face',
    color: 'pink',
    page: 'personajes',
  },
  {
    id: 'editor',
    name: 'Editor de Cómics',
    desc: 'Crea historietas 2D/3D con globos de diálogo y efectos',
    emoji: '📖',
    icon: 'auto_stories',
    color: 'yellow',
    page: 'editor',
  },
];

const RECENT_PROJECTS = [
  { name: 'Mi Dragón Volador', emoji: '🐉', type: 'Animación' },
  { name: 'Aventura LEGO Ninja', emoji: '🧱', type: 'Cómic 3D' },
  { name: 'Superhéroe Cósmico', emoji: '🦸‍♀️', type: 'Personaje' },
  { name: 'El Bosque Encantado', emoji: '🌲', type: 'Cuento' },
];

export function renderHub(navigate) {
  const main = document.getElementById('app-main');

  main.innerHTML = `
    <div class="page-container" style="display:flex;flex-direction:column;gap:2rem">

      <!-- Welcome Banner -->
      <section class="hub-welcome animate-slide-up">
        <div style="z-index:1">
          <h2 class="text-display" style="color:var(--primary);margin-bottom:0.5rem">
            ¡Hola, Pequeño Artista! ✨
          </h2>
          <p class="text-body-lg" style="color:var(--on-surface-variant);margin-bottom:1.5rem;max-width:500px">
            ¿Qué super aventura vamos a crear hoy? Elige una herramienta mágica.
          </p>
          <button id="nuevo-proyecto-btn" class="btn btn-primary btn-lg squishy" aria-label="Crear nuevo proyecto">
            <span class="material-symbols-outlined icon-filled">add_circle</span>
            Nuevo Proyecto Mágico
          </button>
        </div>
        <div class="hub-welcome-deco" aria-hidden="true" style="font-size:7rem;filter:drop-shadow(4px 8px 12px rgba(0,0,0,0.15))">
          🎨✨
        </div>
      </section>

      <!-- Tool Grid -->
      <section aria-label="Herramientas creativas">
        <h2 class="text-headline" style="margin-bottom:1rem;color:var(--on-surface);display:flex;align-items:center;gap:8px">
          🛠️ Herramientas Mágicas
        </h2>
        <div class="hub-tools-grid">
          ${TOOLS.map((tool, i) => `
            <button class="hub-tool-card ${tool.color} squishy animate-bounce-in"
                    data-page="${tool.page}"
                    style="animation-delay:${i * 0.07}s">
              <div class="hub-tool-icon">
                <span style="font-size:2.5rem">${tool.emoji}</span>
              </div>
              <h3 class="hub-tool-name">${tool.name}</h3>
              <p style="font-size:0.85rem;opacity:0.85;font-weight:700">${tool.desc}</p>
            </button>
          `).join('')}
        </div>
      </section>

      <!-- Recent Projects -->
      <section aria-label="Proyectos recientes">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem">
          <h2 class="text-headline" style="color:var(--on-surface);display:flex;align-items:center;gap:8px">
            🕐 Mis Creaciones Recientes
          </h2>
          <button class="btn btn-sm btn-surface squishy" id="ver-galeria-btn">Ver Galería Completa</button>
        </div>

        <div style="display:flex;gap:16px;overflow-x:auto;padding-bottom:8px">
          ${RECENT_PROJECTS.map(p => `
            <div class="squishy" style="background:#fff;border-radius:16px;border:3px solid var(--outline-variant);border-bottom:5px solid var(--outline-variant);padding:16px;width:150px;flex-shrink:0;cursor:pointer;text-align:center">
              <div style="font-size:3rem;margin-bottom:8px">${p.emoji}</div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:0.9rem">${p.name}</div>
              <div style="font-size:0.75rem;color:var(--outline);font-weight:700">${p.type}</div>
            </div>
          `).join('')}
        </div>
      </section>

    </div>
  `;

  renderMascot(main.querySelector('.page-container'), "¡Bienvenido a Chispa Creativa! Toca cualquier tarjeta para empezar a dibujar o crear historietas 🎨✨");

  setupEvents(navigate);
}

function setupEvents(navigate) {
  const main = document.getElementById('app-main');

  // Tool cards navigation with sound SFX & sparkles
  main.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      sounds.playSparkle();
      triggerSparkleOnElement(e.currentTarget);
      setTimeout(() => navigate(btn.dataset.page), 150);
    });
  });

  // Nuevo Proyecto modal
  document.getElementById('nuevo-proyecto-btn')?.addEventListener('click', (e) => {
    sounds.playPop();
    triggerSparkleOnElement(e.currentTarget);
    showModal({
      title: '✨ ¿Qué deseas crear hoy?',
      message: 'Elige tu aventura creativa favorita:',
      confirmText: '🎨 Pizarra Mágica',
      cancelText: '📖 Editor de Cómics',
      onConfirm: () => { sounds.playSparkle(); navigate('pizarra'); }
    });
  });

  document.getElementById('ver-galeria-btn')?.addEventListener('click', () => {
    sounds.playPop();
    showToast('¡Galería de producciones próximamente! 🌟', 'info');
  });
}
