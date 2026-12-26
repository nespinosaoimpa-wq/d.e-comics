/* ============================================
   CHISPA CREATIVA — Creador de Personajes Infantil
   Unificado: Armar con partes/colores/capas/armas/poderes
   O Dibujar tu propio personaje libremente.
   ============================================ */

import { triggerSparkleOnElement } from '../components/sparkle.js';
import { showToast } from '../components/modal.js';
import { sounds } from '../services/audio.js';
import { backpack } from '../services/character-backpack.js';
import { renderMascot } from '../components/mascot.js';
import {
  getDefaultPose,
  getPresetPoses,
  renderSkeleton,
  getClosestJoint,
  moveJoint,
} from '../services/skeletal-rig.js';

const SKIN_COLORS = ['#ffdbac', '#f1c27d', '#e0ac69', '#8d5524', '#ffe082', '#f8bbd0', '#c8e6c9'];
const HAIR_COLORS = ['#ffd500', '#ff007f', '#00baff', '#ff3b3b', '#9c27b0', '#4caf50', '#ff9800', '#1b1c1c', '#ffffff'];
const SHIRT_COLORS = ['#3b82f6', '#ec4899', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#00e5ff', '#1e293b', '#ffffff'];
const PANTS_COLORS = ['#1e3a8a', '#701a75', '#1e293b', '#064e3b', '#78350f', '#d32f2f', '#000000'];
const CAPE_COLORS = ['#ef4444', '#ffd500', '#3b82f6', '#ec4899', '#8b5cf6', '#10b981', '#111827', '#ffffff'];
const DRAW_COLORS = ['#111111', '#ef4444', '#ff9800', '#ffd500', '#10b981', '#00baff', '#3b82f6', '#8b5cf6', '#ec4899', '#8d5524', '#ffffff'];

const HAIR_STYLES = [
  { id: 'coletas_rosa', label: 'Coletas', icon: '👧' },
  { id: 'goku_saiyan', label: 'Pelo Rayo', icon: '💥' },
  { id: 'corona_oro', label: 'Corona', icon: '👑' },
  { id: 'anime_spiky', label: 'Pelo Puntas', icon: '👱' },
  { id: 'gorra_cool', label: 'Gorra', icon: '🧢' },
  { id: 'ninja_hood', label: 'Capucha Ninja', icon: '🥷' },
  { id: 'naruto_bandana', label: 'Vincha', icon: '🍃' },
  { id: 'yugi_anime', label: 'Pelo Estrella', icon: '🎴' },
  { id: 'saitama_bald', label: 'Sin Pelo', icon: '🦸' },
];

const EYE_STYLES = [
  { id: 'happy_star', label: 'Estrella', icon: '✨' },
  { id: 'anime', label: 'Grandes', icon: '👀' },
  { id: 'saiyan_cyan', label: 'Súper Poder', icon: '⚡' },
  { id: 'hero_mask', label: 'Antifaz', icon: '🥷' },
  { id: 'sunglasses', label: 'Anteojos', icon: '😎' },
  { id: 'sharingan_red', label: 'Rojos', icon: '👁️' },
  { id: 'saitama_derp', label: 'Graciosos', icon: '😮' },
];

const MOUTH_STYLES = [
  { id: 'smile', label: 'Sonrisa', icon: '😊' },
  { id: 'grin_teeth', label: '¡Súper Feliz!', icon: '😄' },
  { id: 'tongue', label: 'Divertida', icon: '😜' },
  { id: 'angry_grit', label: 'Valiente', icon: '😬' },
];

const WEAPONS = [
  { id: 'none', label: 'Sin Arma', icon: '✋' },
  { id: 'sword', label: 'Espada', icon: '⚔️' },
  { id: 'magic_wand', label: 'Varita Mágica', icon: '🪄' },
  { id: 'laser_sword', label: 'Sable de Luz', icon: '🌟' },
  { id: 'shield', label: 'Escudo', icon: '🛡️' },
  { id: 'hammer', label: 'Martillo', icon: '🔨' },
  { id: 'fire_orb', label: 'Bola de Fuego', icon: '🔥' },
  { id: 'star_power', label: 'Estrella', icon: '✨' },
];

const AURA_EFFECTS = [
  { id: 'none', label: 'Sin Poder', icon: '🚫' },
  { id: 'ki_golden', label: 'Brillo Dorado', icon: '✨' },
  { id: 'ki_blue', label: 'Energía Azul', icon: '⚡' },
  { id: 'fire', label: 'Fuego', icon: '🔥' },
  { id: 'cyber_purple', label: 'Magia Violeta', icon: '🔮' },
  { id: 'kamehameha', label: 'Rayo Láser', icon: '💥' },
];

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

let charState = {
  mode: 'build', // 'build' | 'draw'
  activeTab: 'Partes', // 'Partes' | 'Colores' | 'Capas' | 'Armas'
  role: 'hero', // 'hero' | 'villain'
  skinColor: '#ffdbac',
  shirtColor: '#ec4899',
  pantsColor: '#701a75',
  hairColor: '#ffd500',
  eyeColor: '#00baff',
  eyeStyle: 'happy_star',
  mouthStyle: 'smile',
  hairStyle: 'coletas_rosa',
  auraEffect: 'ki_golden',
  hasCape: true,
  capeColor: '#ef4444',
  weapon: 'magic_wand',
  name: 'Mi Héroe',
  pose: null,
  activeJoint: null,
  isDragging: false,
  // Drawing mode state
  drawColor: '#111111',
  drawSize: 10,
  drawTool: 'brush', // 'brush' | 'eraser'
  showGuide: true,
  drawHistory: [],
  hasDrawnStrokes: false,
};

export function renderPersonajes(navigate) {
  const main = document.getElementById('app-main');

  if (!charState.pose) {
    charState.pose = getDefaultPose(190, 210, 0.9);
  }

  main.innerHTML = `
    <div class="kid-page" style="padding:1rem 1.25rem;max-width:1120px;margin:0 auto;display:flex;flex-direction:column;gap:18px">

      <!-- Friendly Title & Big Mode Switch -->
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div>
          <h1 class="text-headline" style="color:var(--primary);margin:0;font-size:1.6rem">
            🦸 Paso 1: Creá tu Personaje
          </h1>
          <p style="font-size:0.95rem;color:var(--on-surface-variant);font-weight:700;margin-top:2px">
            Armalo con partes y poderes, ¡o dibujalo con tu propia imaginación!
          </p>
        </div>

        <div class="kid-mode-switch" role="tablist" aria-label="Elegir cómo crear personaje">
          <button class="btn ${charState.mode === 'build' ? 'btn-primary' : 'btn-surface'} squishy" id="mode-build-btn" role="tab" aria-selected="${charState.mode === 'build'}">
            🧩 Armar con Partes
          </button>
          <button class="btn ${charState.mode === 'draw' ? 'btn-secondary' : 'btn-surface'} squishy" id="mode-draw-btn" role="tab" aria-selected="${charState.mode === 'draw'}">
            ✏️ Dibujar mi Personaje
          </button>
        </div>
      </div>

      <!-- Main Workspace -->
      ${charState.mode === 'build' ? renderBuildMode() : renderDrawMode()}

      <!-- Saved Characters Shelf -->
      <section style="background:var(--surface-container);padding:16px;border-radius:20px;border:3px solid var(--outline-variant)">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <h2 class="text-title" style="color:var(--primary);margin:0;font-size:1.1rem">
            🎒 Mis Personajes Guardados (${backpack.getCharacters().length})
          </h2>
          <button class="btn btn-lime btn-sm squishy" id="go-to-comic-bottom-btn">
            📖 Paso 2: ¡Hacer mi Historieta! →
          </button>
        </div>
        <div id="backpack-list" style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
          ${renderBackpackList()}
        </div>
      </section>

    </div>
  `;

  renderMascot(
    main.querySelector('.kid-page'),
    charState.mode === 'build'
      ? '¡Elegí partes, colores, capa y un arma o poder! Cuando te guste, tocá "Guardar Personaje" 💾✨'
      : '¡Dibujá el personaje que quieras imaginar! Cuando termines, tocá "Guardar mi Dibujo" para usarlo en tu historieta 🎨✨'
  );

  if (charState.mode === 'build') {
    setupRigCanvas();
  } else {
    setupDrawCanvas();
  }
  setupEvents(navigate);
}

function renderBuildMode() {
  return `
    <div class="personajes-layout" style="display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start">

      <!-- Left: Character Preview + Save -->
      <div style="flex:0 0 360px;max-width:100%;display:flex;flex-direction:column;gap:12px">
        <div style="background:#fff;border-radius:24px;border:3px solid var(--outline-variant);border-bottom:6px solid var(--outline-variant);padding:12px">
          <div style="position:relative;width:100%;height:350px;background:radial-gradient(circle at 50% 45%, #fffef5 0%, #f1f5f9 100%);border-radius:16px;overflow:hidden;border:2px solid var(--outline-variant)">
            <canvas id="personaje-rig-canvas" style="width:100%;height:100%;display:block;cursor:grab;touch-action:none"></canvas>
          </div>

          <!-- 4 Simple Pose Buttons -->
          <div style="margin-top:10px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
            <button class="tag squishy" data-pose-preset="stand" style="justify-content:center;font-size:0.75rem">🧍 Normal</button>
            <button class="tag squishy" data-pose-preset="wave" style="justify-content:center;font-size:0.75rem">👋 Hola</button>
            <button class="tag squishy" data-pose-preset="run" style="justify-content:center;font-size:0.75rem">🏃 Correr</button>
            <button class="tag squishy" data-pose-preset="kamehameha" style="justify-content:center;font-size:0.75rem;background:#ffe174">💥 Poder</button>
          </div>
        </div>

        ${renderNameRoleAndSave(false)}
      </div>

      <!-- Right: 4 Simple Kid-Friendly Tabs -->
      <div style="flex:1;min-width:300px;display:flex;flex-direction:column;gap:14px">
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
          ${[
            { id: 'Partes', icon: '🧩', label: 'Partes' },
            { id: 'Colores', icon: '🎨', label: 'Colores' },
            { id: 'Capas', icon: '🧣', label: 'Capas' },
            { id: 'Armas', icon: '⚔️', label: 'Armas y Poder' },
          ].map(t => `
            <button class="btn btn-sm ${t.id === charState.activeTab ? 'btn-secondary' : 'btn-surface'} squishy"
                    data-tab-face="${t.id}"
                    style="padding:10px 8px;font-size:0.82rem;white-space:normal;line-height:1.15">
              <span>${t.icon} ${t.label}</span>
            </button>
          `).join('')}
        </div>

        <div id="face-tab-panel" style="background:var(--surface-container);padding:18px;border-radius:20px;border:3px solid var(--outline-variant)">
          ${renderTabContent()}
        </div>
      </div>

    </div>
  `;
}

function renderDrawMode() {
  return `
    <div class="personajes-layout" style="display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start">

      <!-- Left: Drawing Board -->
      <div style="flex:1;min-width:310px;display:flex;flex-direction:column;gap:12px">
        <div style="background:#fff;border-radius:24px;border:3px solid var(--outline-variant);border-bottom:6px solid var(--outline-variant);padding:14px">

          <!-- Simple Drawing Toolbar -->
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="tag squishy ${charState.drawTool === 'brush' ? 'active' : ''}" id="draw-tool-brush">✏️ Pincel</button>
              <button class="tag squishy ${charState.drawTool === 'eraser' ? 'active' : ''}" id="draw-tool-eraser">🧽 Borrador</button>
              <button class="tag squishy ${charState.showGuide ? 'active' : ''}" id="draw-toggle-guide">👤 Guía</button>
            </div>
            <div style="display:flex;gap:6px">
              <button class="tag squishy" id="draw-undo-btn">↩️ Deshacer</button>
              <button class="tag squishy" id="draw-clear-btn" style="color:#c62828">🗑️ Borrar</button>
            </div>
          </div>

          <!-- Canvas Wrapper with optional light silhouette guide -->
          <div style="position:relative;width:100%;height:380px;background:#ffffff;border-radius:16px;overflow:hidden;border:3px dashed var(--outline-variant)">
            <svg id="draw-guide-svg" viewBox="0 0 300 360"
                 style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:${charState.showGuide ? '0.18' : '0'};transition:opacity 0.2s">
              <circle cx="150" cy="78" r="42" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="8 6"/>
              <rect x="112" y="128" width="76" height="104" rx="28" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="8 6"/>
              <line x1="112" y1="148" x2="62" y2="210" stroke="#64748b" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round"/>
              <line x1="188" y1="148" x2="238" y2="210" stroke="#64748b" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round"/>
              <line x1="132" y1="232" x2="122" y2="330" stroke="#64748b" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round"/>
              <line x1="168" y1="232" x2="178" y2="330" stroke="#64748b" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round"/>
            </svg>
            <canvas id="personaje-draw-canvas" width="480" height="440"
                    style="position:relative;z-index:2;width:100%;height:100%;display:block;cursor:crosshair;touch-action:none"></canvas>
          </div>

          <!-- Colors & Brush Size -->
          <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              ${DRAW_COLORS.map(c => `
                <button class="kid-color-dot squishy ${c === charState.drawColor && charState.drawTool === 'brush' ? 'active' : ''}"
                        data-draw-color="${c}"
                        aria-label="Color ${c}"
                        style="background:${c};${c === '#ffffff' ? 'border:2px solid #cbd5e1;' : ''}"></button>
              `).join('')}
            </div>

            <div style="display:flex;gap:6px;align-items:center">
              ${[
                { size: 5, label: 'Chico' },
                { size: 11, label: 'Mediano' },
                { size: 20, label: 'Grande' },
              ].map(s => `
                <button class="tag squishy ${charState.drawSize === s.size ? 'active' : ''}" data-draw-size="${s.size}" style="font-size:0.75rem">
                  ${s.label}
                </button>
              `).join('')}
            </div>
          </div>

        </div>
      </div>

      <!-- Right: Name, Role, Save -->
      <div style="flex:0 0 320px;max-width:100%;display:flex;flex-direction:column;gap:12px">
        <div style="background:var(--primary-fixed);padding:14px;border-radius:18px;border:3px solid var(--primary-fixed-dim);font-family:var(--font-display);font-weight:700;font-size:0.88rem;color:var(--on-primary-container)">
          💡 ¡Tip mágico! Dibujá a tu personaje en el medio del cuadro. Después lo podés poner como Protagonista o Antagonista en tu historieta.
        </div>
        ${renderNameRoleAndSave(true)}
      </div>

    </div>
  `;
}

function renderNameRoleAndSave(isDrawMode) {
  return `
    <div style="background:var(--surface-container);padding:14px;border-radius:20px;border:3px solid var(--outline-variant);display:flex;flex-direction:column;gap:10px">
      <label for="char-name-input" style="font-family:var(--font-display);font-weight:800;font-size:0.85rem;color:var(--primary)">
        🏷️ Nombre de tu personaje:
      </label>
      <input type="text" id="char-name-input" value="${escapeHTML(charState.name)}" placeholder="Ej: Súper Sofía, Dragón Azul..."
             style="width:100%;padding:10px 14px;border:3px solid var(--outline-variant);border-radius:14px;font-family:var(--font-display);font-weight:800;font-size:1rem;background:#fff"/>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <button class="tag squishy ${charState.role === 'hero' ? 'active' : ''}" data-set-role="hero" style="justify-content:center;padding:8px">
          🦸 Protagonista
        </button>
        <button class="tag squishy ${charState.role === 'villain' ? 'active' : ''}" data-set-role="villain" style="justify-content:center;padding:8px">
          🦹 Antagonista
        </button>
      </div>

      <button class="btn btn-primary btn-lg squishy" id="save-backpack-btn" style="width:100%;font-size:1.05rem">
        💾 ${isDrawMode ? 'Guardar mi Dibujo' : 'Guardar Personaje'}
      </button>

      <button class="btn btn-lime squishy" id="use-in-comic-btn" style="width:100%">
        📖 Guardar y Hacer Historieta →
      </button>
    </div>
  `;
}

function getStyleOptions() {
  return {
    skinColor: charState.skinColor,
    shirtColor: charState.shirtColor,
    pantsColor: charState.pantsColor,
    hairColor: charState.hairColor,
    eyeColor: charState.eyeColor,
    eyeStyle: charState.eyeStyle,
    mouthStyle: charState.mouthStyle,
    hairStyle: charState.hairStyle,
    auraEffect: charState.auraEffect,
    hasCape: charState.hasCape,
    capeColor: charState.capeColor,
    weapon: charState.weapon,
    limbThickness: 14,
  };
}

function renderTabContent() {
  if (charState.activeTab === 'Partes') {
    return `
      <div style="display:flex;flex-direction:column;gap:16px">
        <div>
          <div class="kid-section-label">💇 Pelo o Cabeza:</div>
          <div class="kid-option-grid">
            ${HAIR_STYLES.map(h => `
              <button class="kid-card squishy ${h.id === charState.hairStyle ? 'selected' : ''}" data-hair="${h.id}">
                <span style="font-size:1.8rem">${h.icon}</span>
                <span>${h.label}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="kid-section-label">👀 Ojos:</div>
          <div class="kid-option-grid">
            ${EYE_STYLES.map(e => `
              <button class="kid-card squishy ${e.id === charState.eyeStyle ? 'selected' : ''}" data-eye="${e.id}">
                <span style="font-size:1.8rem">${e.icon}</span>
                <span>${e.label}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="kid-section-label">😊 Boca:</div>
          <div class="kid-option-grid">
            ${MOUTH_STYLES.map(m => `
              <button class="kid-card squishy ${m.id === charState.mouthStyle ? 'selected' : ''}" data-mouth="${m.id}">
                <span style="font-size:1.8rem">${m.icon}</span>
                <span>${m.label}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (charState.activeTab === 'Colores') {
    const renderColorRow = (title, colors, current, attr) => `
      <div style="background:#fff;padding:12px;border-radius:14px;border:2px solid var(--outline-variant)">
        <div style="font-family:var(--font-display);font-weight:800;font-size:0.88rem;margin-bottom:8px;color:var(--on-surface)">${title}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${colors.map(c => `
            <button class="kid-color-dot squishy ${c === current ? 'active' : ''}"
                    ${attr}="${c}"
                    aria-label="${title} ${c}"
                    style="background:${c};${c === '#ffffff' ? 'border:2px solid #cbd5e1;' : ''}"></button>
          `).join('')}
        </div>
      </div>
    `;

    return `
      <div style="display:flex;flex-direction:column;gap:12px">
        ${renderColorRow('😊 Color de Piel', SKIN_COLORS, charState.skinColor, 'data-skin')}
        ${renderColorRow('💇 Color de Pelo', HAIR_COLORS, charState.hairColor, 'data-hair-color')}
        ${renderColorRow('👕 Color de Ropa', SHIRT_COLORS, charState.shirtColor, 'data-shirt')}
        ${renderColorRow('👖 Color de Pantalón', PANTS_COLORS, charState.pantsColor, 'data-pants')}
      </div>
    `;
  }

  if (charState.activeTab === 'Capas') {
    return `
      <div style="display:flex;flex-direction:column;gap:16px">
        <div class="kid-section-label">🧣 ¿Querés ponerle Capa?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <button class="kid-card squishy ${charState.hasCape ? 'selected' : ''}" data-cape-toggle="on" style="padding:16px">
            <span style="font-size:2rem">🦸</span>
            <span>¡Sí, con Capa!</span>
          </button>
          <button class="kid-card squishy ${!charState.hasCape ? 'selected' : ''}" data-cape-toggle="off" style="padding:16px">
            <span style="font-size:2rem">👕</span>
            <span>Sin Capa</span>
          </button>
        </div>

        ${charState.hasCape ? `
          <div style="background:#fff;padding:14px;border-radius:14px;border:2px solid var(--outline-variant)">
            <div style="font-family:var(--font-display);font-weight:800;font-size:0.9rem;margin-bottom:10px">🎨 Color de la Capa:</div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              ${CAPE_COLORS.map(c => `
                <button class="kid-color-dot squishy ${c === charState.capeColor ? 'active' : ''}"
                        data-cape-color="${c}"
                        style="background:${c};${c === '#ffffff' ? 'border:2px solid #cbd5e1;' : ''}"></button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // Armas y Poderes
  return `
    <div style="display:flex;flex-direction:column;gap:16px">
      <div>
        <div class="kid-section-label">⚔️ Armas y Objetos en la Mano:</div>
        <div class="kid-option-grid">
          ${WEAPONS.map(w => `
            <button class="kid-card squishy ${w.id === charState.weapon ? 'selected' : ''}" data-weapon="${w.id}">
              <span style="font-size:1.8rem">${w.icon}</span>
              <span>${w.label}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div>
        <div class="kid-section-label">✨ Poderes y Aura Mágica:</div>
        <div class="kid-option-grid">
          ${AURA_EFFECTS.map(a => `
            <button class="kid-card squishy ${a.id === charState.auraEffect ? 'selected' : ''}" data-aura="${a.id}">
              <span style="font-size:1.8rem">${a.icon}</span>
              <span>${a.label}</span>
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderBackpackList() {
  const chars = backpack.getCharacters();
  if (chars.length === 0) {
    return '<span style="font-size:0.9rem;color:var(--outline);font-weight:700">Todavía no guardaste personajes. ¡Creá el primero!</span>';
  }

  return chars.map(c => `
    <div class="kid-char-chip" data-load-char="${escapeHTML(c.id)}"
         style="background:#fff;padding:10px 12px;border-radius:16px;border:3px solid var(--outline-variant);display:flex;align-items:center;gap:10px;flex-shrink:0;cursor:pointer;position:relative">
      ${c.type === 'drawing' && c.drawingDataUrl
        ? `<img src="${c.drawingDataUrl}" alt="${escapeHTML(c.name)}" style="width:44px;height:44px;object-fit:contain;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0"/>`
        : `<span style="font-size:2rem;width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:var(--primary-fixed);border-radius:10px">${escapeHTML(c.face || '🦸')}</span>`
      }
      <div>
        <div style="font-size:0.88rem;font-weight:900;font-family:var(--font-display)">${escapeHTML(c.name)}</div>
        <div style="font-size:0.72rem;color:var(--on-surface-variant);font-weight:700">
          ${c.role === 'villain' ? '🦹 Antagonista' : '🦸 Protagonista'} · ${c.type === 'drawing' ? 'Dibujo' : 'Armado'}
        </div>
      </div>
      <button class="del-char-btn" data-del-char="${escapeHTML(c.id)}"
              style="background:#ff1744;color:#fff;border:none;border-radius:50%;width:22px;height:22px;font-size:0.8rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center"
              title="Eliminar personaje">×</button>
    </div>
  `).join('');
}

/* ---- Build Mode Rig Canvas ---- */
function setupRigCanvas() {
  const canvas = document.getElementById('personaje-rig-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function redraw() {
    const r = canvas.parentElement.getBoundingClientRect();
    canvas.width = r.width || 340;
    canvas.height = r.height || 350;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    renderSkeleton(ctx, charState.pose, getStyleOptions(), {
      showJoints: true,
      activeJoint: charState.activeJoint,
    });
  }

  redraw();
  new ResizeObserver(redraw).observe(canvas.parentElement);

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches ? e.touches[0] : e;
    return {
      x: (touch.clientX - rect.left) * (canvas.width / rect.width),
      y: (touch.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function handleStart(e) {
    const pt = getCanvasPos(e);
    const j = getClosestJoint(charState.pose, pt, 35);
    if (j) {
      sounds.playSwoosh();
      charState.activeJoint = j;
      charState.isDragging = true;
      redraw();
      canvas.style.cursor = 'grabbing';
      e.preventDefault();
    }
  }

  function handleMove(e) {
    if (!charState.isDragging || !charState.activeJoint) return;
    e.preventDefault();
    const pt = getCanvasPos(e);
    charState.pose = moveJoint(charState.pose, charState.activeJoint, pt.x, pt.y);
    redraw();
  }

  function handleEnd() {
    if (charState.isDragging) {
      charState.isDragging = false;
      charState.activeJoint = null;
      redraw();
      canvas.style.cursor = 'grab';
    }
  }

  canvas.addEventListener('mousedown', handleStart);
  canvas.addEventListener('mousemove', handleMove);
  canvas.addEventListener('mouseup', handleEnd);
  canvas.addEventListener('mouseleave', handleEnd);
  canvas.addEventListener('touchstart', handleStart, { passive: false });
  canvas.addEventListener('touchmove', handleMove, { passive: false });
  canvas.addEventListener('touchend', handleEnd);

  document.querySelectorAll('[data-pose-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      const pKey = btn.dataset.posePreset;
      const presets = getPresetPoses(canvas.width / 2, canvas.height / 2 + 12, 0.9);
      if (presets[pKey]) {
        charState.pose = presets[pKey];
        redraw();
      }
    });
  });

  window.__redrawRigCanvas = redraw;
}

/* ---- Freehand Drawing Mode Canvas ---- */
function setupDrawCanvas() {
  const canvas = document.getElementById('personaje-draw-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  charState.drawHistory = [];
  charState.hasDrawnStrokes = false;

  const saveDrawSnapshot = () => {
    try {
      charState.drawHistory.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (charState.drawHistory.length > 20) charState.drawHistory.shift();
    } catch { /* ignore */ }
  };
  saveDrawSnapshot();

  let drawing = false;
  let lastPt = null;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    return {
      x: (pt.clientX - rect.left) * (canvas.width / rect.width),
      y: (pt.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const startDraw = (e) => {
    e.preventDefault();
    drawing = true;
    lastPt = getPos(e);
    charState.hasDrawnStrokes = true;
    ctx.beginPath();
    ctx.arc(lastPt.x, lastPt.y, (charState.drawTool === 'eraser' ? charState.drawSize * 1.6 : charState.drawSize) / 2, 0, Math.PI * 2);
    if (charState.drawTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = charState.drawColor;
    }
    ctx.fill();
  };

  const moveDraw = (e) => {
    if (!drawing || !lastPt) return;
    e.preventDefault();
    const pt = getPos(e);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (charState.drawTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = charState.drawSize * 1.8;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = charState.drawColor;
      ctx.lineWidth = charState.drawSize;
    }
    ctx.beginPath();
    ctx.moveTo(lastPt.x, lastPt.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();
    lastPt = pt;
  };

  const endDraw = () => {
    if (!drawing) return;
    drawing = false;
    lastPt = null;
    saveDrawSnapshot();
  };

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', moveDraw);
  canvas.addEventListener('mouseup', endDraw);
  canvas.addEventListener('mouseleave', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', moveDraw, { passive: false });
  canvas.addEventListener('touchend', endDraw);

  document.getElementById('draw-tool-brush')?.addEventListener('click', () => {
    sounds.playPop();
    charState.drawTool = 'brush';
    document.getElementById('draw-tool-brush')?.classList.add('active');
    document.getElementById('draw-tool-eraser')?.classList.remove('active');
  });

  document.getElementById('draw-tool-eraser')?.addEventListener('click', () => {
    sounds.playPop();
    charState.drawTool = 'eraser';
    document.getElementById('draw-tool-eraser')?.classList.add('active');
    document.getElementById('draw-tool-brush')?.classList.remove('active');
  });

  document.getElementById('draw-toggle-guide')?.addEventListener('click', (e) => {
    sounds.playPop();
    charState.showGuide = !charState.showGuide;
    e.currentTarget.classList.toggle('active', charState.showGuide);
    const svg = document.getElementById('draw-guide-svg');
    if (svg) svg.style.opacity = charState.showGuide ? '0.18' : '0';
  });

  document.getElementById('draw-undo-btn')?.addEventListener('click', () => {
    sounds.playPop();
    if (charState.drawHistory.length > 1) {
      charState.drawHistory.pop();
      const prev = charState.drawHistory[charState.drawHistory.length - 1];
      ctx.putImageData(prev, 0, 0);
    }
  });

  document.getElementById('draw-clear-btn')?.addEventListener('click', () => {
    sounds.playPop();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    charState.hasDrawnStrokes = false;
    saveDrawSnapshot();
  });

  document.querySelectorAll('[data-draw-color]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      charState.drawColor = btn.dataset.drawColor;
      charState.drawTool = 'brush';
      document.getElementById('draw-tool-brush')?.classList.add('active');
      document.getElementById('draw-tool-eraser')?.classList.remove('active');
      document.querySelectorAll('[data-draw-color]').forEach(b => b.classList.toggle('active', b === btn));
    });
  });

  document.querySelectorAll('[data-draw-size]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      charState.drawSize = parseInt(btn.dataset.drawSize, 10);
      document.querySelectorAll('[data-draw-size]').forEach(b => b.classList.toggle('active', b === btn));
    });
  });
}

function saveCurrentChar() {
  const nameInput = document.getElementById('char-name-input');
  const charName = (nameInput?.value || '').trim() || (charState.role === 'villain' ? 'Mi Antagonista' : 'Mi Héroe');
  charState.name = charName;

  if (charState.mode === 'draw') {
    const canvas = document.getElementById('personaje-draw-canvas');
    if (!canvas || !charState.hasDrawnStrokes) {
      showToast('¡Primero dibujá algo en el cuadro blanco! ✏️', 'info');
      return null;
    }
    const dataUrl = canvas.toDataURL('image/png');
    return backpack.saveCharacter({
      type: 'drawing',
      name: charName,
      role: charState.role,
      drawingDataUrl: dataUrl,
      face: '🎨',
    });
  }

  const faceIcon = WEAPONS.find(w => w.id === charState.weapon && w.id !== 'none')?.icon
    || HAIR_STYLES.find(h => h.id === charState.hairStyle)?.icon
    || '🦸';

  return backpack.saveCharacter({
    type: 'rig',
    name: charName,
    role: charState.role,
    skinColor: charState.skinColor,
    shirtColor: charState.shirtColor,
    pantsColor: charState.pantsColor,
    hairColor: charState.hairColor,
    eyeColor: charState.eyeColor,
    eyeStyle: charState.eyeStyle,
    mouthStyle: charState.mouthStyle,
    hairStyle: charState.hairStyle,
    auraEffect: charState.auraEffect,
    hasCape: charState.hasCape,
    capeColor: charState.capeColor,
    weapon: charState.weapon,
    pose: charState.pose,
    face: faceIcon,
  });
}

function setupEvents(navigate) {
  const main = document.getElementById('app-main');

  // Mode Switch
  document.getElementById('mode-build-btn')?.addEventListener('click', () => {
    if (charState.mode === 'build') return;
    sounds.playPop();
    charState.mode = 'build';
    renderPersonajes(navigate);
  });

  document.getElementById('mode-draw-btn')?.addEventListener('click', () => {
    if (charState.mode === 'draw') return;
    sounds.playPop();
    charState.mode = 'draw';
    renderPersonajes(navigate);
  });

  // Name & Role
  document.getElementById('char-name-input')?.addEventListener('input', (e) => {
    charState.name = e.target.value;
  });

  main.querySelectorAll('[data-set-role]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      charState.role = btn.dataset.setRole;
      main.querySelectorAll('[data-set-role]').forEach(b => b.classList.toggle('active', b === btn));
    });
  });

  // Build Mode Tabs
  main.querySelectorAll('[data-tab-face]').forEach(tab => {
    tab.addEventListener('click', () => {
      sounds.playPop();
      charState.activeTab = tab.dataset.tabFace;
      main.querySelectorAll('[data-tab-face]').forEach(t => {
        const isActive = t.dataset.tabFace === charState.activeTab;
        t.classList.toggle('btn-secondary', isActive);
        t.classList.toggle('btn-surface', !isActive);
      });
      const panel = document.getElementById('face-tab-panel');
      if (panel) {
        panel.innerHTML = renderTabContent();
        bindTabControls();
      }
    });
  });

  function bindTabControls() {
    const panel = document.getElementById('face-tab-panel');
    if (!panel) return;

    panel.querySelectorAll('[data-hair]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        charState.hairStyle = btn.dataset.hair;
        panel.querySelectorAll('[data-hair]').forEach(b => b.classList.toggle('selected', b === btn));
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-eye]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        charState.eyeStyle = btn.dataset.eye;
        panel.querySelectorAll('[data-eye]').forEach(b => b.classList.toggle('selected', b === btn));
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-mouth]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        charState.mouthStyle = btn.dataset.mouth;
        panel.querySelectorAll('[data-mouth]').forEach(b => b.classList.toggle('selected', b === btn));
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-skin]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        charState.skinColor = btn.dataset.skin;
        panel.querySelectorAll('[data-skin]').forEach(b => b.classList.toggle('active', b === btn));
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-hair-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        charState.hairColor = btn.dataset.hairColor;
        panel.querySelectorAll('[data-hair-color]').forEach(b => b.classList.toggle('active', b === btn));
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-shirt]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        charState.shirtColor = btn.dataset.shirt;
        panel.querySelectorAll('[data-shirt]').forEach(b => b.classList.toggle('active', b === btn));
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-pants]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        charState.pantsColor = btn.dataset.pants;
        panel.querySelectorAll('[data-pants]').forEach(b => b.classList.toggle('active', b === btn));
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-cape-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        charState.hasCape = btn.dataset.capeToggle === 'on';
        panel.innerHTML = renderTabContent();
        bindTabControls();
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-cape-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        charState.capeColor = btn.dataset.capeColor;
        panel.querySelectorAll('[data-cape-color]').forEach(b => b.classList.toggle('active', b === btn));
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-weapon]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playSparkle();
        charState.weapon = btn.dataset.weapon;
        panel.querySelectorAll('[data-weapon]').forEach(b => b.classList.toggle('selected', b === btn));
        window.__redrawRigCanvas?.();
      });
    });

    panel.querySelectorAll('[data-aura]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playSparkle();
        charState.auraEffect = btn.dataset.aura;
        panel.querySelectorAll('[data-aura]').forEach(b => b.classList.toggle('selected', b === btn));
        window.__redrawRigCanvas?.();
      });
    });
  }
  bindTabControls();

  // Save Button
  document.getElementById('save-backpack-btn')?.addEventListener('click', (e) => {
    const saved = saveCurrentChar();
    if (!saved) return;
    sounds.playFanfare();
    triggerSparkleOnElement(e.currentTarget);
    showToast(`¡"${saved.name}" guardado en tu Mochila! 🎒✨`, 'success');
    const list = document.getElementById('backpack-list');
    if (list) {
      list.innerHTML = renderBackpackList();
      bindBackpackEvents();
    }
  });

  // Save & Go to Comic
  document.getElementById('use-in-comic-btn')?.addEventListener('click', (e) => {
    const saved = saveCurrentChar();
    if (!saved) return;
    sounds.playFanfare();
    triggerSparkleOnElement(e.currentTarget);
    showToast(`¡"${saved.name}" listo para tu historieta! 📖`, 'success');
    setTimeout(() => navigate('editor'), 200);
  });

  document.getElementById('go-to-comic-bottom-btn')?.addEventListener('click', () => {
    sounds.playSparkle();
    navigate('editor');
  });

  function bindBackpackEvents() {
    main.querySelectorAll('[data-del-char]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        sounds.playPop();
        backpack.deleteCharacter(btn.dataset.delChar);
        const list = document.getElementById('backpack-list');
        if (list) {
          list.innerHTML = renderBackpackList();
          bindBackpackEvents();
        }
        showToast('Personaje eliminado 🗑️');
      });
    });

    main.querySelectorAll('[data-load-char]').forEach(card => {
      card.addEventListener('click', () => {
        const ch = backpack.getCharacters().find(c => c.id === card.dataset.loadChar);
        if (!ch || ch.type === 'drawing') return;
        sounds.playPop();
        charState.mode = 'build';
        charState.name = ch.name;
        charState.role = ch.role || 'hero';
        charState.skinColor = ch.skinColor;
        charState.shirtColor = ch.shirtColor;
        charState.pantsColor = ch.pantsColor;
        charState.hairColor = ch.hairColor;
        charState.eyeColor = ch.eyeColor;
        charState.eyeStyle = ch.eyeStyle;
        charState.mouthStyle = ch.mouthStyle;
        charState.hairStyle = ch.hairStyle;
        charState.auraEffect = ch.auraEffect || 'none';
        charState.hasCape = Boolean(ch.hasCape);
        charState.capeColor = ch.capeColor || '#ef4444';
        charState.weapon = ch.weapon || 'none';
        renderPersonajes(navigate);
        showToast(`Editando a "${ch.name}" ✏️`);
      });
    });
  }
  bindBackpackEvents();
}
