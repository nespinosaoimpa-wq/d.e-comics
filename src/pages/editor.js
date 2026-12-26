/* ============================================
   CHISPA CREATIVA — Creador de Historietas Infantil
   Súper intuitivo: elegí Protagonista y Antagonista,
   agregá diálogos, fondos y efectos, y guardá tu cómic.
   ============================================ */

import { triggerSparkleOnElement } from '../components/sparkle.js';
import { showToast, showModal } from '../components/modal.js';
import { sounds } from '../services/audio.js';
import { backpack } from '../services/character-backpack.js';
import { renderMascot } from '../components/mascot.js';
import { getPresetPoses, getClosestJoint, moveJoint } from '../services/skeletal-rig.js';
import { renderCharacterOnPanel } from '../services/character-renderer.js';
import { renderMangaBackground } from '../services/manga-backgrounds.js';
import { renderMangaEffect } from '../services/manga-fx.js';
import { exportComicToPNG } from '../services/comic-exporter.js';
import { svgIcon, iconBadge, getCharAvatarIcon } from '../components/icons.js';

const STORAGE_KEY = 'chispa_comic_editor_v2';
const MAX_HISTORY = 25;

/* ---- Heroic Marvel-Inspired Themes ---- */
const COMIC_THEMES = [
  { id: 'marvel_action', label: 'Marvel Action Rojo', inkColor: '#0f172a', pageBg: '#ffffff', borderWidth: 4, headerBg: '#e62429', headerText: 'CHISPA COMICS' },
  { id: 'stark_blue', label: 'Stark Tech Azul', inkColor: '#0f172a', pageBg: '#ffffff', borderWidth: 4, headerBg: '#0284c7', headerText: 'AVENGERS EDITION' },
  { id: 'bw_classic', label: 'Manga Blanco y Negro', inkColor: '#0f172a', pageBg: '#ffffff', borderWidth: 5, headerBg: '#0f172a', headerText: 'MANGA CLÁSICO' },
  { id: 'spider_verse', label: 'Spider-Verse Neón', inkColor: '#00d8ff', pageBg: '#0f172a', borderWidth: 4, headerBg: '#7c3aed', headerText: 'MULTIVERSO' },
];

/* ---- Simple Layouts ---- */
const COMIC_LAYOUTS = [
  { id: 'splash_full', label: '1 Cuadro Grande', count: 1, structure: 'splash' },
  { id: 'two_panels', label: '2 Cuadros', count: 2, structure: 'grid-2x2' },
  { id: 'impact_focus', label: '3 Cuadros', count: 3, structure: 'impact-focus' },
  { id: 'classic_4', label: '4 Cuadros', count: 4, structure: 'grid-2x2' },
];

const BUBBLE_TYPES = [
  { id: 'speech', label: 'Dice', icon: 'chat', cssClass: 'manga-bubble--speech' },
  { id: 'thought', label: 'Piensa', icon: 'cloud', cssClass: 'manga-bubble--thought' },
  { id: 'shout', label: '¡Grita!', icon: 'shout', cssClass: 'manga-bubble--shout' },
  { id: 'narration', label: 'Historia', icon: 'comic', cssClass: 'manga-bubble--narration' },
];

const KID_BACKGROUNDS = [
  { id: 'city_sunset', label: 'Atardecer' },
  { id: 'city_night', label: 'Ciudad Noche' },
  { id: 'space_cosmic', label: 'Espacio' },
  { id: 'forest_dark', label: 'Bosque Mágico' },
  { id: 'battle_arena', label: 'Arena Batalla' },
  { id: 'battle_explosion', label: 'Explosión' },
  { id: 'volcano_lair', label: 'Volcán' },
  { id: 'ocean_dramatic', label: 'Océano' },
  { id: 'dojo_interior', label: 'Dojo' },
  { id: 'speed_radial', label: 'Velocidad' },
];

const KID_EFFECTS = [
  { id: 'speed_lines_radial', label: 'Acción', icon: 'shout', color: '#4f46e5', bg: '#eef2ff' },
  { id: 'energy_lightning', label: 'Rayos', icon: 'bolt', color: '#0284c7', bg: '#e0f2fe' },
  { id: 'energy_aura_fire', label: 'Fuego', icon: 'fire', color: '#dc2626', bg: '#fee2e2' },
  { id: 'impact_shockwave', label: 'Choque', icon: 'star', color: '#d97706', bg: '#fef3c7' },
  { id: 'atmosphere_rain', label: 'Lluvia', icon: 'rain', color: '#0891b2', bg: '#cffafe' },
  { id: 'atmosphere_embers', label: 'Chispas', icon: 'sparkle', color: '#db2777', bg: '#fce7f3' },
];

const KID_SFX = [
  { label: '¡BOOM!', text: '¡BOOM!', style: 'impact', color: '#ff1744' },
  { label: '¡ZAP!', text: '¡ZAP!', style: 'impact', color: '#ffd500' },
  { label: '¡POW!', text: '¡POW!', style: 'impact', color: '#ff9100' },
  { label: '¡CRACK!', text: '¡CRACK!', style: 'impact', color: '#ffffff' },
  { label: '¡MAGIA!', text: '¡MAGIA!', style: 'energy', color: '#00e5ff' },
  { label: 'WHOOSH', text: 'WHOOSH', style: 'subtle', color: '#ffe174' },
];

const KID_STICKERS = [
  { label: 'Espada', emoji: '⚔️' },
  { label: 'Varita', emoji: '🪄' },
  { label: 'Escudo', emoji: '🛡️' },
  { label: 'Rayo', emoji: '⚡' },
  { label: 'Fuego', emoji: '🔥' },
  { label: 'Estrella', emoji: '⭐' },
  { label: 'Dragón', emoji: '🐉' },
  { label: 'Unicornio', emoji: '🦄' },
];

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getDefaultState() {
  return {
    vignettes: [],
    selectedVig: 0,
    activeTab: 'Personajes', // 'Personajes' | 'Diálogos' | 'Efectos' | 'Estilo'
    currentTheme: COMIC_THEMES[0],
    currentLayout: COMIC_LAYOUTS[3], // 4 Cuadros
    panelBorder: 'manga-heavy',
    pageTexture: 'clean',
    comicTitle: '¡MI GRAN AVENTURA!',
    comicIssue: 'Nº 1',
    draftBubbleText: '',
    draftBubbleType: 'speech',
    customSfxText: '¡SUPER!',
    customSfxColor: '#ffd500',
    activeJoint: null,
    activeJointTarget: null,
    isDraggingJoint: false,
  };
}

let editorState = getDefaultState();
let undoStack = [];
let hasLoadedFromStorage = false;
let saveTimer = null;
let navigateFn = () => {};

function persistState() {
  try {
    const snapshot = {
      vignettes: editorState.vignettes,
      selectedVig: editorState.selectedVig,
      themeId: editorState.currentTheme.id,
      layoutId: editorState.currentLayout.id,
      comicTitle: editorState.comicTitle,
      comicIssue: editorState.comicIssue,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch { /* ignore */ }
}

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(persistState, 250);
}

function loadStateFromStorage() {
  if (hasLoadedFromStorage) return;
  hasLoadedFromStorage = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (Array.isArray(saved.vignettes) && saved.vignettes.length > 0) {
      editorState.vignettes = saved.vignettes;
      editorState.selectedVig = Math.min(saved.selectedVig || 0, saved.vignettes.length - 1);
    }
    const theme = COMIC_THEMES.find(t => t.id === saved.themeId);
    if (theme) editorState.currentTheme = theme;
    const layout = COMIC_LAYOUTS.find(l => l.id === saved.layoutId);
    if (layout) editorState.currentLayout = layout;
    if (typeof saved.comicTitle === 'string') editorState.comicTitle = saved.comicTitle;
    if (typeof saved.comicIssue === 'string') editorState.comicIssue = saved.comicIssue;
  } catch { /* ignore */ }
}

