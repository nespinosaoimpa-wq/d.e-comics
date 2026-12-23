/* ============================================
   CHISPA CREATIVA — Estudio de Personajes y Creador Anime / Héroes Siglo 21
   Dragon Ball, Saitama, Yu-Gi-Oh!, Naruto & Cyberpunk Pro Engine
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
import { selectCharacterForAnim } from './animar.js';

const SKIN_COLORS = ['#ffdbac', '#f1c27d', '#e0ac69', '#8d5524', '#ffe082', '#f8bbd0', '#c8e6c9'];
const SHIRT_COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#1e293b', '#ffffff', '#00e5ff', '#ff007f'];
const PANTS_COLORS = ['#1e293b', '#334155', '#1e3a8a', '#701a75', '#064e3b', '#78350f', '#000000', '#d32f2f'];
const HAIR_COLORS = ['#ffd500', '#00baff', '#ff3b3b', '#4caf50', '#9c27b0', '#1b1c1c', '#ffffff', '#ff9800', '#ff007f'];
const EYE_COLORS = ['#00baff', '#4caf50', '#ff3b3b', '#ffd500', '#1b1c1c', '#9c27b0', '#00e5ff'];

const EYE_STYLES = [
  { id: 'saiyan_cyan', label: '⚡ Ojos Super Saiyan', icon: '⚡' },
  { id: 'sharingan_red', label: '👁️ Sharingan Mágico', icon: '👁️' },
  { id: 'saitama_derp', label: '😮 Saitama Cómico', icon: '😮' },
  { id: 'cyber_visor', label: '🕶️ Visor Cyberpunk', icon: '🕶️' },
  { id: 'anime', label: '👀 Ojos Anime Glossy', icon: '👀' },
  { id: 'hero_mask', label: '🥷 Máscara Antifaz', icon: '🥷' },
  { id: 'sunglasses', label: '😎 Lentes Cool', icon: '😎' },
  { id: 'happy_star', label: '✨ Ojos Estrella', icon: '✨' },
];

const MOUTH_STYLES = [
  { id: 'smile', label: '😊 Sonrisa Héroe', icon: '😊' },
  { id: 'grin_teeth', label: '😄 Dientes Batalla', icon: '😄' },
  { id: 'angry_grit', label: '😬 Dientes Apretados', icon: '😬' },
  { id: 'tongue', label: '😜 Sacando Lengua', icon: '😜' },
];

const HAIR_STYLES = [
  { id: 'goku_saiyan', label: '💥 Pelo Goku Saiyan', icon: '💥' },
  { id: 'saitama_bald', label: '🦸‍♂️ Saitama (Calvo/Capa)', icon: '🦸‍♂️' },
  { id: 'yugi_anime', label: '🎴 Pelo Yu-Gi-Oh!', icon: '🎴' },
  { id: 'naruto_bandana', label: '🍃 Bandana Shinobi', icon: '🍃' },
  { id: 'anime_spiky', label: '👱 Pelo Spiky', icon: '👱' },
  { id: 'coletas_rosa', label: '👧 Coletas Mágicas', icon: '👧' },
  { id: 'gorra_cool', label: '🧢 Gorra Cool', icon: '🧢' },
  { id: 'ninja_hood', label: '🥷 Capucha Ninja', icon: '🥷' },
  { id: 'corona_oro', label: '👑 Corona Real', icon: '👑' },
];

const AURA_EFFECTS = [
  { id: 'ki_golden', label: '⚡ Aura Ki Saiyan Dorado', icon: '⚡' },
  { id: 'ki_blue', label: '🌌 Aura Ki Azul God', icon: '🌌' },
  { id: 'kamehameha', label: '💥 Rayo Kamehameha', icon: '💥' },
  { id: 'fire', label: '🔥 Fuego del Dragón', icon: '🔥' },
  { id: 'cyber_purple', label: '👾 Aura Neón Cyberpunk', icon: '👾' },
  { id: 'none', label: '🚫 Sin Aura', icon: '🚫' },
];

let charState = {
  activeTab: 'Rostro',
  skinColor: '#ffdbac',
  shirtColor: '#3b82f6',
  pantsColor: '#1e293b',
  hairColor: '#ffd500',
  eyeColor: '#00baff',
  eyeStyle: 'saiyan_cyan',
  mouthStyle: 'grin_teeth',
  hairStyle: 'goku_saiyan',
  auraEffect: 'ki_golden',
  name: 'Super Héroe Anime',
  pose: null,
  activeJoint: null,
  isDragging: false,
};

export function renderPersonajes(navigate) {
  const main = document.getElementById('app-main');

  if (!charState.pose) {
    charState.pose = getDefaultPose(200, 220, 0.95);
  }

  main.innerHTML = `
    <div style="padding:1rem 1.25rem;max-width:1150px;margin:0 auto">

      <!-- Header -->
      <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-bottom:1.25rem;align-items:center">
        <h1 class="text-headline" style="color:var(--primary);margin-right:auto;display:flex;align-items:center;gap:8px">
          ⚡ Estudio Anime & Superhéroes (Goku, Saitama, Yu-Gi-Oh!)
        </h1>
      </div>

      <div class="personajes-layout" style="display:flex;gap:24px;flex-wrap:wrap">

        <!-- Skeletal Canvas Preview Card -->
        <div style="flex:0 0 380px;display:flex;flex-direction:column;gap:12px;max-width:100%">
          
          <div style="background:var(--surface-container-high);border-radius:24px;border:3px solid var(--outline-variant);padding:12px;position:relative">
            <div style="font-family:var(--font-display);font-size:0.85rem;font-weight:800;color:var(--primary);margin-bottom:8px;display:flex;align-items:center;justify-content:space-between">
              <span>🦴 Arrastra las articulaciones para posar:</span>
              <button class="btn btn-surface btn-sm squishy" id="reset-pose-btn" style="font-size:0.75rem;padding:4px 8px">
                🔄 Pose Inicial
              </button>
            </div>

            <!-- Canvas for Skeletal Rigging & Vector Face -->
            <div style="position:relative;width:100%;height:380px;background:#ffffff;border-radius:16px;overflow:hidden;border:2px solid var(--outline-variant);box-shadow:inset 0 2px 8px rgba(0,0,0,0.05)">
              <canvas id="personaje-rig-canvas" style="width:100%;height:100%;display:block;cursor:grab"></canvas>
            </div>

            <!-- Preset Poses Quick Toolbar -->
            <div style="margin-top:10px;display:flex;gap:6px;overflow-x:auto;padding-bottom:4px">
              <button class="tag squishy" data-pose-preset="kamehameha" style="font-size:0.75rem;background:#ffe174">💥 Kamehameha</button>
              <button class="tag squishy" data-pose-preset="stand" style="font-size:0.75rem">🧍 De pie</button>
              <button class="tag squishy" data-pose-preset="wave" style="font-size:0.75rem">👋 Saludar</button>
              <button class="tag squishy" data-pose-preset="run" style="font-size:0.75rem">🏃 Correr</button>
              <button class="tag squishy" data-pose-preset="jump" style="font-size:0.75rem">🦘 Saltar</button>
              <button class="tag squishy" data-pose-preset="ninja" style="font-size:0.75rem">🥷 Batalla</button>
            </div>
          </div>

          <input type="text" id="char-name-input" value="${charState.name}" placeholder="Nombre de tu personaje anime..."
                 style="width:100%;padding:10px 16px;border:3px solid var(--outline-variant);border-radius:var(--radius-full);font-family:var(--font-display);font-weight:700;text-align:center;font-size:1rem"/>

          <button class="btn btn-primary btn-lg squishy" id="save-backpack-btn">
            <span class="material-symbols-outlined icon-filled">backpack</span> Guardar en Mi Mochila 🎒
          </button>

          <button class="btn btn-secondary btn-lg squishy" id="use-in-anim-btn">
            🎬 ¡Animar este Personaje!
          </button>

          <button class="btn btn-lime btn-lg squishy" id="use-in-comic-btn">
            📖 ¡Crear Historieta con este Personaje!
          </button>
        </div>

        <!-- Customization Controls -->
        <div style="flex:1;min-width:320px;display:flex;flex-direction:column;gap:16px">

          <!-- Category Selection Tabs -->
          <div style="display:flex;gap:8px;border-bottom:2px solid var(--outline-variant);padding-bottom:8px;overflow-x:auto">
            ${['Estilos Anime', 'Rostro', 'Poderes & Aura', 'Colores'].map(tab => `
              <button class="tag ${tab === charState.activeTab ? 'active' : ''} squishy" data-tab-face="${tab}" style="font-size:0.85rem;padding:8px 14px">
                ${tab === 'Estilos Anime' ? '💥' : tab === 'Rostro' ? '👀' : tab === 'Poderes & Aura' ? '⚡' : '🎨'} ${tab}
              </button>
            `).join('')}
          </div>

          <!-- Active Tab Content Panel -->
          <div id="face-tab-panel" style="background:var(--surface-container);padding:16px;border-radius:18px;border:3px solid var(--outline-variant)">
            ${renderTabContent()}
          </div>

          <!-- My Backpack Showcase -->
          <div style="background:var(--surface-container);padding:14px;border-radius:16px;border:3px solid var(--outline-variant)">
            <h3 class="text-title" style="margin-bottom:8px;color:var(--primary)">🎒 Mi Mochila de Personajes</h3>
            <div id="backpack-list" style="display:flex;gap:10px;overflow-x:auto;padding-bottom:4px">
              ${renderBackpackList()}
            </div>
          </div>

        </div>

      </div>
    </div>
  `;

  renderMascot(main.querySelector('.personajes-layout'), "¡Elige el pelo Super Saiyan, Saitama o Yu-Gi-Oh! y dale auras de energía a tu héroe! 💥⚡✨");

  setupRigCanvas();
  setupEvents(navigate);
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
    limbThickness: 14,
  };
}

function renderTabContent() {
  if (charState.activeTab === 'Estilos Anime') {
    return `
      <div>
        <div style="font-family:var(--font-display);font-weight:800;font-size:0.9rem;color:var(--primary);margin-bottom:8px">💥 Peinados Anime & Cascos Héroe:</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(115px,1fr));gap:8px">
          ${HAIR_STYLES.map(h => `
            <div class="asset-card ${h.id === charState.hairStyle ? 'selected' : ''} squishy" data-hair="${h.id}" style="padding:10px;text-align:center;background:#fff;border-radius:12px;border:2px solid var(--outline-variant);cursor:pointer">
              <span style="font-size:1.8rem">${h.icon}</span>
              <span style="font-size:0.75rem;font-weight:800;font-family:var(--font-display);display:block;margin-top:4px;color:var(--on-surface-variant)">${h.label}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

  } else if (charState.activeTab === 'Rostro') {
    return `
      <div style="display:flex;flex-direction:column;gap:14px">
        
        <!-- Ojos -->
        <div>
          <div style="font-family:var(--font-display);font-weight:800;font-size:0.9rem;color:var(--primary);margin-bottom:8px">👀 Estilo de Ojos Anime & Poderes:</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(115px,1fr));gap:8px">
            ${EYE_STYLES.map(e => `
              <div class="asset-card ${e.id === charState.eyeStyle ? 'selected' : ''} squishy" data-eye="${e.id}" style="padding:10px;text-align:center;background:#fff;border-radius:12px;border:2px solid var(--outline-variant);cursor:pointer">
                <span style="font-size:1.8rem">${e.icon}</span>
                <span style="font-size:0.75rem;font-weight:800;font-family:var(--font-display);display:block;margin-top:4px;color:var(--on-surface-variant)">${e.label}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Boca / Expresión -->
        <div>
          <div style="font-family:var(--font-display);font-weight:800;font-size:0.9rem;color:var(--primary);margin-bottom:8px">👄 Expresión de Boca:</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(115px,1fr));gap:8px">
            ${MOUTH_STYLES.map(m => `
              <div class="asset-card ${m.id === charState.mouthStyle ? 'selected' : ''} squishy" data-mouth="${m.id}" style="padding:10px;text-align:center;background:#fff;border-radius:12px;border:2px solid var(--outline-variant);cursor:pointer">
                <span style="font-size:1.8rem">${m.icon}</span>
                <span style="font-size:0.75rem;font-weight:800;font-family:var(--font-display);display:block;margin-top:4px;color:var(--on-surface-variant)">${m.label}</span>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    `;

  } else if (charState.activeTab === 'Poderes & Aura') {
    return `
      <div>
        <div style="font-family:var(--font-display);font-weight:800;font-size:0.9rem;color:var(--primary);margin-bottom:8px">⚡ Auras de Energía & Super Poderes:</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:8px">
          ${AURA_EFFECTS.map(a => `
            <div class="asset-card ${a.id === charState.auraEffect ? 'selected' : ''} squishy" data-aura="${a.id}" style="padding:10px;text-align:center;background:#fff;border-radius:12px;border:2px solid var(--outline-variant);cursor:pointer">
              <span style="font-size:1.8rem">${a.icon}</span>
              <span style="font-size:0.75rem;font-weight:800;font-family:var(--font-display);display:block;margin-top:4px;color:var(--on-surface-variant)">${a.label}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

  } else {
    // Colores
    return `
      <div style="display:flex;flex-direction:column;gap:10px">
        
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:0.8rem;font-weight:800;width:75px">Piel:</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${SKIN_COLORS.map(c => `
              <button class="color-swatch ${c === charState.skinColor ? 'active' : ''} squishy" data-skin="${c}" style="background:${c};width:26px;height:26px;border-radius:50%;border:2px solid ${c==='#ffffff'?'#ccc':'transparent'}"></button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:0.8rem;font-weight:800;width:75px">Cabello:</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${HAIR_COLORS.map(c => `
              <button class="color-swatch ${c === charState.hairColor ? 'active' : ''} squishy" data-hair-color="${c}" style="background:${c};width:26px;height:26px;border-radius:50%;border:2px solid ${c==='#ffffff'?'#ccc':'transparent'}"></button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:0.8rem;font-weight:800;width:75px">Ojos:</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${EYE_COLORS.map(c => `
              <button class="color-swatch ${c === charState.eyeColor ? 'active' : ''} squishy" data-eye-color="${c}" style="background:${c};width:26px;height:26px;border-radius:50%;border:2px solid ${c==='#ffffff'?'#ccc':'transparent'}"></button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:0.8rem;font-weight:800;width:75px">Traje/Camiseta:</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${SHIRT_COLORS.map(c => `
              <button class="color-swatch ${c === charState.shirtColor ? 'active' : ''} squishy" data-shirt="${c}" style="background:${c};width:26px;height:26px;border-radius:50%;border:2px solid ${c==='#ffffff'?'#ccc':'transparent'}"></button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:0.8rem;font-weight:800;width:75px">Pantalón:</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${PANTS_COLORS.map(c => `
              <button class="color-swatch ${c === charState.pantsColor ? 'active' : ''} squishy" data-pants="${c}" style="background:${c};width:26px;height:26px;border-radius:50%;border:2px solid ${c==='#ffffff'?'#ccc':'transparent'}"></button>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  }
}

function setupRigCanvas() {
  const canvas = document.getElementById('personaje-rig-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function redraw() {
    const r = canvas.parentElement.getBoundingClientRect();
    canvas.width = r.width || 350;
    canvas.height = r.height || 380;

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

  // Preset poses listeners
  document.querySelectorAll('[data-pose-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      const pKey = btn.dataset.posePreset;
      const presets = getPresetPoses(canvas.width / 2, canvas.height / 2 + 10, 0.95);
      if (presets[pKey]) {
        charState.pose = presets[pKey];
        redraw();
        showToast(`Pose cambiada: ${btn.textContent} ✨`);
      }
    });
  });

  // Reset pose
  document.getElementById('reset-pose-btn')?.addEventListener('click', () => {
    sounds.playPop();
    charState.pose = getDefaultPose(canvas.width / 2, canvas.height / 2 + 10, 0.95);
    redraw();
  });

  window.__redrawRigCanvas = redraw;
}

function renderBackpackList() {
  const chars = backpack.getCharacters();
  if (chars.length === 0) return '<span style="font-size:0.85rem;color:var(--outline)">Aún no tienes personajes en la mochila.</span>';

  return chars.map(c => `
    <div style="background:#fff;padding:8px 12px;border-radius:12px;border:2px solid var(--outline-variant);display:flex;align-items:center;gap:6px;flex-shrink:0;position:relative">
      <span style="font-size:1.8rem">${c.face || '💥'}</span>
      <div>
        <div style="font-size:0.8rem;font-weight:800;font-family:var(--font-display)">${c.name}</div>
        <div style="font-size:0.65rem;color:var(--outline)">${c.style || 'Anime Pro'}</div>
      </div>
      <button class="del-char-btn" data-del-char="${c.id}" style="background:#ff1744;color:#fff;border:none;border-radius:50%;width:18px;height:18px;font-size:0.7rem;font-weight:900;cursor:pointer;margin-left:4px;display:flex;align-items:center;justify-content:center" title="Eliminar de la mochila">×</button>
    </div>
  `).join('');
}

function saveCurrentChar() {
  const nameInput = document.getElementById('char-name-input');
  const charName = nameInput?.value || 'Super Héroe Anime';

  const savedChar = backpack.saveCharacter({
    name: charName,
    style: 'Anime Pro 21st',
    skinColor: charState.skinColor,
    shirtColor: charState.shirtColor,
    pantsColor: charState.pantsColor,
    hairColor: charState.hairColor,
    eyeColor: charState.eyeColor,
    eyeStyle: charState.eyeStyle,
    mouthStyle: charState.mouthStyle,
    hairStyle: charState.hairStyle,
    auraEffect: charState.auraEffect,
    pose: charState.pose,
    face: charState.hairStyle === 'goku_saiyan' ? '💥' : charState.hairStyle === 'yugi_anime' ? '🎴' : charState.hairStyle === 'saitama_bald' ? '🦸‍♂️' : '⚡'
  });

  if (savedChar && savedChar.id) {
    selectCharacterForAnim(savedChar.id);
  }

  return charName;
}

function setupEvents(navigate) {
  const main = document.getElementById('app-main');

  function bindBackpackDeleteEvents() {
    main.querySelectorAll('[data-del-char]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        sounds.playPop();
        const id = btn.dataset.delChar;
        backpack.deleteCharacter(id);
        const list = document.getElementById('backpack-list');
        if (list) list.innerHTML = renderBackpackList();
        bindBackpackDeleteEvents();
        showToast('Personaje eliminado de la mochila 🗑️');
      });
    });
  }

  // Sub-tab selection (Estilos Anime, Rostro, Poderes & Aura, Colores)
  main.querySelectorAll('[data-tab-face]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      charState.activeTab = btn.dataset.tabFace;
      document.getElementById('face-tab-panel').innerHTML = renderTabContent();
      main.querySelectorAll('[data-tab-face]').forEach(b => b.classList.toggle('active', b.dataset.tabFace === charState.activeTab));
      setupTabPanelEvents();
    });
  });

  setupTabPanelEvents();
  bindBackpackDeleteEvents();

  function setupTabPanelEvents() {
    const panel = document.getElementById('face-tab-panel');
    if (!panel) return;

    // Eye styles
    panel.querySelectorAll('[data-eye]').forEach(card => {
      card.addEventListener('click', () => {
        sounds.playPop();
        charState.eyeStyle = card.dataset.eye;
        if (window.__redrawRigCanvas) window.__redrawRigCanvas();
        panel.querySelectorAll('[data-eye]').forEach(c => c.classList.toggle('selected', c.dataset.eye === charState.eyeStyle));
      });
    });

    // Mouth styles
    panel.querySelectorAll('[data-mouth]').forEach(card => {
      card.addEventListener('click', () => {
        sounds.playPop();
        charState.mouthStyle = card.dataset.mouth;
        if (window.__redrawRigCanvas) window.__redrawRigCanvas();
        panel.querySelectorAll('[data-mouth]').forEach(c => c.classList.toggle('selected', c.dataset.mouth === charState.mouthStyle));
      });
    });

    // Hair styles
    panel.querySelectorAll('[data-hair]').forEach(card => {
      card.addEventListener('click', () => {
        sounds.playPop();
        charState.hairStyle = card.dataset.hair;
        if (window.__redrawRigCanvas) window.__redrawRigCanvas();
        panel.querySelectorAll('[data-hair]').forEach(c => c.classList.toggle('selected', c.dataset.hair === charState.hairStyle));
      });
    });

    // Aura effects
    panel.querySelectorAll('[data-aura]').forEach(card => {
      card.addEventListener('click', () => {
        sounds.playSparkle();
        charState.auraEffect = card.dataset.aura;
        if (window.__redrawRigCanvas) window.__redrawRigCanvas();
        panel.querySelectorAll('[data-aura]').forEach(c => c.classList.toggle('selected', c.dataset.aura === charState.auraEffect));
      });
    });

    // Colors
    panel.querySelectorAll('[data-skin]').forEach(sw => {
      sw.addEventListener('click', () => {
        sounds.playPop();
        charState.skinColor = sw.dataset.skin;
        if (window.__redrawRigCanvas) window.__redrawRigCanvas();
      });
    });
    panel.querySelectorAll('[data-shirt]').forEach(sw => {
      sw.addEventListener('click', () => {
        sounds.playPop();
        charState.shirtColor = sw.dataset.shirt;
        if (window.__redrawRigCanvas) window.__redrawRigCanvas();
      });
    });
    panel.querySelectorAll('[data-pants]').forEach(sw => {
      sw.addEventListener('click', () => {
        sounds.playPop();
        charState.pantsColor = sw.dataset.pants;
        if (window.__redrawRigCanvas) window.__redrawRigCanvas();
      });
    });
    panel.querySelectorAll('[data-hair-color]').forEach(sw => {
      sw.addEventListener('click', () => {
        sounds.playPop();
        charState.hairColor = sw.dataset.hairColor;
        if (window.__redrawRigCanvas) window.__redrawRigCanvas();
      });
    });
    panel.querySelectorAll('[data-eye-color]').forEach(sw => {
      sw.addEventListener('click', () => {
        sounds.playPop();
        charState.eyeColor = sw.dataset.eyeColor;
        if (window.__redrawRigCanvas) window.__redrawRigCanvas();
      });
    });
  }

  // Save to Backpack
  document.getElementById('save-backpack-btn')?.addEventListener('click', (e) => {
    sounds.playFanfare();
    triggerSparkleOnElement(e.currentTarget);
    const savedName = saveCurrentChar();

    const backpackList = document.getElementById('backpack-list');
    if (backpackList) backpackList.innerHTML = renderBackpackList();
    bindBackpackDeleteEvents();
    showToast(`¡"${savedName}" guardado en tu Mochila! 🎒✨`, 'success');
  });

  // Use in Animation Shortcut Button
  document.getElementById('use-in-anim-btn')?.addEventListener('click', (e) => {
    sounds.playFanfare();
    triggerSparkleOnElement(e.currentTarget);
    const savedName = saveCurrentChar();
    showToast(`¡"${savedName}" guardado! Abriendo estudio de animación... 🎬✨`, 'success');
    if (navigate) navigate('animar');
  });

  // Use in Comic Shortcut Button
  document.getElementById('use-in-comic-btn')?.addEventListener('click', (e) => {
    sounds.playFanfare();
    triggerSparkleOnElement(e.currentTarget);
    const savedName = saveCurrentChar();
    showToast(`¡"${savedName}" guardado! Abriendo editor de historietas... 📖✨`, 'success');
    if (navigate) navigate('editor');
  });
}
