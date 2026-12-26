/* ============================================
   CHISPA CREATIVA — Inicio Moderno & Mágico
   100% íconos vectoriales limpios (sin emojis pixelados)
   ============================================ */

import { triggerSparkleOnElement } from '../components/sparkle.js';
import { sounds } from '../services/audio.js';
import { renderMascot } from '../components/mascot.js';
import { backpack } from '../services/character-backpack.js';
import { svgIcon, iconBadge, getCharAvatarIcon } from '../components/icons.js';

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

      <!-- Marvel Studios Inspired Hero -->
      <section class="hub-welcome animate-slide-up">
        <div style="z-index:1;max-width:600px">
          <div style="display:inline-flex;align-items:center;gap:6px;padding:5px 14px;background:#facc15;color:#0f172a;font-family:var(--font-display);font-weight:700;font-size:0.8rem;letter-spacing:0.08em;text-transform:uppercase;clip-path:polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);margin-bottom:14px">
            ${svgIcon('bolt', 15)} UNIVERSO CHISPA · EDICIÓN Nº 1
          </div>
          <h1 class="text-display" style="color:#ffffff;margin-bottom:10px;font-size:clamp(2rem,4.2vw,2.9rem)">
            CREÁ TU PROPIO UNIVERSO DE HÉROES
          </h1>
          <p class="text-body-lg" style="color:rgba(255,255,255,0.88);font-weight:500">
            Inventá o dibujá tus superhéroes y villanos con capas, espadas y poderes. Después armá tu propia historieta y guardala como portada de colección.
          </p>
        </div>
        <div aria-hidden="true" style="display:flex;gap:12px;flex-shrink:0;z-index:1">
          <div style="width:78px;height:78px;border-radius:18px;background:rgba(255,255,255,0.14);border:2px solid rgba(250,204,21,0.7);color:#facc15;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 30px rgba(0,0,0,0.35);transform:rotate(-6deg)">
            ${svgIcon('shield', 38)}
          </div>
          <div style="width:78px;height:78px;border-radius:18px;background:rgba(255,255,255,0.14);border:2px solid rgba(0,216,255,0.7);color:#00d8ff;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 30px rgba(0,0,0,0.35);transform:rotate(6deg);margin-top:16px">
            ${svgIcon('comic', 38)}
          </div>
        </div>
      </section>

      <!-- 2 Modern Bento Step Cards -->
      <section aria-label="Pasos para crear">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:20px">

          <button class="hub-step-card hub-step-card--chars squishy animate-bounce-in" data-page="personajes">
            <div style="display:flex;align-items:center;justify-content:space-between;width:100%">
              <span class="hub-step-pill">PASO 1 · PERSONAJES</span>
              <div class="hub-step-icon">${svgIcon('wand', 32)}</div>
            </div>
            <div>
              <h2 class="text-headline" style="font-size:1.65rem;color:#fff;margin-bottom:6px">Crear Personajes</h2>
              <p style="font-size:0.94rem;color:rgba(255,255,255,0.9);font-weight:500;max-width:340px">
                Armalos con partes, colores, capas y armas mágicas, ¡o dibujalos con tu propia imaginación!
              </p>
            </div>
            <div style="display:inline-flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:700;font-size:0.9rem;background:rgba(255,255,255,0.22);padding:8px 16px;border-radius:999px">
              Empezar ahora ${svgIcon('arrowRight', 16)}
            </div>
          </button>

          <button class="hub-step-card hub-step-card--comics squishy animate-bounce-in" data-page="editor" style="animation-delay:0.06s">
            <div style="display:flex;align-items:center;justify-content:space-between;width:100%">
              <span class="hub-step-pill">PASO 2 · HISTORIETA</span>
              <div class="hub-step-icon">${svgIcon('comic', 32)}</div>
            </div>
            <div>
              <h2 class="text-headline" style="font-size:1.65rem;color:#fff;margin-bottom:6px">Hacer Historieta</h2>
              <p style="font-size:0.94rem;color:rgba(255,255,255,0.92);font-weight:500;max-width:340px">
                Elegí protagonista y antagonista, escribí los diálogos, agregá efectos y guardá tu cómic.
              </p>
            </div>
            <div style="display:inline-flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:700;font-size:0.9rem;background:rgba(255,255,255,0.22);padding:8px 16px;border-radius:999px">
              Abrir estudio ${svgIcon('arrowRight', 16)}
            </div>
          </button>

        </div>
      </section>

      <!-- Modern Character Cast Strip -->
      <section aria-label="Tus personajes guardados" class="studio-card" style="padding:22px">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:10px">
            ${iconBadge('backpack', '#4f46e5', '#eef2ff', 40, 20)}
            <div>
              <h2 class="text-title" style="color:var(--on-surface);font-size:1.15rem;margin:0">
                Tu Elenco (${chars.length} personajes)
              </h2>
              <p style="font-size:0.82rem;color:var(--on-surface-variant);margin-top:2px">
                Tocá cualquier personaje para llevarlo directo a tu historieta
              </p>
            </div>
          </div>
          <button class="btn btn-sm btn-surface squishy" data-page="personajes">
            ${svgIcon('plus', 16)} Crear nuevo
          </button>
        </div>

        <div style="display:flex;gap:12px;overflow-x:auto;padding:4px 2px 8px">
          ${chars.map(c => {
            const av = getCharAvatarIcon(c);
            return `
              <div class="squishy" data-page="editor"
                   style="background:#fff;border-radius:20px;border:1.5px solid var(--outline-variant);box-shadow:var(--shadow-xs);padding:14px 12px;width:146px;flex-shrink:0;cursor:pointer;text-align:center;display:flex;flex-direction:column;align-items:center">
                ${c.type === 'drawing' && c.drawingDataUrl
                  ? `<img src="${c.drawingDataUrl}" alt="${escapeHTML(c.name)}" style="width:58px;height:58px;object-fit:contain;margin-bottom:8px;border-radius:14px;background:#f8fafc;border:1px solid #eef2ff"/>`
                  : `<div style="margin-bottom:8px">${iconBadge(av.icon, av.color, av.bg, 58, 28)}</div>`
                }
                <div style="font-family:var(--font-display);font-weight:700;font-size:0.88rem;color:var(--on-surface);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%">${escapeHTML(c.name)}</div>
                <div style="display:inline-block;margin-top:6px;padding:3px 10px;border-radius:999px;font-size:0.68rem;font-weight:700;background:${c.role === 'villain' ? '#fce7f3' : '#e0f2fe'};color:${c.role === 'villain' ? '#9d174d' : '#0369a1'}">
                  ${c.role === 'villain' ? 'Antagonista' : 'Protagonista'}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

    </div>
  `;

  renderMascot(main.querySelector('.page-container'), '¡Hola! Empezá en "Crear Personajes" o pasá directo a "Hacer Historieta".');

  main.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', (e) => {
      sounds.playSparkle();
      triggerSparkleOnElement(e.currentTarget);
      const target = el.dataset.page;
      setTimeout(() => navigate(target), 120);
    });
  });
}