function pushUndoSnapshot() {
  const snap = deepClone({
    vignettes: editorState.vignettes,
    selectedVig: editorState.selectedVig,
    themeId: editorState.currentTheme.id,
    layoutId: editorState.currentLayout.id,
    comicTitle: editorState.comicTitle,
    comicIssue: editorState.comicIssue,
  });
  undoStack.push(snap);
  if (undoStack.length > MAX_HISTORY) undoStack.shift();
}

function performUndo() {
  if (undoStack.length === 0) {
    showToast('No hay nada para deshacer', 'info');
    return;
  }
  const snap = undoStack.pop();
  editorState.vignettes = snap.vignettes;
  editorState.selectedVig = Math.min(snap.selectedVig, Math.max(0, snap.vignettes.length - 1));
  editorState.currentTheme = COMIC_THEMES.find(t => t.id === snap.themeId) || editorState.currentTheme;
  editorState.currentLayout = COMIC_LAYOUTS.find(l => l.id === snap.layoutId) || editorState.currentLayout;
  editorState.comicTitle = snap.comicTitle;
  editorState.comicIssue = snap.comicIssue;
  persistState();
  renderEditor(navigateFn);
  showToast('Listo, deshecho ↩️', 'info');
}

function createVignette(num) {
  const myChars = backpack.getCharacters();
  const heroes = myChars.filter(c => c.role !== 'villain');
  const villains = myChars.filter(c => c.role === 'villain');
  const char1 = heroes[0] ? deepClone(heroes[0]) : (myChars[0] ? deepClone(myChars[0]) : null);
  const char2 = villains[0] ? deepClone(villains[0]) : (myChars[1] ? deepClone(myChars[1]) : null);
  const bgIdx = (num - 1) % KID_BACKGROUNDS.length;

  return {
    id: Date.now() + num,
    background: KID_BACKGROUNDS[bgIdx].id,
    charLeft: char1,
    charRight: num % 2 === 0 ? char2 : null,
    poseLeft: null,
    poseRight: null,
    flipLeft: false,
    flipRight: false,
    refW: null,
    refH: null,
    items: [],
    bubbles: num === 1 ? [{ text: '¡Empieza la aventura!', type: 'speech', x: 8, y: 12 }] : [],
    activeEffects: [],
    sfx: [],
  };
}

function getSelectedVig() {
  if (editorState.selectedVig >= editorState.vignettes.length) {
    editorState.selectedVig = Math.max(0, editorState.vignettes.length - 1);
  }
  return editorState.vignettes[editorState.selectedVig];
}

function flipPoseHorizontally(pose, centerX) {
  if (!pose) return pose;
  const flipped = {};
  for (const key of Object.keys(pose)) {
    const pt = pose[key];
    if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
      flipped[key] = { ...pt, x: centerX - (pt.x - centerX) };
    } else {
      flipped[key] = pt;
    }
  }
  return flipped;
}

function getVignetteLayoutStyle(i, structure) {
  if (structure === 'splash') return { flex: '1 1 100%', minHeight: '440px', minWidth: '240px' };
  if (structure === 'impact-focus' && i === 0) return { flex: '1 1 100%', minHeight: '320px', minWidth: '240px' };
  return { flex: '1 1 calc(50% - 8px)', minHeight: '260px', minWidth: '230px' };
}

/* ---- Main Render ---- */
export function renderEditor(navigate) {
  if (navigate) navigateFn = navigate;
  loadStateFromStorage();

  const main = document.getElementById('app-main');
  const theme = editorState.currentTheme;

  if (editorState.vignettes.length === 0) {
    editorState.vignettes = Array.from({ length: editorState.currentLayout.count }, (_, i) => createVignette(i + 1));
    scheduleSave();
  }

  main.innerHTML = `
    <div class="editor-layout">

      <!-- Floating Glass Top Bar -->
      <div class="editor-top-bar">
        <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:200px">
          <span style="width:38px;height:38px;border-radius:12px;background:var(--grad-brand);color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0">${svgIcon('comic', 20)}</span>
          <input type="text" id="comic-title-input" value="${escapeHTML(editorState.comicTitle)}"
                 aria-label="Título de tu historieta"
                 placeholder="Título de tu historieta..."
                 style="border:1.5px solid var(--outline-variant);background:#f8fafc;border-radius:12px;padding:7px 14px;font-family:var(--font-display);font-size:1.05rem;font-weight:700;color:var(--on-surface);width:100%;max-width:320px"/>
        </div>

        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <button class="btn btn-surface btn-sm squishy" id="undo-btn" title="Deshacer" ${undoStack.length === 0 ? 'disabled' : ''}>
            ${svgIcon('undo', 16)} Deshacer
          </button>
          <button class="btn btn-secondary btn-sm squishy" id="preview-comic-btn">
            ${svgIcon('eye', 16)} Ver Grande
          </button>
          <button class="btn btn-lime btn-sm squishy" id="export-png-btn">
            ${svgIcon('download', 16)} Guardar Foto
          </button>
        </div>
      </div>

      <!-- Workspace + 4-Step Floating Dock -->
      <div class="editor-content">

        <!-- Left: Modern Bright Studio Canvas -->
        <div class="editor-viewport">

          <!-- Floating Panel Controls Pill Bar -->
          <div style="width:100%;max-width:900px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;background:rgba(255,255,255,0.88);backdrop-filter:blur(12px);padding:8px 14px;border-radius:16px;border:1px solid rgba(15,23,42,0.07);box-shadow:var(--shadow-xs)">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span style="color:var(--on-surface-variant);font-family:var(--font-display);font-weight:700;font-size:0.8rem">Cuadros:</span>
              ${COMIC_LAYOUTS.map(l => `
                <button class="tag squishy ${l.id === editorState.currentLayout.id ? 'active' : ''}" data-set-layout="${l.id}" style="font-size:0.76rem;padding:5px 11px">
                  ${l.count}
                </button>
              `).join('')}
              <button class="tag squishy" id="add-vig-btn" style="font-size:0.76rem;padding:5px 11px;background:var(--lime-container);border-color:#a7f3d0;color:#065f46">
                ${svgIcon('plus', 14)} Agregar
              </button>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span style="color:var(--primary);font-family:var(--font-display);font-weight:700;font-size:0.8rem">
                Cuadro ${editorState.selectedVig + 1}:
              </span>
              <button class="tag squishy" id="dup-vig-btn" style="font-size:0.74rem;padding:5px 9px">${svgIcon('copy', 14)} Copiar</button>
              <button class="tag squishy" id="move-left-btn" style="font-size:0.74rem;padding:5px 8px" ${editorState.selectedVig === 0 ? 'disabled' : ''}>${svgIcon('arrowLeft', 14)}</button>
              <button class="tag squishy" id="move-right-btn" style="font-size:0.74rem;padding:5px 8px" ${editorState.selectedVig >= editorState.vignettes.length - 1 ? 'disabled' : ''}>${svgIcon('arrowRight', 14)}</button>
              <button class="tag squishy" id="del-vig-btn" style="font-size:0.74rem;padding:5px 9px;color:var(--error)" ${editorState.vignettes.length <= 1 ? 'disabled' : ''}>${svgIcon('trash', 14)} Borrar</button>
            </div>
          </div>

          <!-- Comic Cover Sheet -->
          <div style="width:100%;max-width:900px;border-radius:18px;overflow:hidden;box-shadow:var(--shadow-lg)">
            <div style="background:${theme.headerBg};color:#fff;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px">
              <span id="cover-title-preview" style="font-family:var(--font-comic);font-size:1.6rem;font-weight:900;letter-spacing:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
                ${escapeHTML(editorState.comicTitle)}
              </span>
              <span style="font-family:var(--font-display);font-size:0.85rem;background:rgba(255,255,255,0.92);color:#0f172a;padding:3px 12px;border-radius:999px;font-weight:700;flex-shrink:0">
                ${escapeHTML(editorState.comicIssue)}
              </span>
            </div>

            <div id="comic-canvas" class="manga-page" style="padding:14px;background:${theme.pageBg};border-radius:0;box-shadow:none;display:flex;flex-direction:column;gap:10px;min-height:420px;position:relative">
              <div style="display:flex;flex-wrap:wrap;gap:10px;width:100%">
                ${renderVignettes(false)}
              </div>
            </div>
          </div>

          <div style="color:#94a3b8;font-size:0.78rem;font-family:var(--font-body);font-weight:600;text-align:center">
            Tocá un cuadro para editarlo · Arrastrá los globos, palabras y objetos donde quieras
          </div>
        </div>

        <!-- Right: 4 Super Clear Floating Inspector Tabs -->
        <div class="editor-panel">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:10px;background:#f8fafc;border-bottom:1px solid var(--outline-variant)">
            ${[
              { id: 'Personajes', icon: 'hero', label: 'Personajes' },
              { id: 'Diálogos', icon: 'chat', label: 'Diálogos' },
              { id: 'Efectos', icon: 'bolt', label: 'Efectos' },
              { id: 'Estilo', icon: 'palette', label: 'Estilo' },
            ].map(tab => `
              <button class="btn btn-sm ${tab.id === editorState.activeTab ? 'btn-primary' : 'btn-surface'} squishy"
                      data-tab="${tab.id}"
                      style="padding:8px 4px;font-size:0.72rem;flex-direction:column;gap:4px;border-radius:14px">
                ${svgIcon(tab.icon, 18)}
                <span>${tab.label}</span>
              </button>
            `).join('')}
          </div>
          <div class="editor-panel-content" id="panel-content" style="flex:1;overflow-y:auto;padding:14px">
            ${renderPanelContent()}
          </div>
        </div>

      </div>
    </div>
  `;

  renderMascot(
    main.querySelector('.editor-layout'),
    '¡Tocá un cuadro y elegí tu Protagonista y Antagonista! Después agregá diálogos y efectos mágicos 💬⚡'
  );

  setupEditorEvents();
  renderAllVignetteCanvases(false);
}

