/* ============================================
   CHISPA CREATIVA — Inicio Súper Simple para Niños
   2 pasos claros: 1) Crear Personajes, 2) Hacer Historietas
   ============================================ */

import { triggerSparkleOnElement } from '../components/sparkle.js';
import { sounds } from '../services/audio.js';
import { renderMascot } from '../components/mascot.js';
import { backpack } from '../services/character-backpack.js';

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderHub(navigate) {
  const main = document.getElementById('app-main');
  const chars = backpack.getCharacters();

  main.innerHTML = `
    <div class="page-container" style="display:flex;flex-direction:column;gap:28px;max-width:1040px">

      <!-- Friendly Welcome Banner -->
      <section class="hub-welcome animate-slide-up" style="background:linear-gradient(135deg, #fff8d6 0%, #e0f4ff 100%);border:3px solid var(--outline-variant);border-bottom:6px solid var(--outline-variant)">
        <div style="z-index:1">
          <h1 class="text-display" style="color:var(--primary);margin-bottom:0.5rem;font-size:clamp(1.7rem,4vw,2.5rem)">
            ¡Creá tu propia Historieta! ✨
          </h1>
          <p class="text-body-lg" style="color:var(--on-surface-variant);margin-bottom:0;max-width:540px;font-weight:700">
            Es súper fácil: primero armá o dibujá tus personajes, y después inventá su historia con diálogos y poderes.
          </p>
        </div>
        <div class="hub-welcome-deco" aria-hidden="true" style="font-size:5.5rem;filter:drop-shadow(4px 8px 12px rgba(0,0,0,0.12))">
          🦸📖
        </div>
      </section>

      <!-- 2 Giant Clear Steps -->
      <section aria-label="Pasos para crear">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:22px">

          <!-- Step 1: Characters -->
          <button class="hub-tool-card pink squishy animate-bounce-in" data-page="personajes"
                  style="padding:32px 24px;min-height:240px;text-align:center;border:3px solid var(--tertiary);border-bottom:8px solid var(--tertiary)">
            <span style="background:#fff;color:var(--tertiary);font-family:var(--font-display);font-weight:900;font-size:0.85rem;padding:4px 14px;border-radius:999px;border:2px solid var(--tertiary)">
              PASO 1
            </span>
            <div class="hub-tool-icon" style="width:82px;height:82px;margin-top:4px">
              <span style="font-size:3rem">🦸</span>
            </div>
            <h2 class="hub-tool-name" style="font-size:1.5rem">Crear Personajes</h2>
            <p style="font-size:0.95rem;font-weight:700;max-width:300px;color:var(--on-surface)">
              Elegí partes, colores, capas, espadas y poderes — ¡o dibujá tu propio personaje!
            </p>
          </button>

          <!-- Step 2: Comics -->
          <button class="hub-tool-card yellow squishy animate-bounce-in" data-page="editor"
                  style="animation-delay:0.08s;padding:32px 24px;min-height:240px;text-align:center;border:3px solid var(--primary);border-bottom:8px solid var(--primary)">
            <span style="background:#fff;color:var(--primary);font-family:var(--font-display);font-weight:900;font-size:0.85rem;padding:4px 14px;border-radius:999px;border:2px solid var(--primary)">
              PASO 2
            </span>
            <div class="hub-tool-icon" style="width:82px;height:82px;margin-top:4px">
              <span style="font-size:3rem">📖</span>
            </div>
            <h2 class="hub-tool-name" style="font-size:1.5rem">Hacer Historieta</h2>
            <p style="font-size:0.95rem;font-weight:700;max-width:300px;color:var(--on-surface)">
              Elegí protagonista y antagonista, agregá globos de diálogo, efectos y guardá tu cómic.
            </p>
          </button>

        </div>
      </section>

      <!-- Live Saved Characters Showcase -->
      <section aria-label="Tus personajes guardados" style="background:var(--surface-container);padding:20px;border-radius:22px;border:3px solid var(--outline-variant)">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <h2 class="text-headline" style="color:var(--on-surface);font-size:1.2rem;margin:0">
            🎒 Tus Personajes Listos (${chars.length})
          </h2>
          <button class="btn btn-sm btn-secondary squishy" data-page="personajes">
            ➕ Crear Nuevo
          </button>
        </div>

        <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
          ${chars.map(c => `
            <div class="squishy" data-page="editor"
                 style="background:#fff;border-radius:16px;border:3px solid var(--outline-variant);border-bottom:5px solid var(--outline-variant);padding:14px;width:146px;flex-shrink:0;cursor:pointer;text-align:center">
              ${c.type === 'drawing' && c.drawingDataUrl
                ? `<img src="${c.drawingDataUrl}" alt="${escapeHTML(c.name)}" style="width:60px;height:60px;object-fit:contain;margin:0 auto 8px;display:block;border-radius:10px;background:#f8fafc"/>`
                : `<div style="font-size:2.8rem;margin-bottom:6px">${escapeHTML(c.face || '🦸')}</div>`
              }
              <div style="font-family:var(--font-display);font-weight:900;font-size:0.88rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHTML(c.name)}</div>
              <div style="font-size:0.72rem;color:var(--on-surface-variant);font-weight:700;margin-top:2px">
                ${c.role === 'villain' ? '🦹 Antagonista' : '🦸 Protagonista'}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

    </div>
  `;

  renderMascot(main.querySelector('.page-container'), '¡Hola! Tocá "Paso 1: Crear Personajes" para empezar, o "Paso 2: Hacer Historieta" si ya querés armar tu historia 🎨📖');

  main.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', (e) => {
      sounds.playSparkle();
      triggerSparkleOnElement(e.currentTarget);
      const target = el.dataset.page;
      setTimeout(() => navigate(target), 120);
    });
  });
}
