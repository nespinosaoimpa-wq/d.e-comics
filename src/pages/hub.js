/* ============================================
   CHISPA CREATIVA — Inicio Moderno & Mágico
   Diseño limpio, luminoso y guiado en 2 pasos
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
    <div class="page-container" style="display:flex;flex-direction:column;gap:24px;max-width:1060px">

      <!-- Modern Luminous Hero -->
      <section class="hub-welcome animate-slide-up">
        <div style="z-index:1;max-width:580px">
          <div style="display:inline-flex;align-items:center;gap:6px;padding:5px 14px;border-radius:999px;background:#fff;color:var(--primary);font-family:var(--font-display);font-weight:700;font-size:0.8rem;box-shadow:var(--shadow-xs);margin-bottom:12px">
            ✨ Tu Estudio de Historietas
          </div>
          <h1 class="text-display" style="color:var(--on-surface);margin-bottom:10px;font-size:clamp(1.9rem,4vw,2.7rem)">
            Imaginá, creá y contá tu propia historia
          </h1>
          <p class="text-body-lg" style="color:var(--on-surface-variant);font-weight:500">
            Primero inventá o dibujá tus personajes con capas y poderes. Después armá tu historieta con diálogos y guardala como foto.
          </p>
        </div>
        <div aria-hidden="true" style="display:flex;gap:10px;flex-shrink:0">
          <div style="width:76px;height:76px;border-radius:24px;background:var(--grad-brand);display:flex;align-items:center;justify-content:center;font-size:2.4rem;box-shadow:var(--shadow-glow-primary);transform:rotate(-6deg)">🦸</div>
          <div style="width:76px;height:76px;border-radius:24px;background:var(--grad-mint);display:flex;align-items:center;justify-content:center;font-size:2.4rem;box-shadow:var(--shadow-glow-mint);transform:rotate(6deg);margin-top:16px">📖</div>
        </div>
      </section>

      <!-- 2 Modern Bento Step Cards -->
      <section aria-label="Pasos para crear">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:20px">

          <button class="hub-step-card hub-step-card--chars squishy animate-bounce-in" data-page="personajes">
            <div style="display:flex;align-items:center;justify-content:space-between;width:100%">
              <span class="hub-step-pill">PASO 1 · PERSONAJES</span>
              <div class="hub-step-icon">🦸</div>
            </div>
            <div>
              <h2 class="text-headline" style="font-size:1.65rem;color:#fff;margin-bottom:6px">Crear Personajes</h2>
              <p style="font-size:0.94rem;color:rgba(255,255,255,0.9);font-weight:500;max-width:340px">
                Armalos con partes, colores, capas y armas mágicas, ¡o dibujalos con tu propia imaginación!
              </p>
            </div>
            <div style="display:inline-flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:700;font-size:0.9rem;background:rgba(255,255,255,0.2);padding:8px 16px;border-radius:999px">
              Empezar ahora →
            </div>
          </button>

          <button class="hub-step-card hub-step-card--comics squishy animate-bounce-in" data-page="editor" style="animation-delay:0.06s">
            <div style="display:flex;align-items:center;justify-content:space-between;width:100%">
              <span class="hub-step-pill">PASO 2 · HISTORIETA</span>
              <div class="hub-step-icon">📖</div>
            </div>
            <div>
              <h2 class="text-headline" style="font-size:1.65rem;color:#fff;margin-bottom:6px">Hacer Historieta</h2>
              <p style="font-size:0.94rem;color:rgba(255,255,255,0.92);font-weight:500;max-width:340px">
                Elegí protagonista y antagonista, escribí los diálogos, agregá efectos y guardá tu cómic.
              </p>
            </div>
            <div style="display:inline-flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:700;font-size:0.9rem;background:rgba(255,255,255,0.2);padding:8px 16px;border-radius:999px">
              Abrir estudio →
            </div>
          </button>

        </div>
      </section>

      <!-- Modern Character Cast Strip -->
      <section aria-label="Tus personajes guardados" class="studio-card" style="padding:22px">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <div>
            <h2 class="text-title" style="color:var(--on-surface);font-size:1.15rem;margin:0">
              🎒 Tu Elenco (${chars.length} personajes)
            </h2>
            <p style="font-size:0.82rem;color:var(--on-surface-variant);margin-top:2px">
              Tocá cualquier personaje para llevarlo directo a tu historieta
            </p>
          </div>
          <button class="btn btn-sm btn-surface squishy" data-page="personajes">
            ➕ Crear nuevo
          </button>
        </div>

        <div style="display:flex;gap:12px;overflow-x:auto;padding:4px 2px 8px">
          ${chars.map(c => `
            <div class="squishy" data-page="editor"
                 style="background:#fff;border-radius:20px;border:1.5px solid var(--outline-variant);box-shadow:var(--shadow-xs);padding:14px 12px;width:142px;flex-shrink:0;cursor:pointer;text-align:center">
              ${c.type === 'drawing' && c.drawingDataUrl
                ? `<img src="${c.drawingDataUrl}" alt="${escapeHTML(c.name)}" style="width:62px;height:62px;object-fit:contain;margin:0 auto 8px;display:block;border-radius:14px;background:#f8fafc;border:1px solid #eef2ff"/>`
                : `<div style="width:62px;height:62px;margin:0 auto 8px;border-radius:18px;background:var(--primary-container);display:flex;align-items:center;justify-content:center;font-size:2.1rem">${escapeHTML(c.face || '🦸')}</div>`
              }
              <div style="font-family:var(--font-display);font-weight:700;font-size:0.88rem;color:var(--on-surface);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHTML(c.name)}</div>
              <div style="display:inline-block;margin-top:5px;padding:2px 8px;border-radius:999px;font-size:0.68rem;font-weight:700;background:${c.role === 'villain' ? '#fce7f3' : '#e0f2fe'};color:${c.role === 'villain' ? '#9d174d' : '#0369a1'}">
                ${c.role === 'villain' ? 'Antagonista' : 'Protagonista'}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

    </div>
  `;

  renderMascot(main.querySelector('.page-container'), '¡Hola! Empezá en "Crear Personajes" o pasá directo a "Hacer Historieta" ✨');

  main.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', (e) => {
      sounds.playSparkle();
      triggerSparkleOnElement(e.currentTarget);
      const target = el.dataset.page;
      setTimeout(() => navigate(target), 120);
    });
  });
}