/* ---- Render Vignettes ---- */
function renderVignettes(isPreview = false) {
  const structure = editorState.currentLayout.structure;
  const theme = editorState.currentTheme;
  const prefix = isPreview ? 'preview-' : '';

  return editorState.vignettes.map((vig, i) => {
    const isSelected = !isPreview && i === editorState.selectedVig;
    const layoutStyle = getVignetteLayoutStyle(i, structure);

    return `
      <div class="vignette manga-heavy ${isSelected ? 'selected' : ''}"
           ${isPreview ? '' : `data-vig="${i}"`}
           style="position:relative;background:#111;min-height:${layoutStyle.minHeight};flex:${layoutStyle.flex};min-width:${layoutStyle.minWidth};overflow:hidden">

        <canvas id="${prefix}vig-canvas-${i}" style="position:absolute;inset:0;width:100%;height:100%;${isSelected ? 'cursor:grab;touch-action:none' : 'pointer-events:none'}"></canvas>
        <canvas id="${prefix}vig-fx-${i}" class="vignette-fx-layer" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas>

        <!-- Clear Panel Number -->
        <div style="position:absolute;top:8px;left:8px;padding:2px 8px;background:${isSelected ? 'var(--secondary)' : theme.inkColor};color:#fff;border-radius:6px;font-family:var(--font-display);font-weight:900;font-size:0.75rem;z-index:6">
          Cuadro ${i + 1}
        </div>

        <!-- Stickers -->
        ${(vig.items || []).map((it, itemIdx) => `
          <div class="item-sticker"
               ${isPreview ? '' : `data-drag-kind="items" data-drag-vig="${i}" data-drag-idx="${itemIdx}"`}
               style="position:absolute;top:${it.y}%;left:${it.x}%;font-size:2.4rem;filter:drop-shadow(2px 4px 8px rgba(0,0,0,0.45));z-index:4;${isPreview ? '' : 'cursor:move;touch-action:none;user-select:none'}">
            ${escapeHTML(it.emoji)}
            ${isPreview ? '' : `<span class="overlay-del-btn" data-del-kind="items" data-del-vig="${i}" data-del-idx="${itemIdx}" title="Quitar">×</span>`}
          </div>
        `).join('')}

        <!-- Speech Bubbles -->
        ${(vig.bubbles || []).map((b, bi) => {
          const bubbleType = BUBBLE_TYPES.find(t => t.id === b.type) || BUBBLE_TYPES[0];
          return `
            <div class="manga-bubble ${bubbleType.cssClass}"
                 ${isPreview ? '' : `data-drag-kind="bubbles" data-drag-vig="${i}" data-drag-idx="${bi}"`}
                 style="top:${b.y}%;left:${b.x}%;${isPreview ? 'cursor:default' : ''}">
              ${isPreview ? '' : `
                <span class="overlay-del-btn" style="opacity:1" data-del-kind="bubbles" data-del-vig="${i}" data-del-idx="${bi}" title="Borrar globo">×</span>
              `}
              <span>${escapeHTML(b.text)}</span>
            </div>
          `;
        }).join('')}

        <!-- Action Words (SFX) -->
        ${(vig.sfx || []).map((sf, si) => `
          <div class="manga-sfx manga-sfx--${escapeHTML(sf.style)}"
               ${isPreview ? '' : `data-drag-kind="sfx" data-drag-vig="${i}" data-drag-idx="${si}"`}
               style="top:${sf.y}%;left:${sf.x}%;color:${escapeHTML(sf.color)};${isPreview ? '' : 'pointer-events:auto;cursor:move;touch-action:none'}">
            ${escapeHTML(sf.text)}
            ${isPreview ? '' : `<span class="overlay-del-btn" data-del-kind="sfx" data-del-vig="${i}" data-del-idx="${si}" title="Borrar">×</span>`}
          </div>
        `).join('')}

      </div>
    `;
  }).join('');
}

/* ---- Canvas Rendering ---- */
function renderAllVignetteCanvases(isPreview = false) {
  editorState.vignettes.forEach((vig, i) => {
    renderVignetteCanvas(vig, i, isPreview);
    renderVignetteFX(vig, i, isPreview);
  });
}

function renderVignetteCanvas(vig, i, isPreview = false) {
  const prefix = isPreview ? 'preview-' : '';
  const cvs = document.getElementById(`${prefix}vig-canvas-${i}`);
  if (!cvs) return;
  const parent = cvs.parentElement;
  const w = parent.clientWidth || 400;
  const h = parent.clientHeight || 280;
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  try {
    renderMangaBackground(ctx, w, h, vig.background);
  } catch {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, h);
  }

  const showJoints = !isPreview && i === editorState.selectedVig && editorState.isDraggingJoint;
  const isSingleChar = !vig.charRight;

  if (!isPreview) {
    vig.refW = w;
    vig.refH = h;
  }

  if (vig.charLeft) {
    const posX = isSingleChar ? w * 0.5 : w * 0.28;
    if (vig.charLeft.type !== 'drawing' && !vig.poseLeft) {
      vig.poseLeft = getPresetPoses(posX, h - 60, 0.72).kamehameha;
    }
    renderCharacterOnPanel(ctx, vig.charLeft, {
      slot: isSingleChar ? 'center' : 'left',
      panelW: w,
      panelH: h,
      pose: vig.poseLeft,
      refW: isPreview ? vig.refW : null,
      refH: isPreview ? vig.refH : null,
      flip: Boolean(vig.flipLeft),
      showJoints: showJoints && vig.charLeft.type !== 'drawing',
      activeJoint: showJoints ? editorState.activeJoint : null,
      onImageLoad: () => renderVignetteCanvas(vig, i, isPreview),
    });
  }

  if (vig.charRight) {
    if (vig.charRight.type !== 'drawing' && !vig.poseRight) {
      vig.poseRight = getPresetPoses(w * 0.72, h - 60, 0.72).ninja;
    }
    renderCharacterOnPanel(ctx, vig.charRight, {
      slot: 'right',
      panelW: w,
      panelH: h,
      pose: vig.poseRight,
      refW: isPreview ? vig.refW : null,
      refH: isPreview ? vig.refH : null,
      flip: Boolean(vig.flipRight),
      showJoints: showJoints && vig.charRight.type !== 'drawing',
      activeJoint: showJoints ? editorState.activeJoint : null,
      onImageLoad: () => renderVignetteCanvas(vig, i, isPreview),
    });
  }
}

function renderVignetteFX(vig, i, isPreview = false) {
  const prefix = isPreview ? 'preview-' : '';
  const cvs = document.getElementById(`${prefix}vig-fx-${i}`);
  if (!cvs) return;
  const parent = cvs.parentElement;
  cvs.width = parent.clientWidth || 400;
  cvs.height = parent.clientHeight || 280;
  const ctx = cvs.getContext('2d');
  ctx.clearRect(0, 0, cvs.width, cvs.height);

  (vig.activeEffects || []).forEach(effectId => {
    try {
      renderMangaEffect(ctx, cvs.width, cvs.height, effectId, {
        cx: cvs.width / 2,
        cy: cvs.height / 2,
        intensity: 0.7,
        color: editorState.currentTheme.inkColor,
      });
    } catch { /* ignore */ }
  });
}

/* ---- Right Panel Content (4 Simple Tabs) ---- */
function renderPanelContent() {
  const vig = getSelectedVig();
  const myChars = backpack.getCharacters();

  const renderCharPicker = (slotKey, currentChar, allowNone) => `
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
      ${allowNone ? `
        <button class="kid-card squishy ${!currentChar ? 'selected' : ''}" data-pick-char="${slotKey}" data-char-id="none" style="padding:8px 4px">
          ${iconBadge('none', '#64748b', '#f1f5f9', 34, 18)}
          <span style="font-size:0.7rem">Nadie</span>
        </button>
      ` : ''}
      ${myChars.map(c => {
        const av = getCharAvatarIcon(c);
        return `
          <button class="kid-card squishy ${currentChar?.id === c.id ? 'selected' : ''}" data-pick-char="${slotKey}" data-char-id="${escapeHTML(c.id)}" style="padding:8px 4px">
            ${c.type === 'drawing' && c.drawingDataUrl
              ? `<img src="${c.drawingDataUrl}" alt="${escapeHTML(c.name)}" style="width:34px;height:34px;object-fit:contain;border-radius:8px;background:#f8fafc"/>`
              : iconBadge(av.icon, av.color, av.bg, 34, 18)
            }
            <span style="font-size:0.68rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%">${escapeHTML(c.name)}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;

  if (editorState.activeTab === 'Personajes') {
    return `
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="manga-section-title">
          <span style="display:inline-flex;align-items:center;gap:6px">${svgIcon('hero', 16)} Personajes · Cuadro ${editorState.selectedVig + 1}</span>
        </div>

        <!-- Protagonista -->
        <div style="background:#f8fafc;padding:12px;border-radius:16px;border:1px solid var(--outline-variant);display:flex;flex-direction:column;gap:8px">
          <div style="font-family:var(--font-display);font-weight:700;font-size:0.86rem;color:var(--primary);display:flex;align-items:center;gap:6px">
            ${svgIcon('star', 16)} Protagonista (Izquierda)
          </div>
          ${renderCharPicker('left', vig.charLeft, true)}
          ${vig.charLeft ? `
            <div style="display:flex;gap:5px;flex-wrap:wrap;padding-top:4px">
              ${vig.charLeft.type !== 'drawing' ? `
                <button class="tag squishy" data-pose-left="kamehameha" style="font-size:0.72rem;background:var(--amber-container);border-color:#fde68a;color:#92400e">${svgIcon('bolt', 13)} Poder</button>
                <button class="tag squishy" data-pose-left="wave" style="font-size:0.72rem">Saludar</button>
                <button class="tag squishy" data-pose-left="run" style="font-size:0.72rem">Correr</button>
                <button class="tag squishy" data-pose-left="jump" style="font-size:0.72rem">Saltar</button>
              ` : ''}
              <button class="tag squishy" id="flip-left-btn" style="font-size:0.72rem">${svgIcon('flip', 13)} Voltear</button>
            </div>
          ` : ''}
        </div>

        <!-- Antagonista -->
        <div style="background:#f8fafc;padding:12px;border-radius:16px;border:1px solid var(--outline-variant);display:flex;flex-direction:column;gap:8px">
          <div style="font-family:var(--font-display);font-weight:700;font-size:0.86rem;color:var(--tertiary);display:flex;align-items:center;gap:6px">
            ${svgIcon('villain', 16)} Antagonista (Derecha)
          </div>
          ${renderCharPicker('right', vig.charRight, true)}
          ${vig.charRight ? `
            <div style="display:flex;gap:5px;flex-wrap:wrap;padding-top:4px">
              ${vig.charRight.type !== 'drawing' ? `
                <button class="tag squishy" data-pose-right="ninja" style="font-size:0.72rem">Batalla</button>
                <button class="tag squishy" data-pose-right="kamehameha" style="font-size:0.72rem;background:var(--amber-container);border-color:#fde68a;color:#92400e">${svgIcon('bolt', 13)} Poder</button>
                <button class="tag squishy" data-pose-right="stand" style="font-size:0.72rem">Normal</button>
                <button class="tag squishy" data-pose-right="jump" style="font-size:0.72rem">Saltar</button>
              ` : ''}
              <button class="tag squishy" id="flip-right-btn" style="font-size:0.72rem">${svgIcon('flip', 13)} Voltear</button>
            </div>
          ` : ''}
        </div>

        <button class="btn btn-primary btn-sm squishy" id="create-more-chars-btn" style="width:100%">
          ${svgIcon('plus', 16)} Crear o Dibujar otro Personaje
        </button>
      </div>
    `;
  }

  if (editorState.activeTab === 'Diálogos') {
    return `
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="manga-section-title">
          <span style="display:inline-flex;align-items:center;gap:6px">${svgIcon('chat', 16)} Diálogos · Cuadro ${editorState.selectedVig + 1}</span>
        </div>

        <div style="background:#f8fafc;padding:14px;border-radius:16px;border:1px solid var(--outline-variant);display:flex;flex-direction:column;gap:10px">
          <div style="font-family:var(--font-display);font-weight:700;font-size:0.84rem">
            1. Elegí el tipo de globo
          </div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px">
            ${BUBBLE_TYPES.map(t => `
              <button class="tag squishy ${t.id === editorState.draftBubbleType ? 'active' : ''}" data-pick-btype="${t.id}" style="justify-content:center;padding:8px">
                ${svgIcon(t.icon, 15)} ${t.label}
              </button>
            `).join('')}
          </div>

          <div style="font-family:var(--font-display);font-weight:700;font-size:0.84rem;margin-top:4px">
            2. Escribí lo que dice
          </div>
          <input type="text" id="bubble-draft-input" value="${escapeHTML(editorState.draftBubbleText)}"
                 placeholder="Ej: ¡Alto ahí, villano!"
                 style="width:100%;padding:10px 14px;border:1.5px solid var(--outline-variant);border-radius:12px;font-family:var(--font-display);font-size:0.95rem;background:#fff"/>

          <button class="btn btn-secondary squishy" id="add-bubble-btn" style="width:100%">
            ${svgIcon('plus', 16)} Poner Globo en el Cuadro
          </button>
        </div>

        ${(vig.bubbles || []).length > 0 ? `
          <div style="background:#f8fafc;padding:12px;border-radius:16px;border:1px solid var(--outline-variant);display:flex;flex-direction:column;gap:8px">
            <div style="font-family:var(--font-display);font-weight:700;font-size:0.82rem;color:var(--on-surface-variant)">
              Globos en este cuadro (arrastralos para moverlos)
            </div>
            ${vig.bubbles.map((b, bi) => `
              <div style="display:flex;gap:6px;align-items:center">
                <input type="text" data-edit-bubble-text="${bi}" value="${escapeHTML(b.text)}"
                       style="flex:1;padding:7px 10px;border:1.5px solid var(--outline-variant);border-radius:10px;font-family:var(--font-display);font-size:0.9rem;background:#fff"/>
                <button class="tag squishy" data-del-bubble-panel="${bi}" style="padding:6px 8px;color:var(--error)" title="Borrar">${svgIcon('trash', 14)}</button>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  if (editorState.activeTab === 'Efectos') {
    return `
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="manga-section-title"><span style="display:inline-flex;align-items:center;gap:6px">${svgIcon('image', 16)} Fondo del Cuadro ${editorState.selectedVig + 1}</span></div>
        <div class="manga-option-grid">
          ${KID_BACKGROUNDS.map(bg => `
            <div class="manga-option-card squishy ${vig.background === bg.id ? 'active' : ''}" data-set-bg="${bg.id}">
              <canvas class="manga-preview" data-bg-preview="${bg.id}" width="120" height="44"></canvas>
              <span>${bg.label}</span>
            </div>
          `).join('')}
        </div>

        <div class="manga-section-title"><span style="display:inline-flex;align-items:center;gap:6px">${svgIcon('shout', 16)} Palabras de Acción</span></div>
        <div class="manga-option-grid">
          ${KID_SFX.map((sf, idx) => `
            <button class="manga-option-card squishy" data-add-sfx="${idx}" style="font-family:var(--font-comic);font-size:1.05rem;letter-spacing:1px">
              ${sf.label}
            </button>
          `).join('')}
        </div>

        <div style="background:#f8fafc;padding:10px;border-radius:14px;border:1px solid var(--outline-variant);display:flex;gap:6px;align-items:center">
          <input type="text" id="custom-sfx-text" value="${escapeHTML(editorState.customSfxText)}" placeholder="Tu palabra..."
                 style="flex:1;padding:7px 10px;border:1.5px solid var(--outline-variant);border-radius:10px;font-family:var(--font-display);font-size:0.9rem;background:#fff"/>
          <input type="color" id="custom-sfx-color" value="${escapeHTML(editorState.customSfxColor)}" style="width:34px;height:34px;border:none;border-radius:8px;cursor:pointer"/>
          <button class="btn btn-primary btn-sm squishy" id="add-custom-sfx-btn" style="padding:8px 12px">${svgIcon('plus', 15)}</button>
        </div>

        <div class="manga-section-title"><span style="display:inline-flex;align-items:center;gap:6px">${svgIcon('sparkle', 16)} Efectos Especiales</span></div>
        <div class="manga-option-grid">
          ${KID_EFFECTS.map(ef => `
            <button class="manga-option-card squishy ${(vig.activeEffects || []).includes(ef.id) ? 'active' : ''}" data-toggle-fx="${ef.id}">
              ${iconBadge(ef.icon, ef.color, ef.bg, 36, 18)}
              <span>${ef.label}</span>
            </button>
          `).join('')}
        </div>

        <div class="manga-section-title"><span style="display:inline-flex;align-items:center;gap:6px">${svgIcon('star', 16)} Stickers</span></div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
          ${KID_STICKERS.map((it, idx) => `
            <button class="kid-card squishy" data-item-add="${idx}" style="padding:8px 4px" title="${it.label}">
              <span style="font-size:1.45rem">${it.emoji}</span>
              <span style="font-size:0.65rem">${it.label}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  // Estilo
  return `
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="manga-section-title"><span style="display:inline-flex;align-items:center;gap:6px">${svgIcon('palette', 16)} Color de tu Historieta</span></div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${COMIC_THEMES.map(t => `
          <button class="manga-option-card squishy ${t.id === editorState.currentTheme.id ? 'active' : ''}"
                  data-set-theme="${t.id}" style="flex-direction:row;justify-content:flex-start;gap:12px;padding:12px">
            <div style="width:28px;height:28px;background:${t.headerBg};border-radius:9px;flex-shrink:0"></div>
            <span style="font-size:0.9rem">${t.label}</span>
          </button>
        `).join('')}
      </div>

      <button class="btn btn-danger squishy" id="reset-comic-btn" style="margin-top:12px;width:100%">
        ${svgIcon('trash', 16)} Empezar Historieta Nueva
      </button>
    </div>
  `;
}

/* ---- Fullscreen Preview Modal ---- */
function openPreviewModal() {
  document.getElementById('comic-preview-overlay')?.remove();
  const theme = editorState.currentTheme;

  const overlay = document.createElement('div');
  overlay.id = 'comic-preview-overlay';
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="animate-bounce-in" role="dialog" aria-modal="true"
         style="background:var(--surface);border-radius:20px;width:100%;max-width:960px;max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.5);border:4px solid ${theme.inkColor}">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 20px;background:${theme.headerBg};color:#fff;gap:12px">
        <div style="font-family:var(--font-comic);font-size:1.6rem;letter-spacing:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${escapeHTML(editorState.comicTitle)}
        </div>
        <div style="display:flex;gap:8px;flex-shrink:0">
          <button class="btn btn-lime btn-sm squishy" id="preview-export-png-btn">${svgIcon('download', 16)} Guardar Foto</button>
          <button class="btn btn-surface btn-sm squishy" id="preview-close-btn">${svgIcon('close', 16)} Cerrar</button>
        </div>
      </div>

      <div style="padding:18px;overflow-y:auto;background:#222;flex:1">
        <div class="manga-page" style="padding:12px;background:${theme.pageBg};border:${theme.borderWidth}px solid ${theme.inkColor};border-radius:6px">
          <div style="display:flex;flex-wrap:wrap;gap:10px;width:100%">
            ${renderVignettes(true)}
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const close = () => {
    overlay.remove();
    document.removeEventListener('keydown', onEsc);
  };
  const onEsc = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onEsc);

  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  overlay.querySelector('#preview-close-btn')?.addEventListener('click', close);
  overlay.querySelector('#preview-export-png-btn')?.addEventListener('click', async () => {
    sounds.playSparkle();
    await exportComicToPNG(editorState);
    showToast('¡Foto de tu historieta guardada! 🎉', 'success');
  });

  requestAnimationFrame(() => renderAllVignetteCanvases(true));
}

/* ---- Event Setup ---- */
function setupEditorEvents() {
  const main = document.getElementById('app-main');

  window.__keydownHandler = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      e.preventDefault();
      performUndo();
    }
  };
  document.addEventListener('keydown', window.__keydownHandler);

  const refreshButtons = () => {
    const undoBtn = document.getElementById('undo-btn');
    if (undoBtn) {
      undoBtn.disabled = undoStack.length === 0;
      undoBtn.style.opacity = undoStack.length === 0 ? '0.5' : '1';
    }
    const leftBtn = document.getElementById('move-left-btn');
    const rightBtn = document.getElementById('move-right-btn');
    const delBtn = document.getElementById('del-vig-btn');
    if (leftBtn) leftBtn.disabled = editorState.selectedVig === 0;
    if (rightBtn) rightBtn.disabled = editorState.selectedVig >= editorState.vignettes.length - 1;
    if (delBtn) delBtn.disabled = editorState.vignettes.length <= 1;
  };

  const refreshPanel = () => {
    const panel = document.getElementById('panel-content');
    if (panel) {
      panel.innerHTML = renderPanelContent();
      setupPanelClicks();
      renderBgPreviews();
    }
  };

  const updateVig = () => {
    const canvas = document.getElementById('comic-canvas');
    if (!canvas) return;
    canvas.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;width:100%">
        ${renderVignettes(false)}
      </div>
    `;
    setupVigClicks();
    renderAllVignetteCanvases(false);
    refreshButtons();
    scheduleSave();
  };

  function setupVigClicks() {
    let justDraggedJoint = false;

    main.querySelectorAll('[data-vig]').forEach(vigEl => {
      vigEl.addEventListener('click', (e) => {
        if (justDraggedJoint) { justDraggedJoint = false; return; }
        if (e.target.closest('[data-drag-kind]') || e.target.closest('[data-del-kind]')) return;
        const idx = parseInt(vigEl.dataset.vig, 10);
        if (idx === editorState.selectedVig) return;
        sounds.playPop();
        editorState.selectedVig = idx;
        renderEditor(navigateFn);
      });
    });

    // Joint dragging on selected panel (for modular rigged characters)
    const activeCvs = document.getElementById(`vig-canvas-${editorState.selectedVig}`);
    if (activeCvs) {
      const getCanvasPos = (e) => {
        const rect = activeCvs.getBoundingClientRect();
        const pt = e.touches ? e.touches[0] : e;
        return {
          x: (pt.clientX - rect.left) * (activeCvs.width / rect.width),
          y: (pt.clientY - rect.top) * (activeCvs.height / rect.height),
        };
      };

      const startJoint = (e) => {
        const pt = getCanvasPos(e);
        const vig = getSelectedVig();
        const jLeft = (vig.charLeft && vig.charLeft.type !== 'drawing' && vig.poseLeft)
          ? getClosestJoint(vig.poseLeft, pt, 30) : null;
        const jRight = (vig.charRight && vig.charRight.type !== 'drawing' && vig.poseRight)
          ? getClosestJoint(vig.poseRight, pt, 30) : null;

        if (jLeft) {
          pushUndoSnapshot();
          editorState.activeJointTarget = 'left';
          editorState.activeJoint = jLeft;
          editorState.isDraggingJoint = true;
          e.preventDefault();
          e.stopPropagation();
        } else if (jRight) {
          pushUndoSnapshot();
          editorState.activeJointTarget = 'right';
          editorState.activeJoint = jRight;
          editorState.isDraggingJoint = true;
          e.preventDefault();
          e.stopPropagation();
        }
      };

      const moveJointHandler = (e) => {
        if (!editorState.isDraggingJoint || !editorState.activeJoint) return;
        e.preventDefault();
        justDraggedJoint = true;
        const pt = getCanvasPos(e);
        const vig = getSelectedVig();
        if (editorState.activeJointTarget === 'left' && vig.poseLeft) {
          vig.poseLeft = moveJoint(vig.poseLeft, editorState.activeJoint, pt.x, pt.y);
        } else if (editorState.activeJointTarget === 'right' && vig.poseRight) {
          vig.poseRight = moveJoint(vig.poseRight, editorState.activeJoint, pt.x, pt.y);
        }
        renderVignetteCanvas(vig, editorState.selectedVig, false);
      };

      const endJoint = () => {
        if (!editorState.isDraggingJoint) return;
        editorState.isDraggingJoint = false;
        editorState.activeJoint = null;
        editorState.activeJointTarget = null;
        renderVignetteCanvas(getSelectedVig(), editorState.selectedVig, false);
        refreshButtons();
        scheduleSave();
      };

      activeCvs.addEventListener('mousedown', startJoint);
      activeCvs.addEventListener('mousemove', moveJointHandler);
      activeCvs.addEventListener('mouseup', endJoint);
      activeCvs.addEventListener('mouseleave', endJoint);
      activeCvs.addEventListener('touchstart', startJoint, { passive: false });
      activeCvs.addEventListener('touchmove', moveJointHandler, { passive: false });
      activeCvs.addEventListener('touchend', endJoint);
    }

    // Drag & Drop for Bubbles, Stickers, and SFX
    main.querySelectorAll('[data-drag-kind]').forEach(el => {
      const kind = el.dataset.dragKind;
      const vigIdx = parseInt(el.dataset.dragVig, 10);
      const itemIdx = parseInt(el.dataset.dragIdx, 10);

      const onStart = (e) => {
        if (e.target.closest('[data-del-kind]')) return;
        e.preventDefault();
        e.stopPropagation();

        const vigEl = main.querySelector(`[data-vig="${vigIdx}"]`);
        const vig = editorState.vignettes[vigIdx];
        if (!vigEl || !vig || !vig[kind] || !vig[kind][itemIdx]) return;

        pushUndoSnapshot();
        const rect = vigEl.getBoundingClientRect();
        const startPt = e.touches ? e.touches[0] : e;
        const startElemRect = el.getBoundingClientRect();
        const offsetX = startPt.clientX - startElemRect.left;
        const offsetY = startPt.clientY - startElemRect.top;

        const onMove = (ev) => {
          ev.preventDefault();
          const pt = ev.touches ? ev.touches[0] : ev;
          const relX = pt.clientX - rect.left - offsetX;
          const relY = pt.clientY - rect.top - offsetY;
          const pctX = Math.max(0, Math.min(84, Math.round((relX / rect.width) * 100)));
          const pctY = Math.max(0, Math.min(82, Math.round((relY / rect.height) * 100)));
          vig[kind][itemIdx].x = pctX;
          vig[kind][itemIdx].y = pctY;
          el.style.left = `${pctX}%`;
          el.style.top = `${pctY}%`;
        };

        const onEnd = () => {
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('mouseup', onEnd);
          window.removeEventListener('touchmove', onMove);
          window.removeEventListener('touchend', onEnd);
          refreshButtons();
          scheduleSave();
        };

        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onEnd);
        window.addEventListener('touchmove', onMove, { passive: false });
        window.addEventListener('touchend', onEnd);
      };

      el.addEventListener('mousedown', onStart);
      el.addEventListener('touchstart', onStart, { passive: false });
    });

    // Delete overlays
    main.querySelectorAll('[data-del-kind]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const kind = btn.dataset.delKind;
        const vigIdx = parseInt(btn.dataset.delVig, 10);
        const itemIdx = parseInt(btn.dataset.delIdx, 10);
        const vig = editorState.vignettes[vigIdx];
        if (!vig || !Array.isArray(vig[kind])) return;
        pushUndoSnapshot();
        sounds.playPop();
        vig[kind].splice(itemIdx, 1);
        updateVig();
        if (vigIdx === editorState.selectedVig) refreshPanel();
      });
    });
  }
  setupVigClicks();

  // Layout buttons (1, 2, 3, 4 cuadros)
  main.querySelectorAll('[data-set-layout]').forEach(btn => {
    btn.addEventListener('click', () => {
      const layout = COMIC_LAYOUTS.find(l => l.id === btn.dataset.setLayout);
      if (!layout) return;
      pushUndoSnapshot();
      sounds.playSparkle();
      editorState.currentLayout = layout;
      if (editorState.vignettes.length < layout.count) {
        while (editorState.vignettes.length < layout.count) {
          editorState.vignettes.push(createVignette(editorState.vignettes.length + 1));
        }
      } else if (editorState.vignettes.length > layout.count) {
        editorState.vignettes = editorState.vignettes.slice(0, layout.count);
      }
      editorState.selectedVig = Math.min(editorState.selectedVig, editorState.vignettes.length - 1);
      persistState();
      renderEditor(navigateFn);
    });
  });

  // Title live update
  document.getElementById('comic-title-input')?.addEventListener('input', (e) => {
    editorState.comicTitle = e.target.value;
    const prev = document.getElementById('cover-title-preview');
    if (prev) prev.textContent = e.target.value;
    scheduleSave();
  });

  // Top bar & panel strip actions
  document.getElementById('undo-btn')?.addEventListener('click', performUndo);

  document.getElementById('add-vig-btn')?.addEventListener('click', () => {
    pushUndoSnapshot();
    sounds.playSparkle();
    editorState.vignettes.push(createVignette(editorState.vignettes.length + 1));
    editorState.selectedVig = editorState.vignettes.length - 1;
    persistState();
    renderEditor(navigateFn);
    showToast(`¡Cuadro ${editorState.vignettes.length} agregado! ✨`);
  });

  document.getElementById('dup-vig-btn')?.addEventListener('click', () => {
    pushUndoSnapshot();
    sounds.playPop();
    const copy = deepClone(getSelectedVig());
    copy.id = Date.now();
    editorState.vignettes.splice(editorState.selectedVig + 1, 0, copy);
    editorState.selectedVig += 1;
    persistState();
    renderEditor(navigateFn);
    showToast('¡Cuadro copiado! 📋');
  });

  document.getElementById('move-left-btn')?.addEventListener('click', () => {
    const i = editorState.selectedVig;
    if (i <= 0) return;
    pushUndoSnapshot();
    sounds.playPop();
    [editorState.vignettes[i - 1], editorState.vignettes[i]] = [editorState.vignettes[i], editorState.vignettes[i - 1]];
    editorState.selectedVig = i - 1;
    persistState();
    renderEditor(navigateFn);
  });

  document.getElementById('move-right-btn')?.addEventListener('click', () => {
    const i = editorState.selectedVig;
    if (i >= editorState.vignettes.length - 1) return;
    pushUndoSnapshot();
    sounds.playPop();
    [editorState.vignettes[i], editorState.vignettes[i + 1]] = [editorState.vignettes[i + 1], editorState.vignettes[i]];
    editorState.selectedVig = i + 1;
    persistState();
    renderEditor(navigateFn);
  });

  document.getElementById('del-vig-btn')?.addEventListener('click', () => {
    if (editorState.vignettes.length <= 1) return;
    pushUndoSnapshot();
    sounds.playPop();
    editorState.vignettes.splice(editorState.selectedVig, 1);
    editorState.selectedVig = Math.max(0, editorState.selectedVig - 1);
    persistState();
    renderEditor(navigateFn);
    showToast('Cuadro borrado 🗑️');
  });

  document.getElementById('export-png-btn')?.addEventListener('click', async (e) => {
    sounds.playFanfare();
    triggerSparkleOnElement(e.currentTarget);
    try {
      await exportComicToPNG(editorState);
      showToast('¡Foto de tu historieta guardada! 🎉', 'success');
    } catch {
      showToast('No se pudo guardar la imagen', 'error');
    }
  });

  document.getElementById('preview-comic-btn')?.addEventListener('click', (e) => {
    sounds.playFanfare();
    triggerSparkleOnElement(e.currentTarget);
    openPreviewModal();
  });

  // Tabs
  main.querySelectorAll('[data-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      sounds.playPop();
      editorState.activeTab = tab.dataset.tab;
      main.querySelectorAll('[data-tab]').forEach(t => {
        const isActive = t.dataset.tab === editorState.activeTab;
        t.classList.toggle('btn-primary', isActive);
        t.classList.toggle('btn-surface', !isActive);
      });
      refreshPanel();
    });
  });

  setupPanelClicks();
  renderBgPreviews();

  function setupPanelClicks() {
    const panel = document.getElementById('panel-content');
    if (!panel) return;
    const vig = getSelectedVig();
    const myChars = backpack.getCharacters();

    // --- Personajes Tab ---
    panel.querySelectorAll('[data-pick-char]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        const slot = btn.dataset.pickChar;
        const id = btn.dataset.charId;
        const picked = id === 'none' ? null : deepClone(myChars.find(c => c.id === id) || null);
        if (slot === 'left') {
          vig.charLeft = picked;
          vig.poseLeft = null;
          vig.flipLeft = false;
        } else {
          vig.charRight = picked;
          vig.poseRight = null;
          vig.flipRight = false;
        }
        renderVignetteCanvas(vig, editorState.selectedVig, false);
        refreshPanel();
        refreshButtons();
        scheduleSave();
      });
    });

    panel.querySelectorAll('[data-pose-left]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        const cvs = document.getElementById(`vig-canvas-${editorState.selectedVig}`);
        const cw = cvs?.width || 400;
        const ch = cvs?.height || 280;
        const posX = vig.charRight ? cw * 0.28 : cw * 0.5;
        const presets = getPresetPoses(posX, ch - 60, 0.72);
        if (presets[btn.dataset.poseLeft]) {
          vig.poseLeft = presets[btn.dataset.poseLeft];
          renderVignetteCanvas(vig, editorState.selectedVig, false);
          refreshButtons();
          scheduleSave();
        }
      });
    });

    panel.querySelectorAll('[data-pose-right]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        const cvs = document.getElementById(`vig-canvas-${editorState.selectedVig}`);
        const cw = cvs?.width || 400;
        const ch = cvs?.height || 280;
        const presets = getPresetPoses(cw * 0.72, ch - 60, 0.72);
        if (presets[btn.dataset.poseRight]) {
          vig.poseRight = presets[btn.dataset.poseRight];
          renderVignetteCanvas(vig, editorState.selectedVig, false);
          refreshButtons();
          scheduleSave();
        }
      });
    });

    document.getElementById('flip-left-btn')?.addEventListener('click', () => {
      pushUndoSnapshot();
      sounds.playPop();
      if (vig.charLeft?.type === 'drawing') {
        vig.flipLeft = !vig.flipLeft;
      } else if (vig.poseLeft) {
        const cvs = document.getElementById(`vig-canvas-${editorState.selectedVig}`);
        const centerX = vig.charRight ? (cvs?.width || 400) * 0.28 : (cvs?.width || 400) * 0.5;
        vig.poseLeft = flipPoseHorizontally(vig.poseLeft, centerX);
      }
      renderVignetteCanvas(vig, editorState.selectedVig, false);
      refreshButtons();
      scheduleSave();
    });

    document.getElementById('flip-right-btn')?.addEventListener('click', () => {
      pushUndoSnapshot();
      sounds.playPop();
      if (vig.charRight?.type === 'drawing') {
        vig.flipRight = !vig.flipRight;
      } else if (vig.poseRight) {
        const cvs = document.getElementById(`vig-canvas-${editorState.selectedVig}`);
        const centerX = (cvs?.width || 400) * 0.72;
        vig.poseRight = flipPoseHorizontally(vig.poseRight, centerX);
      }
      renderVignetteCanvas(vig, editorState.selectedVig, false);
      refreshButtons();
      scheduleSave();
    });

    document.getElementById('create-more-chars-btn')?.addEventListener('click', () => {
      sounds.playSparkle();
      navigateFn('personajes');
    });

    // --- Diálogos Tab ---
    panel.querySelectorAll('[data-pick-btype]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        editorState.draftBubbleType = btn.dataset.pickBtype;
        panel.querySelectorAll('[data-pick-btype]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    const addDraftBubble = () => {
      const input = document.getElementById('bubble-draft-input');
      const txt = (input?.value || '').trim();
      if (!txt) {
        showToast('¡Primero escribí lo que dice tu personaje! 💬', 'info');
        input?.focus();
        return;
      }
      pushUndoSnapshot();
      sounds.playPop();
      const offset = (vig.bubbles.length % 3) * 14;
      vig.bubbles.push({
        text: txt,
        type: editorState.draftBubbleType,
        x: Math.min(55, 8 + offset),
        y: Math.min(55, 12 + offset),
      });
      editorState.draftBubbleText = '';
      updateVig();
      refreshPanel();
      showToast('¡Globo agregado! Arrastralo donde quieras 💬');
    };

    document.getElementById('bubble-draft-input')?.addEventListener('input', (e) => {
      editorState.draftBubbleText = e.target.value;
    });
    document.getElementById('bubble-draft-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addDraftBubble();
    });
    document.getElementById('add-bubble-btn')?.addEventListener('click', addDraftBubble);

    panel.querySelectorAll('[data-edit-bubble-text]').forEach(input => {
      input.addEventListener('input', () => {
        const bi = parseInt(input.dataset.editBubbleText, 10);
        if (!vig.bubbles[bi]) return;
        vig.bubbles[bi].text = input.value;
        const bEl = main.querySelector(`[data-drag-kind="bubbles"][data-drag-vig="${editorState.selectedVig}"][data-drag-idx="${bi}"] > span:last-child`);
        if (bEl) bEl.textContent = input.value;
        scheduleSave();
      });
    });

    panel.querySelectorAll('[data-del-bubble-panel]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        vig.bubbles.splice(parseInt(btn.dataset.delBubblePanel, 10), 1);
        updateVig();
        refreshPanel();
      });
    });

    // --- Efectos y Fondo Tab ---
    panel.querySelectorAll('[data-set-bg]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        vig.background = btn.dataset.setBg;
        renderVignetteCanvas(vig, editorState.selectedVig, false);
        panel.querySelectorAll('[data-set-bg]').forEach(b => b.classList.toggle('active', b === btn));
        refreshButtons();
        scheduleSave();
      });
    });

    panel.querySelectorAll('[data-toggle-fx]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        const fxId = btn.dataset.toggleFx;
        if (!vig.activeEffects) vig.activeEffects = [];
        const idx = vig.activeEffects.indexOf(fxId);
        if (idx >= 0) {
          vig.activeEffects.splice(idx, 1);
          btn.classList.remove('active');
        } else {
          vig.activeEffects.push(fxId);
          btn.classList.add('active');
        }
        renderVignetteFX(vig, editorState.selectedVig, false);
        refreshButtons();
        scheduleSave();
      });
    });

    panel.querySelectorAll('[data-add-sfx]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playSparkle();
        const sf = KID_SFX[parseInt(btn.dataset.addSfx, 10)];
        if (!vig.sfx) vig.sfx = [];
        vig.sfx.push({
          text: sf.text,
          style: sf.style,
          color: sf.color,
          x: 16 + Math.round(Math.random() * 40),
          y: 22 + Math.round(Math.random() * 35),
        });
        updateVig();
        showToast(`¡${sf.label} agregado! 💥`);
      });
    });

    document.getElementById('custom-sfx-text')?.addEventListener('input', (e) => { editorState.customSfxText = e.target.value; });
    document.getElementById('custom-sfx-color')?.addEventListener('input', (e) => { editorState.customSfxColor = e.target.value; });
    document.getElementById('add-custom-sfx-btn')?.addEventListener('click', () => {
      const txt = (document.getElementById('custom-sfx-text')?.value || '').trim();
      if (!txt) return;
      pushUndoSnapshot();
      sounds.playSparkle();
      if (!vig.sfx) vig.sfx = [];
      vig.sfx.push({
        text: txt,
        style: 'impact',
        color: editorState.customSfxColor,
        x: 18 + Math.round(Math.random() * 40),
        y: 24 + Math.round(Math.random() * 30),
      });
      updateVig();
      showToast(`¡${txt} agregado! 💥`);
    });

    panel.querySelectorAll('[data-item-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playSparkle();
        const item = KID_STICKERS[parseInt(btn.dataset.itemAdd, 10)];
        if (!vig.items) vig.items = [];
        vig.items.push({ emoji: item.emoji, x: 22 + Math.round(Math.random() * 40), y: 40 + Math.round(Math.random() * 25) });
        updateVig();
        showToast(`${item.emoji} agregado!`);
      });
    });

    // --- Estilo Tab ---
    panel.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = COMIC_THEMES.find(th => th.id === btn.dataset.setTheme);
        if (!t) return;
        pushUndoSnapshot();
        sounds.playSparkle();
        editorState.currentTheme = t;
        persistState();
        renderEditor(navigateFn);
      });
    });

    document.getElementById('reset-comic-btn')?.addEventListener('click', () => {
      showModal({
        title: '¿Empezar una historieta nueva?',
        message: 'Se van a limpiar los cuadros actuales para hacer una historia nueva.',
        confirmText: '✨ Sí, empezar nueva',
        cancelText: 'Cancelar',
        type: 'danger',
        onConfirm: () => {
          pushUndoSnapshot();
          editorState.comicTitle = '¡MI NUEVA HISTORIA!';
          editorState.selectedVig = 0;
          editorState.vignettes = Array.from({ length: editorState.currentLayout.count }, (_, i) => createVignette(i + 1));
          persistState();
          renderEditor(navigateFn);
          showToast('¡Lista para crear! ✨', 'success');
        }
      });
    });
  }

  function renderBgPreviews() {
    document.querySelectorAll('[data-bg-preview]').forEach(canvas => {
      const bgId = canvas.dataset.bgPreview;
      const ctx = canvas.getContext('2d');
      try {
        renderMangaBackground(ctx, canvas.width, canvas.height, bgId);
      } catch {
        ctx.fillStyle = '#333';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    });
  }
}
