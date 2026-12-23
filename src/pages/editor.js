/* ============================================
   CHISPA CREATIVA — Editor de Cómics MANGA PRO
   Producción de Historietas con Calidad Manga Profesional
   ============================================ */

import { triggerSparkleOnElement } from '../components/sparkle.js';
import { showToast, showModal } from '../components/modal.js';
import { sounds } from '../services/audio.js';
import { backpack } from '../services/character-backpack.js';
import { renderMascot } from '../components/mascot.js';
import { renderSkeleton, getPresetPoses, getClosestJoint, moveJoint } from '../services/skeletal-rig.js';
import { MANGA_BACKGROUNDS, renderMangaBackground } from '../services/manga-backgrounds.js';
import { MANGA_EFFECTS, renderMangaEffect } from '../services/manga-fx.js';
import { exportComicToPNG } from '../services/comic-exporter.js';

const STORAGE_KEY = 'chispa_comic_editor_v1';
const MAX_HISTORY = 25;

/* ---- Manga Styles & Themes ---- */
const MANGA_THEMES = [
  { id: 'bw_classic', label: '🖤 B/N Manga Clásico', inkColor: '#0a0a0a', pageBg: '#fff', borderWidth: 5, headerBg: '#0a0a0a', headerText: 'MANGA CLÁSICO' },
  { id: 'shonen_color', label: '💥 Shonen a Color', inkColor: '#0a0a0a', pageBg: '#fff', borderWidth: 4, headerBg: '#ff6f00', headerText: 'SHONEN ACTION' },
  { id: 'seinen_dark', label: '🌑 Seinen Oscuro', inkColor: '#111', pageBg: '#f5f0e8', borderWidth: 6, headerBg: '#1a1a1a', headerText: 'SEINEN DARK' },
  { id: 'cyberpunk_neon', label: '🕶️ Cyberpunk Neón', inkColor: '#00e5ff', pageBg: '#0d1117', borderWidth: 3, headerBg: '#0d1117', headerText: 'CYBER•PUNK' },
  { id: 'shojo_soft', label: '🌸 Shōjo Delicado', inkColor: '#5c3d6e', pageBg: '#fff8fa', borderWidth: 3, headerBg: '#e91e8c', headerText: 'SHŌJO ROMANCE' },
  { id: 'marvel_action', label: '🔴 Marvel Action', inkColor: '#0a0a0a', pageBg: '#fff', borderWidth: 5, headerBg: '#e52521', headerText: 'MARVEL COMICS' },
  { id: 'dc_dark', label: '🔵 DC Dark Knight', inkColor: '#0a0a0a', pageBg: '#fff', borderWidth: 5, headerBg: '#0055ff', headerText: 'DC COMICS' },
];

const PANEL_BORDERS = [
  { id: 'manga-heavy', label: '▬ Tinta Pesada' },
  { id: 'manga-double', label: '▣ Borde Doble' },
  { id: 'manga-broken', label: '⚡ Borde Roto' },
  { id: 'manga-diagonal', label: '◇ Diagonal' },
  { id: 'manga-bleed', label: '▢ Sin Borde (Bleed)' },
  { id: 'manga-fragment', label: '💥 Fragmentado' },
];

const PAGE_TEXTURES = [
  { id: 'clean', label: '⬜ Blanco Limpio' },
  { id: 'textured', label: '📋 Papel Textura' },
  { id: 'aged', label: '📜 Papel Antiguo' },
  { id: 'kraft', label: '📦 Papel Kraft' },
];

const MANGA_LAYOUTS = [
  { id: 'classic_4', label: '📖 Clásico 4 Paneles', count: 4, structure: 'grid-2x2' },
  { id: 'manga_6', label: '📚 Manga 6 Paneles', count: 6, structure: 'manga-classic' },
  { id: 'splash_full', label: '💥 Splash Page', count: 1, structure: 'splash' },
  { id: 'action_3', label: '⚔️ Acción 3 Paneles', count: 3, structure: 'action-cascade' },
  { id: 'impact_focus', label: '🎯 Impacto + Detalle', count: 3, structure: 'impact-focus' },
  { id: 'closeup_strip', label: '👁️ Close-Up Strip', count: 4, structure: 'closeup-strip' },
  { id: 'battle_spread', label: '⚡ Batalla Épica', count: 5, structure: 'battle-spread' },
  { id: 'storyboard_8', label: '🎬 Storyboard 8', count: 8, structure: 'storyboard' },
];

const BUBBLE_TYPES = [
  { id: 'speech', label: '💬 Diálogo', cssClass: 'manga-bubble--speech' },
  { id: 'thought', label: '💭 Pensamiento', cssClass: 'manga-bubble--thought' },
  { id: 'shout', label: '💥 ¡Grito!', cssClass: 'manga-bubble--shout' },
  { id: 'whisper', label: '🤫 Susurro', cssClass: 'manga-bubble--whisper' },
  { id: 'narration', label: '📖 Narración', cssClass: 'manga-bubble--narration' },
];

const MANGA_SFX = [
  { label: '¡BOOM!', text: '¡BOOM!', style: 'impact', color: '#ff1744' },
  { label: '¡CRACK!', text: '¡CRACK!', style: 'impact', color: '#ff9100' },
  { label: '¡SLASH!', text: '¡SLASH!', style: 'impact', color: '#fff' },
  { label: '¡THWACK!', text: '¡THWACK!', style: 'impact', color: '#ffd500' },
  { label: '¡KAMEHAMEHA!', text: '¡KAMEHAMEHA!', style: 'energy', color: '#00e5ff' },
  { label: '¡ONE PUNCH!', text: '¡ONE PUNCH!', style: 'energy', color: '#ff1744' },
  { label: 'WHOOSH', text: 'WHOOSH', style: 'subtle', color: '#fff' },
  { label: '¡ZAP!', text: '¡ZAP!', style: 'impact', color: '#ffd500' },
  { label: '¡CLANG!', text: '¡CLANG!', style: 'impact', color: '#ccc' },
  { label: '...', text: '...', style: 'subtle', color: '#fff' },
];

const ITEMS_AND_OBJECTS = [
  { label: 'Rayo Kamehameha', emoji: '💥' },
  { label: 'Carta Mágica', emoji: '🃏' },
  { label: 'Katana Ninja', emoji: '🗡️' },
  { label: 'Escudo Héroe', emoji: '🛡️' },
  { label: 'Martillo Trueno', emoji: '🔨' },
  { label: 'Rayo Cósmico', emoji: '⚡' },
  { label: 'Bola de Fuego', emoji: '🔥' },
  { label: 'Orbe de Ki', emoji: '🔮' },
  { label: 'Cohete Espacial', emoji: '🚀' },
  { label: 'Gema Infinita', emoji: '💎' },
];

const ANIMALS_AND_PETS = [
  { label: 'Dragón Shenron', emoji: '🐉' },
  { label: 'Dinosaurio T-Rex', emoji: '🦖' },
  { label: 'Unicornio Mágico', emoji: '🦄' },
  { label: 'Gato Ninja', emoji: '🐱' },
  { label: 'Búho Sabio', emoji: '🦉' },
  { label: 'León Rey', emoji: '🦁' },
];

/* ---- Utilities ---- */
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
    activeTab: 'Fondos',
    currentTheme: MANGA_THEMES[1], // Shonen a Color
    currentLayout: MANGA_LAYOUTS[0],
    panelBorder: 'manga-heavy',
    pageTexture: 'clean',
    comicTitle: '¡BATALLA ÉPICA!',
    comicIssue: 'Nº 1',
    msg1: '¡Prepárate para el combate!',
    msg2: '¡No me subestimes!',
    bubbleType1: 'speech',
    bubbleType2: 'shout',
    customSfxText: '¡POW!',
    customSfxStyle: 'impact',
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

function persistState() {
  try {
    const snapshot = {
      vignettes: editorState.vignettes,
      selectedVig: editorState.selectedVig,
      themeId: editorState.currentTheme.id,
      layoutId: editorState.currentLayout.id,
      panelBorder: editorState.panelBorder,
      pageTexture: editorState.pageTexture,
      comicTitle: editorState.comicTitle,
      comicIssue: editorState.comicIssue,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota or private mode errors
  }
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
    const theme = MANGA_THEMES.find(t => t.id === saved.themeId);
    if (theme) editorState.currentTheme = theme;
    const layout = MANGA_LAYOUTS.find(l => l.id === saved.layoutId);
    if (layout) editorState.currentLayout = layout;
    if (saved.panelBorder) editorState.panelBorder = saved.panelBorder;
    if (saved.pageTexture) editorState.pageTexture = saved.pageTexture;
    if (typeof saved.comicTitle === 'string') editorState.comicTitle = saved.comicTitle;
    if (typeof saved.comicIssue === 'string') editorState.comicIssue = saved.comicIssue;
  } catch {
    // Ignore corrupted storage
  }
}

function pushUndoSnapshot() {
  const snap = deepClone({
    vignettes: editorState.vignettes,
    selectedVig: editorState.selectedVig,
    themeId: editorState.currentTheme.id,
    layoutId: editorState.currentLayout.id,
    panelBorder: editorState.panelBorder,
    pageTexture: editorState.pageTexture,
    comicTitle: editorState.comicTitle,
    comicIssue: editorState.comicIssue,
  });
  undoStack.push(snap);
  if (undoStack.length > MAX_HISTORY) undoStack.shift();
}

function performUndo() {
  if (undoStack.length === 0) {
    showToast('No hay más acciones para deshacer', 'info');
    return;
  }
  const snap = undoStack.pop();
  editorState.vignettes = snap.vignettes;
  editorState.selectedVig = Math.min(snap.selectedVig, Math.max(0, snap.vignettes.length - 1));
  editorState.currentTheme = MANGA_THEMES.find(t => t.id === snap.themeId) || editorState.currentTheme;
  editorState.currentLayout = MANGA_LAYOUTS.find(l => l.id === snap.layoutId) || editorState.currentLayout;
  editorState.panelBorder = snap.panelBorder;
  editorState.pageTexture = snap.pageTexture;
  editorState.comicTitle = snap.comicTitle;
  editorState.comicIssue = snap.comicIssue;
  persistState();
  renderEditor();
  showToast('Acción deshecha ↩️', 'info');
}

function createVignette(num) {
  const myChars = backpack.getCharacters();
  const char1 = myChars.length > 0 ? deepClone(myChars[0]) : null;
  const char2 = (num % 2 === 0 && myChars.length > 1) ? deepClone(myChars[1]) : null;
  const bgIdx = (num - 1) % MANGA_BACKGROUNDS.length;

  return {
    id: Date.now() + num,
    background: MANGA_BACKGROUNDS[bgIdx].id,
    charLeft: char1,
    charRight: char2,
    poseLeft: null,
    poseRight: null,
    refW: null,
    refH: null,
    items: [],
    bubbles: num === 1 ? [
      { text: '¡Prepárate!', type: 'speech', x: 8, y: 12 },
    ] : [],
    activeEffects: num <= 2 ? ['drama_vignette'] : [],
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

/* ---- Layout Sizing Engine ---- */
function getVignetteLayoutStyle(i, _total, structure) {
  const base = { flex: '1 1 calc(50% - 8px)', minHeight: '270px', minWidth: '240px', transform: 'none' };

  switch (structure) {
    case 'splash':
      return { ...base, flex: '1 1 100%', minHeight: '500px' };

    case 'grid-2x2':
      return { ...base, flex: '1 1 calc(50% - 8px)', minHeight: '270px' };

    case 'manga-classic':
      if (i === 0) return { ...base, flex: '1 1 60%', minHeight: '300px' };
      if (i === 1) return { ...base, flex: '1 1 38%', minHeight: '300px' };
      if (i === 2) return { ...base, flex: '1 1 33%', minHeight: '250px' };
      if (i === 3) return { ...base, flex: '1 1 33%', minHeight: '250px' };
      if (i === 4) return { ...base, flex: '1 1 33%', minHeight: '250px' };
      return { ...base, flex: '1 1 100%', minHeight: '200px' };

    case 'action-cascade':
      if (i === 0) return { ...base, flex: '1 1 55%', minHeight: '320px', transform: 'rotate(-1deg)' };
      if (i === 1) return { ...base, flex: '1 1 43%', minHeight: '320px', transform: 'rotate(1deg)' };
      return { ...base, flex: '1 1 100%', minHeight: '220px', transform: 'rotate(-0.5deg)' };

    case 'impact-focus':
      if (i === 0) return { ...base, flex: '1 1 100%', minHeight: '380px' };
      return { ...base, flex: '1 1 calc(50% - 8px)', minHeight: '200px' };

    case 'closeup-strip':
      if (i === 0) return { ...base, flex: '1 1 100%', minHeight: '200px' };
      return { ...base, flex: '1 1 calc(33% - 8px)', minHeight: '260px' };

    case 'battle-spread':
      if (i === 0) return { ...base, flex: '1 1 65%', minHeight: '340px' };
      if (i === 1) return { ...base, flex: '1 1 33%', minHeight: '340px' };
      if (i === 2) return { ...base, flex: '1 1 33%', minHeight: '240px', transform: 'rotate(-1.5deg)' };
      if (i === 3) return { ...base, flex: '1 1 33%', minHeight: '240px' };
      return { ...base, flex: '1 1 33%', minHeight: '240px', transform: 'rotate(1.5deg)' };

    case 'storyboard':
      return { ...base, flex: '1 1 calc(25% - 12px)', minHeight: '200px', minWidth: '180px' };

    default:
      return base;
  }
}

/* ---- Main Render ---- */
export function renderEditor() {
  loadStateFromStorage();

  const main = document.getElementById('app-main');
  const theme = editorState.currentTheme;

  if (editorState.vignettes.length === 0) {
    const layout = editorState.currentLayout;
    editorState.vignettes = Array.from({ length: layout.count }, (_, i) => createVignette(i + 1));
    scheduleSave();
  }

  const textureClass = editorState.pageTexture === 'clean' ? '' : `manga-page--${editorState.pageTexture}`;

  main.innerHTML = `
    <div class="editor-layout" style="display:flex;flex-direction:column;height:calc(100vh - 120px);max-width:1440px;margin:0 auto">

      <!-- Top Bar -->
      <div class="editor-top-bar" style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:var(--surface-container);border-bottom:4px solid ${theme.inkColor};flex-wrap:wrap;gap:8px">
        <div style="display:flex;align-items:center;gap:10px;min-width:0">
          <span style="font-size:1.7rem">📖</span>
          <div style="display:flex;flex-direction:column;min-width:0">
            <h1 class="text-title" style="color:${theme.headerBg};margin:0;font-size:0.8rem;letter-spacing:0.5px">MANGA STUDIO PRO</h1>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <input type="text" id="comic-title-input" value="${escapeHTML(editorState.comicTitle)}"
                     aria-label="Título de la historieta"
                     style="border:none;background:none;font-family:var(--font-comic);font-size:1.25rem;font-weight:900;color:${theme.inkColor};cursor:text;letter-spacing:1px;max-width:220px" title="Editar título"/>
              <input type="text" id="comic-issue-input" value="${escapeHTML(editorState.comicIssue)}"
                     aria-label="Número de edición"
                     style="width:58px;border:2px solid var(--outline-variant);border-radius:6px;background:#fff;font-family:var(--font-comic);font-size:0.85rem;font-weight:900;color:#0a0a0a;text-align:center;padding:2px 4px" title="Editar número"/>
            </div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <select id="layout-select" aria-label="Plantilla de paneles" style="padding:6px 10px;border-radius:999px;border:2px solid var(--outline-variant);font-family:var(--font-display);font-weight:800;font-size:0.75rem;cursor:pointer;background:#fff">
            ${MANGA_LAYOUTS.map(l => `
              <option value="${l.id}" ${l.id === editorState.currentLayout.id ? 'selected' : ''}>${l.label}</option>
            `).join('')}
          </select>

          <button class="btn btn-surface btn-sm squishy" id="undo-btn" title="Deshacer (Ctrl+Z)" ${undoStack.length === 0 ? 'disabled style="opacity:0.55"' : ''}>
            ↩️
          </button>

          <button class="btn btn-lime btn-sm squishy" id="add-vig-btn" title="Añadir panel nuevo">
            + Panel
          </button>

          <button class="btn btn-surface btn-sm squishy" id="dup-vig-btn" title="Duplicar panel seleccionado">
            📋
          </button>

          <button class="btn btn-surface btn-sm squishy" id="move-left-btn" title="Mover panel a la izquierda" ${editorState.selectedVig === 0 ? 'disabled style="opacity:0.5"' : ''}>
            ←
          </button>

          <button class="btn btn-surface btn-sm squishy" id="move-right-btn" title="Mover panel a la derecha" ${editorState.selectedVig >= editorState.vignettes.length - 1 ? 'disabled style="opacity:0.5"' : ''}>
            →
          </button>

          <button class="btn btn-danger btn-sm squishy" id="del-vig-btn" title="Eliminar panel seleccionado" ${editorState.vignettes.length <= 1 ? 'disabled style="opacity:0.5"' : ''}>
            🗑️
          </button>

          <button class="btn btn-secondary btn-sm squishy" id="export-png-btn" title="Descargar historieta como PNG">
            💾 PNG
          </button>

          <button class="btn btn-primary btn-sm squishy" id="preview-comic-btn">
            📖 Vista Previa
          </button>

          <button class="btn btn-surface btn-sm squishy" id="reset-comic-btn" title="Crear una historieta nueva">
            ✨ Nuevo
          </button>
        </div>
      </div>

      <!-- Comic Book Workspace & Sidebar -->
      <div class="editor-content" style="display:flex;flex:1;overflow:hidden">

        <!-- Comic Page Viewport -->
        <div class="editor-viewport" style="flex:1;overflow-y:auto;padding:20px;background:#2a2a2a;display:flex;flex-direction:column;align-items:center">

          <!-- Comic Cover Header Banner -->
          <div style="width:100%;max-width:940px;background:${theme.headerBg};color:#fff;padding:10px 18px;border-radius:4px 4px 0 0;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 4px 12px rgba(0,0,0,0.4)">
            <span style="font-family:var(--font-comic);font-size:1.45rem;font-weight:900;letter-spacing:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHTML(theme.headerText)} — <span id="cover-title-preview">${escapeHTML(editorState.comicTitle)}</span></span>
            <span id="cover-issue-preview" style="font-family:var(--font-comic);font-size:1.1rem;background:#fff;color:#000;padding:2px 10px;border-radius:2px;font-weight:900;flex-shrink:0">${escapeHTML(editorState.comicIssue)}</span>
          </div>

          <!-- Manga Page Container -->
          <div id="comic-canvas" class="manga-page ${textureClass}" style="width:100%;max-width:940px;padding:12px;border:${theme.borderWidth}px solid ${theme.inkColor};border-top:none;border-radius:0 0 4px 4px;display:flex;flex-direction:column;gap:10px;min-height:480px;position:relative">
            <div style="display:flex;flex-wrap:wrap;gap:10px;width:100%">
              ${renderVignettes(false)}
            </div>
          </div>

          <div style="width:100%;max-width:940px;margin-top:8px;display:flex;justify-content:space-between;color:rgba(255,255,255,0.65);font-size:0.75rem;font-family:var(--font-display);font-weight:700">
            <span>Panel seleccionado: #${editorState.selectedVig + 1} de ${editorState.vignettes.length}</span>
            <span>Auto-guardado activo ✓ · Arrastra articulaciones, globos, stickers u onomatopeyas</span>
          </div>
        </div>

        <!-- Right Tools Panel -->
        <div class="editor-panel" style="width:360px;background:var(--surface-container-low);border-left:3px solid ${theme.inkColor};display:flex;flex-direction:column">
          <div style="display:flex;border-bottom:2px solid var(--outline-variant)">
            ${['Fondos', 'Efectos', 'Diálogos', 'Personajes', 'Objetos', 'Página'].map(tab => `
              <button class="editor-panel-tab ${tab === editorState.activeTab ? 'active' : ''}"
                      data-tab="${tab}" style="flex:1;padding:10px 4px;font-family:var(--font-display);font-size:0.7rem;font-weight:800;cursor:pointer;border:none;background:none;border-bottom:3px solid ${tab === editorState.activeTab ? 'var(--secondary)' : 'transparent'}">${tab}</button>
            `).join('')}
          </div>
          <div class="editor-panel-content" id="panel-content" style="flex:1;overflow-y:auto;padding:16px">
            ${renderPanelContent()}
          </div>
        </div>

      </div>

    </div>
  `;

  renderMascot(main.querySelector('.editor-layout'), '¡Edita cada panel, arrastra globos y onomatopeyas, y cuando termines descarga tu historieta en PNG! ⚡📖');

  setupEditorEvents();
  renderAllVignetteCanvases(false);
}

/* ---- Render Vignettes (HTML) ---- */
function renderVignettes(isPreview = false) {
  const structure = editorState.currentLayout.structure;
  const theme = editorState.currentTheme;
  const prefix = isPreview ? 'preview-' : '';

  return editorState.vignettes.map((vig, i) => {
    const isSelected = !isPreview && i === editorState.selectedVig;
    const layoutStyle = getVignetteLayoutStyle(i, editorState.vignettes.length, structure);
    const borderClass = editorState.panelBorder;

    return `
      <div class="vignette ${borderClass} ${isSelected ? 'selected' : ''} squishy"
           ${isPreview ? '' : `data-vig="${i}"`}
           style="position:relative;background:#111;min-height:${layoutStyle.minHeight};flex:${layoutStyle.flex};min-width:${layoutStyle.minWidth};overflow:hidden;${layoutStyle.transform !== 'none' ? `transform:${layoutStyle.transform};` : ''}">

        <!-- Background + Characters Canvas -->
        <canvas id="${prefix}vig-canvas-${i}" style="position:absolute;inset:0;width:100%;height:100%;${isSelected ? 'cursor:grab;touch-action:none' : 'pointer-events:none'}"></canvas>

        <!-- FX Overlay Canvas -->
        <canvas id="${prefix}vig-fx-${i}" class="vignette-fx-layer" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas>

        <!-- Panel Number Badge -->
        <div style="position:absolute;top:8px;left:8px;width:24px;height:24px;background:${theme.inkColor};color:#fff;border-radius:3px;display:flex;align-items:center;justify-content:center;font-family:var(--font-comic);font-weight:900;font-size:0.8rem;z-index:6;opacity:0.85">
          ${i + 1}
        </div>

        <!-- Items Overlay -->
        ${(vig.items || []).map((it, itemIdx) => `
          <div class="item-sticker"
               ${isPreview ? '' : `data-drag-kind="items" data-drag-vig="${i}" data-drag-idx="${itemIdx}"`}
               style="position:absolute;top:${it.y}%;left:${it.x}%;font-size:2.5rem;filter:drop-shadow(2px 4px 8px rgba(0,0,0,0.5));z-index:4;${isPreview ? '' : 'cursor:move;touch-action:none;user-select:none'}"
               title="${isPreview ? '' : 'Arrastra para mover'}">
            ${escapeHTML(it.emoji)}
            ${isPreview ? '' : `<span class="overlay-del-btn" data-del-kind="items" data-del-vig="${i}" data-del-idx="${itemIdx}" title="Eliminar objeto">×</span>`}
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
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:2px;gap:6px">
                  <span style="font-size:0.55rem;color:${b.type === 'narration' ? '#ccc' : 'var(--secondary)'};font-family:var(--font-display);font-weight:800">
                    🖐️ Mover
                  </span>
                  <span class="bubble-del-btn" data-del-kind="bubbles" data-del-vig="${i}" data-del-idx="${bi}" style="background:#ff1744;color:#fff;border-radius:50%;width:15px;height:15px;display:inline-flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:900;cursor:pointer" title="Eliminar">×</span>
                </div>
              `}
              <span>${escapeHTML(b.text)}</span>
            </div>
          `;
        }).join('')}

        <!-- Sound FX Labels -->
        ${(vig.sfx || []).map((sf, si) => `
          <div class="manga-sfx manga-sfx--${escapeHTML(sf.style)}"
               ${isPreview ? '' : `data-drag-kind="sfx" data-drag-vig="${i}" data-drag-idx="${si}"`}
               style="top:${sf.y}%;left:${sf.x}%;color:${escapeHTML(sf.color)};${isPreview ? '' : 'pointer-events:auto;cursor:move;touch-action:none'}">
            ${escapeHTML(sf.text)}
            ${isPreview ? '' : `<span class="overlay-del-btn" data-del-kind="sfx" data-del-vig="${i}" data-del-idx="${si}" title="Eliminar onomatopeya">×</span>`}
          </div>
        `).join('')}

      </div>
    `;
  }).join('');
}

/* ---- Render Canvas: Background + Characters ---- */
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
  const h = parent.clientHeight || 300;
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  // 1. Render Manga Background
  try {
    renderMangaBackground(ctx, w, h, vig.background);
  } catch {
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, w, h);
  }

  const showJoints = !isPreview && i === editorState.selectedVig;
  const isSingleChar = !vig.charRight;

  // Track reference canvas size for accurate PNG export scaling
  if (!isPreview) {
    vig.refW = w;
    vig.refH = h;
  }

  // 2. Render Left Character
  if (vig.charLeft) {
    const posX = isSingleChar ? w * 0.5 : w * 0.28;
    if (!vig.poseLeft) vig.poseLeft = getPresetPoses(posX, h - 60, 0.75).kamehameha;
    const poseToDraw = isPreview && vig.refW ? scalePose(vig.poseLeft, w, h, vig.refW, vig.refH) : vig.poseLeft;

    renderSkeleton(ctx, poseToDraw, {
      skinColor: vig.charLeft.skinColor || '#ffdbac',
      shirtColor: vig.charLeft.shirtColor || '#f59e0b',
      pantsColor: vig.charLeft.pantsColor || '#1e3a8a',
      hairColor: vig.charLeft.hairColor || '#ffd500',
      eyeColor: vig.charLeft.eyeColor || '#00e5ff',
      eyeStyle: vig.charLeft.eyeStyle || 'saiyan_cyan',
      mouthStyle: vig.charLeft.mouthStyle || 'grin_teeth',
      hairStyle: vig.charLeft.hairStyle || 'goku_saiyan',
      auraEffect: vig.charLeft.auraEffect || 'ki_golden',
      hasCape: vig.charLeft.hasCape || false,
      limbThickness: 10,
    }, { showJoints, activeJoint: showJoints ? editorState.activeJoint : null });
  }

  // 3. Render Right Character
  if (vig.charRight) {
    if (!vig.poseRight) vig.poseRight = getPresetPoses(w * 0.72, h - 60, 0.75).ninja;
    const poseToDraw = isPreview && vig.refW ? scalePose(vig.poseRight, w, h, vig.refW, vig.refH) : vig.poseRight;

    renderSkeleton(ctx, poseToDraw, {
      skinColor: vig.charRight.skinColor || '#ffdbac',
      shirtColor: vig.charRight.shirtColor || '#ffd500',
      pantsColor: vig.charRight.pantsColor || '#78350f',
      hairColor: vig.charRight.hairColor || '#ffffff',
      eyeColor: vig.charRight.eyeColor || '#111111',
      eyeStyle: vig.charRight.eyeStyle || 'saitama_derp',
      mouthStyle: vig.charRight.mouthStyle || 'smile',
      hairStyle: vig.charRight.hairStyle || 'saitama_bald',
      auraEffect: vig.charRight.auraEffect || 'none',
      hasCape: vig.charRight.hasCape ?? true,
      limbThickness: 10,
    }, { showJoints, activeJoint: showJoints ? editorState.activeJoint : null });
  }
}

function scalePose(pose, targetW, targetH, refW, refH) {
  if (!refW || !refH || refW === targetW && refH === targetH) return pose;
  const sx = targetW / refW;
  const sy = targetH / refH;
  const scaled = {};
  for (const key of Object.keys(pose)) {
    const pt = pose[key];
    if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
      scaled[key] = { ...pt, x: pt.x * sx, y: pt.y * sy };
    } else {
      scaled[key] = pt;
    }
  }
  return scaled;
}

function renderVignetteFX(vig, i, isPreview = false) {
  const prefix = isPreview ? 'preview-' : '';
  const cvs = document.getElementById(`${prefix}vig-fx-${i}`);
  if (!cvs) return;
  const parent = cvs.parentElement;
  cvs.width = parent.clientWidth || 400;
  cvs.height = parent.clientHeight || 300;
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
    } catch {
      // Skip unknown effect
    }
  });
}

/* ---- Panel Content Renderer ---- */
function renderPanelContent() {
  const vig = getSelectedVig();
  const myChars = backpack.getCharacters();

  switch (editorState.activeTab) {
    case 'Fondos':
      return `
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="manga-section-title">
            🎨 Fondo del Panel ${editorState.selectedVig + 1}
          </div>

          <div class="manga-option-grid">
            ${MANGA_BACKGROUNDS.map(bg => `
              <div class="manga-option-card squishy ${vig.background === bg.id ? 'active' : ''}"
                   data-set-bg="${bg.id}">
                <canvas class="manga-preview" data-bg-preview="${bg.id}" width="120" height="48"></canvas>
                <span>${bg.label}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;

    case 'Efectos':
      return `
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="manga-section-title">
            ⚡ Efectos Manga — Panel ${editorState.selectedVig + 1}
          </div>

          <div style="font-family:var(--font-display);font-weight:800;font-size:0.8rem;color:var(--secondary);margin-bottom:-6px">
            🏃 Líneas de Acción:
          </div>
          <div class="manga-option-grid">
            ${MANGA_EFFECTS.filter(e => e.category === 'lines' || e.category === 'impact').map(ef => `
              <div class="manga-option-card squishy ${(vig.activeEffects || []).includes(ef.id) ? 'active' : ''}"
                   data-toggle-fx="${ef.id}">
                <span style="font-size:1.4rem">${ef.category === 'lines' ? '〰️' : '💥'}</span>
                <span>${ef.label}</span>
              </div>
            `).join('')}
          </div>

          <div style="font-family:var(--font-display);font-weight:800;font-size:0.8rem;color:var(--tertiary);margin-bottom:-6px">
            🌫️ Atmósfera:
          </div>
          <div class="manga-option-grid">
            ${MANGA_EFFECTS.filter(e => e.category === 'atmosphere' || e.category === 'tone').map(ef => `
              <div class="manga-option-card squishy ${(vig.activeEffects || []).includes(ef.id) ? 'active' : ''}"
                   data-toggle-fx="${ef.id}">
                <span style="font-size:1.4rem">${ef.category === 'atmosphere' ? '🌧️' : '📐'}</span>
                <span>${ef.label}</span>
              </div>
            `).join('')}
          </div>

          <div style="font-family:var(--font-display);font-weight:800;font-size:0.8rem;color:var(--primary);margin-bottom:-6px">
            🔥 Energía y Drama:
          </div>
          <div class="manga-option-grid">
            ${MANGA_EFFECTS.filter(e => e.category === 'energy' || e.category === 'drama').map(ef => `
              <div class="manga-option-card squishy ${(vig.activeEffects || []).includes(ef.id) ? 'active' : ''}"
                   data-toggle-fx="${ef.id}">
                <span style="font-size:1.4rem">${ef.category === 'energy' ? '⚡' : '🎬'}</span>
                <span>${ef.label}</span>
              </div>
            `).join('')}
          </div>

          <button class="btn btn-danger btn-sm squishy" id="clear-fx-btn" style="margin-top:4px">
            🗑️ Quitar Todos los Efectos
          </button>

          <div class="manga-section-title" style="margin-top:4px">
            💥 Onomatopeyas Manga
          </div>
          <div class="manga-option-grid">
            ${MANGA_SFX.map((sf, idx) => `
              <div class="manga-option-card squishy" data-add-sfx="${idx}" style="font-family:var(--font-comic);font-size:0.9rem;letter-spacing:1px">
                ${sf.label}
              </div>
            `).join('')}
          </div>

          <!-- Custom SFX Creator -->
          <div style="background:#fff;padding:12px;border-radius:14px;border:2px solid var(--outline-variant);display:flex;flex-direction:column;gap:8px">
            <div style="font-family:var(--font-display);font-weight:800;font-size:0.8rem;color:var(--primary)">
              ✍️ Crear Onomatopeya Propia:
            </div>
            <input type="text" id="custom-sfx-text" value="${escapeHTML(editorState.customSfxText)}" placeholder="Ej: ¡BUM!, ¡ZAS!"
                   style="width:100%;padding:7px 10px;border:2px solid var(--outline-variant);border-radius:10px;font-family:var(--font-comic);font-size:1rem"/>
            <div style="display:flex;gap:6px;align-items:center">
              <select id="custom-sfx-style" style="flex:1;padding:6px;border-radius:8px;border:2px solid var(--outline-variant);font-size:0.75rem;font-weight:700">
                <option value="impact" ${editorState.customSfxStyle === 'impact' ? 'selected' : ''}>Impacto</option>
                <option value="energy" ${editorState.customSfxStyle === 'energy' ? 'selected' : ''}>Energía</option>
                <option value="subtle" ${editorState.customSfxStyle === 'subtle' ? 'selected' : ''}>Sutil</option>
              </select>
              <input type="color" id="custom-sfx-color" value="${escapeHTML(editorState.customSfxColor)}" title="Color" style="width:40px;height:32px;border:none;border-radius:6px;cursor:pointer"/>
            </div>
            <button class="btn btn-primary btn-sm squishy" id="add-custom-sfx-btn">💥 Añadir Onomatopeya</button>
          </div>

          ${(vig.sfx || []).length > 0 ? `
            <div style="background:#fff;padding:10px 12px;border-radius:14px;border:2px solid var(--outline-variant)">
              <div style="font-family:var(--font-display);font-weight:800;font-size:0.78rem;margin-bottom:6px">
                Onomatopeyas en este panel:
              </div>
              ${vig.sfx.map((sf, si) => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-top:${si === 0 ? 'none' : '1px solid #eee'}">
                  <span style="font-family:var(--font-comic);font-size:0.95rem">${escapeHTML(sf.text)}</span>
                  <button class="tag squishy" data-del-sfx="${si}" style="padding:2px 8px;font-size:0.7rem;color:#c62828">🗑️</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;

    case 'Diálogos':
      return `
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="manga-section-title">
            💬 Diálogos — Panel ${editorState.selectedVig + 1}
            <span style="font-size:0.7rem;font-weight:700">🖐️ ¡Arrastra!</span>
          </div>

          <!-- Mensaje 1 -->
          <div style="background:#fff;padding:12px;border-radius:14px;border:2px solid var(--outline-variant);display:flex;flex-direction:column;gap:8px">
            <div style="font-family:var(--font-display);font-weight:800;font-size:0.85rem;color:var(--secondary);display:flex;align-items:center;justify-content:space-between">
              <span>👤 Mensaje 1:</span>
              <select id="type-select-1" style="font-size:0.75rem;padding:2px 6px;border-radius:6px">
                ${BUBBLE_TYPES.map(t => `<option value="${t.id}" ${t.id === editorState.bubbleType1 ? 'selected' : ''}>${t.label}</option>`).join('')}
              </select>
            </div>
            <input type="text" id="msg1-input" value="${escapeHTML(editorState.msg1)}" placeholder="Escribe el diálogo y pulsa Enter..."
                   style="width:100%;padding:8px 12px;border:2px solid var(--outline-variant);border-radius:999px;font-family:var(--font-comic);font-size:0.95rem"/>
            <button class="btn btn-secondary btn-sm squishy" id="add-msg1-btn">
              💬 Añadir Globo
            </button>
          </div>

          <!-- Mensaje 2 -->
          <div style="background:#fff;padding:12px;border-radius:14px;border:2px solid var(--outline-variant);display:flex;flex-direction:column;gap:8px">
            <div style="font-family:var(--font-display);font-weight:800;font-size:0.85rem;color:var(--tertiary);display:flex;align-items:center;justify-content:space-between">
              <span>🦹 Mensaje 2:</span>
              <select id="type-select-2" style="font-size:0.75rem;padding:2px 6px;border-radius:6px">
                ${BUBBLE_TYPES.map(t => `<option value="${t.id}" ${t.id === editorState.bubbleType2 ? 'selected' : ''}>${t.label}</option>`).join('')}
              </select>
            </div>
            <input type="text" id="msg2-input" value="${escapeHTML(editorState.msg2)}" placeholder="Escribe el diálogo y pulsa Enter..."
                   style="width:100%;padding:8px 12px;border:2px solid var(--outline-variant);border-radius:999px;font-family:var(--font-comic);font-size:0.95rem"/>
            <button class="btn btn-tertiary btn-sm squishy" id="add-msg2-btn">
              💬 Añadir Globo
            </button>
          </div>

          ${(vig.bubbles || []).length > 0 ? `
            <div style="background:#fff;padding:12px;border-radius:14px;border:2px solid var(--outline-variant);display:flex;flex-direction:column;gap:10px">
              <div style="font-family:var(--font-display);font-weight:800;font-size:0.8rem;color:var(--primary)">
                ✏️ Editar Globos del Panel:
              </div>
              ${vig.bubbles.map((b, bi) => `
                <div style="display:flex;flex-direction:column;gap:6px;padding:8px;background:var(--surface-container-low);border-radius:10px">
                  <div style="display:flex;gap:4px;align-items:center">
                    <span style="font-size:0.7rem;font-weight:900">#${bi + 1}</span>
                    <select data-edit-bubble-type="${bi}" style="flex:1;font-size:0.72rem;padding:2px 4px;border-radius:6px;border:1px solid var(--outline-variant)">
                      ${BUBBLE_TYPES.map(t => `<option value="${t.id}" ${t.id === b.type ? 'selected' : ''}>${t.label}</option>`).join('')}
                    </select>
                    <button class="tag squishy" data-del-bubble-panel="${bi}" style="padding:2px 6px;font-size:0.65rem;color:#c62828" title="Eliminar">🗑️</button>
                  </div>
                  <input type="text" data-edit-bubble-text="${bi}" value="${escapeHTML(b.text)}"
                         style="width:100%;padding:5px 8px;border:1px solid var(--outline-variant);border-radius:8px;font-family:var(--font-comic);font-size:0.9rem"/>
                  <div style="display:flex;gap:3px;justify-content:flex-end">
                    <button class="tag squishy" data-move-bubble="${bi}" data-dir="up" style="padding:2px 6px;font-size:0.65rem">⬆</button>
                    <button class="tag squishy" data-move-bubble="${bi}" data-dir="down" style="padding:2px 6px;font-size:0.65rem">⬇</button>
                    <button class="tag squishy" data-move-bubble="${bi}" data-dir="left" style="padding:2px 6px;font-size:0.65rem">⬅</button>
                    <button class="tag squishy" data-move-bubble="${bi}" data-dir="right" style="padding:2px 6px;font-size:0.65rem">➡</button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;

    case 'Personajes':
      return `
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="manga-section-title">
            🎭 Personajes — Panel ${editorState.selectedVig + 1}
          </div>

          <div style="background:#fff;padding:12px;border-radius:14px;border:2px solid var(--outline-variant);display:flex;flex-direction:column;gap:8px">
            <div style="font-family:var(--font-display);font-weight:800;font-size:0.85rem;color:var(--secondary)">
              👤 Personaje 1 (Héroe):
            </div>
            <select id="select-char-left" style="width:100%;padding:8px 12px;border-radius:10px;border:2px solid var(--outline-variant);font-family:var(--font-display);font-weight:700">
              <option value="none">-- Sin personaje --</option>
              ${myChars.map(c => `
                <option value="${escapeHTML(c.id)}" ${vig.charLeft?.id === c.id ? 'selected' : ''}>${escapeHTML(c.face || '💥')} ${escapeHTML(c.name)}</option>
              `).join('')}
            </select>
            ${vig.charLeft ? `
              <div style="display:flex;gap:4px;flex-wrap:wrap;padding-top:4px">
                <button class="tag squishy" data-pose-left="kamehameha" style="font-size:0.7rem;background:#ffe174">💥 Kamehameha</button>
                <button class="tag squishy" data-pose-left="wave" style="font-size:0.7rem">👋 Saludar</button>
                <button class="tag squishy" data-pose-left="run" style="font-size:0.7rem">🏃 Correr</button>
                <button class="tag squishy" data-pose-left="jump" style="font-size:0.7rem">🦘 Saltar</button>
                <button class="tag squishy" data-pose-left="ninja" style="font-size:0.7rem">🥷 Ninja</button>
                <button class="tag squishy" id="flip-left-btn" style="font-size:0.7rem">↔️ Voltear</button>
              </div>
            ` : ''}
          </div>

          <div style="background:#fff;padding:12px;border-radius:14px;border:2px solid var(--outline-variant);display:flex;flex-direction:column;gap:8px">
            <div style="font-family:var(--font-display);font-weight:800;font-size:0.85rem;color:var(--tertiary)">
              🦹 Personaje 2 (Rival):
            </div>
            <select id="select-char-right" style="width:100%;padding:8px 12px;border-radius:10px;border:2px solid var(--outline-variant);font-family:var(--font-display);font-weight:700">
              <option value="none" ${!vig.charRight ? 'selected' : ''}>-- Ninguno --</option>
              ${myChars.map(c => `
                <option value="${escapeHTML(c.id)}" ${vig.charRight?.id === c.id ? 'selected' : ''}>${escapeHTML(c.face || '💥')} ${escapeHTML(c.name)}</option>
              `).join('')}
            </select>
            ${vig.charRight ? `
              <div style="display:flex;gap:4px;flex-wrap:wrap;padding-top:4px">
                <button class="tag squishy" data-pose-right="ninja" style="font-size:0.7rem">🥷 Ninja</button>
                <button class="tag squishy" data-pose-right="jump" style="font-size:0.7rem">🦘 Saltar</button>
                <button class="tag squishy" data-pose-right="stand" style="font-size:0.7rem">🧍 De Pie</button>
                <button class="tag squishy" data-pose-right="kamehameha" style="font-size:0.7rem">💥 Ataque</button>
                <button class="tag squishy" id="flip-right-btn" style="font-size:0.7rem">↔️ Voltear</button>
              </div>
            ` : ''}
          </div>

          ${vig.charLeft || vig.charRight ? `
            <button class="btn btn-surface btn-sm squishy" id="swap-chars-btn">
              🔄 Intercambiar Personajes (Izq ↔ Der)
            </button>
          ` : ''}
        </div>
      `;

    case 'Objetos':
      return `
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="manga-section-title">⚔️ Objetos y Criaturas</div>
          <div class="manga-option-grid">
            ${ITEMS_AND_OBJECTS.map((it, idx) => `
              <div class="manga-option-card squishy" data-item-add="${idx}">
                <span style="font-size:1.8rem">${it.emoji}</span>
                <span>${it.label}</span>
              </div>
            `).join('')}
          </div>
          <div class="manga-section-title" style="margin-top:4px">🐉 Criaturas</div>
          <div class="manga-option-grid">
            ${ANIMALS_AND_PETS.map((an, idx) => `
              <div class="manga-option-card squishy" data-pet-add="${idx}">
                <span style="font-size:1.8rem">${an.emoji}</span>
                <span>${an.label}</span>
              </div>
            `).join('')}
          </div>
          ${(vig.items || []).length > 0 ? `
            <button class="btn btn-danger btn-sm squishy" id="clear-items-btn">
              🗑️ Quitar Objetos de este Panel (${vig.items.length})
            </button>
          ` : ''}
        </div>
      `;

    case 'Página':
      return `
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="manga-section-title">🎨 Tema Visual</div>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${MANGA_THEMES.map(t => `
              <div class="manga-option-card squishy ${t.id === editorState.currentTheme.id ? 'active' : ''}"
                   data-set-theme="${t.id}" style="flex-direction:row;justify-content:flex-start;gap:10px;padding:8px 12px">
                <div style="width:28px;height:28px;background:${t.headerBg};border-radius:4px;border:2px solid ${t.inkColor};flex-shrink:0"></div>
                <span>${t.label}</span>
              </div>
            `).join('')}
          </div>

          <div class="manga-section-title" style="margin-top:4px">✒️ Borde de Paneles</div>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${PANEL_BORDERS.map(b => `
              <div class="manga-option-card squishy ${b.id === editorState.panelBorder ? 'active' : ''}"
                   data-set-border="${b.id}" style="flex-direction:row;justify-content:flex-start;gap:10px;padding:8px 12px">
                <span>${b.label}</span>
              </div>
            `).join('')}
          </div>

          <div class="manga-section-title" style="margin-top:4px">📄 Textura de Página</div>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${PAGE_TEXTURES.map(p => `
              <div class="manga-option-card squishy ${p.id === editorState.pageTexture ? 'active' : ''}"
                   data-set-texture="${p.id}" style="flex-direction:row;justify-content:flex-start;gap:10px;padding:8px 12px">
                <span>${p.label}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;

    default:
      return '';
  }
}

/* ---- Fullscreen Preview Modal ---- */
function openPreviewModal() {
  const existing = document.getElementById('comic-preview-overlay');
  if (existing) existing.remove();

  const theme = editorState.currentTheme;
  const textureClass = editorState.pageTexture === 'clean' ? '' : `manga-page--${editorState.pageTexture}`;

  const overlay = document.createElement('div');
  overlay.id = 'comic-preview-overlay';
  overlay.className = 'modal-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.78);z-index:250;display:flex;align-items:center;justify-content:center;padding:16px;';

  overlay.innerHTML = `
    <div class="animate-bounce-in" role="dialog" aria-modal="true"
         style="background:var(--surface);border-radius:20px;width:100%;max-width:980px;max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.5);border:4px solid ${theme.inkColor}">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 20px;background:${theme.headerBg};color:#fff;gap:12px">
        <div style="font-family:var(--font-comic);font-size:1.6rem;letter-spacing:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          ${escapeHTML(editorState.comicTitle)} — ${escapeHTML(editorState.comicIssue)}
        </div>
        <div style="display:flex;gap:8px;flex-shrink:0">
          <button class="btn btn-secondary btn-sm squishy" id="preview-export-png-btn">💾 Descargar PNG</button>
          <button class="btn btn-surface btn-sm squishy" id="preview-close-btn">✕ Cerrar</button>
        </div>
      </div>

      <div style="padding:18px;overflow-y:auto;background:#222;flex:1">
        <div style="background:${theme.headerBg};color:#fff;padding:8px 16px;font-family:var(--font-comic);font-size:1.2rem;border-radius:4px 4px 0 0;letter-spacing:2px;display:flex;justify-content:space-between">
          <span>${escapeHTML(theme.headerText)}</span>
          <span>${escapeHTML(editorState.comicIssue)}</span>
        </div>
        <div class="manga-page ${textureClass}" style="padding:12px;border:${theme.borderWidth}px solid ${theme.inkColor};border-top:none;border-radius:0 0 4px 4px">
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
  const onEsc = (e) => {
    if (e.key === 'Escape') close();
  };
  document.addEventListener('keydown', onEsc);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  overlay.querySelector('#preview-close-btn')?.addEventListener('click', close);
  overlay.querySelector('#preview-export-png-btn')?.addEventListener('click', async () => {
    sounds.playSparkle();
    await exportComicToPNG(editorState);
    showToast('¡Historieta descargada como PNG! 🎉', 'success');
  });

  requestAnimationFrame(() => renderAllVignetteCanvases(true));
}

/* ---- Event Setup ---- */
function setupEditorEvents() {
  const main = document.getElementById('app-main');

  // Keyboard shortcuts (Ctrl+Z for undo)
  window.__keydownHandler = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      e.preventDefault();
      performUndo();
    }
  };
  document.addEventListener('keydown', window.__keydownHandler);

  const refreshUndoBtn = () => {
    const btn = document.getElementById('undo-btn');
    if (!btn) return;
    btn.disabled = undoStack.length === 0;
    btn.style.opacity = undoStack.length === 0 ? '0.55' : '1';
  };

  const refreshNavButtons = () => {
    const leftBtn = document.getElementById('move-left-btn');
    const rightBtn = document.getElementById('move-right-btn');
    const delBtn = document.getElementById('del-vig-btn');
    if (leftBtn) {
      leftBtn.disabled = editorState.selectedVig === 0;
      leftBtn.style.opacity = leftBtn.disabled ? '0.5' : '1';
    }
    if (rightBtn) {
      rightBtn.disabled = editorState.selectedVig >= editorState.vignettes.length - 1;
      rightBtn.style.opacity = rightBtn.disabled ? '0.5' : '1';
    }
    if (delBtn) {
      delBtn.disabled = editorState.vignettes.length <= 1;
      delBtn.style.opacity = delBtn.disabled ? '0.5' : '1';
    }
    refreshUndoBtn();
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
    refreshNavButtons();
    scheduleSave();
  };

  function setupVigClicks() {
    let justDraggedJoint = false;

    // Select vignette
    main.querySelectorAll('[data-vig]').forEach(vigEl => {
      vigEl.addEventListener('click', (e) => {
        if (justDraggedJoint) {
          justDraggedJoint = false;
          return;
        }
        if (e.target.closest('[data-drag-kind]') || e.target.closest('[data-del-kind]')) return;
        const idx = parseInt(vigEl.dataset.vig, 10);
        if (idx === editorState.selectedVig) return;
        sounds.playPop();
        editorState.selectedVig = idx;
        updateVig();
        const panel = document.getElementById('panel-content');
        if (panel) {
          panel.innerHTML = renderPanelContent();
          setupPanelClicks();
          renderBgPreviews();
        }
      });
    });

    // Joint dragging on selected vignette canvas (mouse + touch)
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
        const jLeft = vig.poseLeft ? getClosestJoint(vig.poseLeft, pt, 30) : null;
        const jRight = vig.poseRight ? getClosestJoint(vig.poseRight, pt, 30) : null;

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
        refreshUndoBtn();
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

    // Leak-free Drag-and-Drop for Bubbles, Items, and SFX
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
          const pctX = Math.max(0, Math.min(86, Math.round((relX / rect.width) * 100)));
          const pctY = Math.max(0, Math.min(84, Math.round((relY / rect.height) * 100)));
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
          refreshUndoBtn();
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

    // Delete overlay elements (bubbles, items, SFX)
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
        const panel = document.getElementById('panel-content');
        if (panel && vigIdx === editorState.selectedVig) {
          panel.innerHTML = renderPanelContent();
          setupPanelClicks();
          renderBgPreviews();
        }
        const labels = { bubbles: 'Globo eliminado 🗑️', items: 'Objeto eliminado 🗑️', sfx: 'Onomatopeya eliminada 🗑️' };
        showToast(labels[kind] || 'Elemento eliminado 🗑️');
      });
    });
  }
  setupVigClicks();

  // Layout selector
  document.getElementById('layout-select')?.addEventListener('change', (e) => {
    const layout = MANGA_LAYOUTS.find(l => l.id === e.target.value);
    if (!layout) return;
    pushUndoSnapshot();
    sounds.playSparkle();
    editorState.currentLayout = layout;
    // Keep existing panels up to layout.count, or create new ones
    if (editorState.vignettes.length < layout.count) {
      while (editorState.vignettes.length < layout.count) {
        editorState.vignettes.push(createVignette(editorState.vignettes.length + 1));
      }
    }
    editorState.selectedVig = Math.min(editorState.selectedVig, editorState.vignettes.length - 1);
    persistState();
    renderEditor();
    showToast(`¡Layout "${layout.label}" aplicado! 📖`, 'success');
  });

  // Title & Issue inputs (live update cover banner)
  document.getElementById('comic-title-input')?.addEventListener('input', (e) => {
    editorState.comicTitle = e.target.value;
    const prev = document.getElementById('cover-title-preview');
    if (prev) prev.textContent = e.target.value;
    scheduleSave();
  });

  document.getElementById('comic-issue-input')?.addEventListener('input', (e) => {
    editorState.comicIssue = e.target.value;
    const prev = document.getElementById('cover-issue-preview');
    if (prev) prev.textContent = e.target.value;
    scheduleSave();
  });

  // Undo button
  document.getElementById('undo-btn')?.addEventListener('click', performUndo);

  // Add panel
  document.getElementById('add-vig-btn')?.addEventListener('click', (e) => {
    pushUndoSnapshot();
    sounds.playSparkle();
    triggerSparkleOnElement(e.currentTarget);
    editorState.vignettes.push(createVignette(editorState.vignettes.length + 1));
    editorState.selectedVig = editorState.vignettes.length - 1;
    updateVig();
    const panel = document.getElementById('panel-content');
    if (panel) { panel.innerHTML = renderPanelContent(); setupPanelClicks(); renderBgPreviews(); }
    showToast(`¡Panel ${editorState.vignettes.length} añadido! ⚡`);
  });

  // Duplicate panel
  document.getElementById('dup-vig-btn')?.addEventListener('click', () => {
    pushUndoSnapshot();
    sounds.playPop();
    const copy = deepClone(getSelectedVig());
    copy.id = Date.now();
    editorState.vignettes.splice(editorState.selectedVig + 1, 0, copy);
    editorState.selectedVig += 1;
    updateVig();
    const panel = document.getElementById('panel-content');
    if (panel) { panel.innerHTML = renderPanelContent(); setupPanelClicks(); renderBgPreviews(); }
    showToast('¡Panel duplicado! 📋');
  });

  // Move panel left / right
  document.getElementById('move-left-btn')?.addEventListener('click', () => {
    const i = editorState.selectedVig;
    if (i <= 0) return;
    pushUndoSnapshot();
    sounds.playPop();
    [editorState.vignettes[i - 1], editorState.vignettes[i]] = [editorState.vignettes[i], editorState.vignettes[i - 1]];
    editorState.selectedVig = i - 1;
    updateVig();
    showToast('Panel movido a la izquierda ←');
  });

  document.getElementById('move-right-btn')?.addEventListener('click', () => {
    const i = editorState.selectedVig;
    if (i >= editorState.vignettes.length - 1) return;
    pushUndoSnapshot();
    sounds.playPop();
    [editorState.vignettes[i], editorState.vignettes[i + 1]] = [editorState.vignettes[i + 1], editorState.vignettes[i]];
    editorState.selectedVig = i + 1;
    updateVig();
    showToast('Panel movido a la derecha →');
  });

  // Delete panel
  document.getElementById('del-vig-btn')?.addEventListener('click', () => {
    if (editorState.vignettes.length <= 1) {
      showToast('Debes tener al menos 1 panel', 'info');
      return;
    }
    pushUndoSnapshot();
    sounds.playPop();
    editorState.vignettes.splice(editorState.selectedVig, 1);
    editorState.selectedVig = Math.max(0, editorState.selectedVig - 1);
    updateVig();
    const panel = document.getElementById('panel-content');
    if (panel) { panel.innerHTML = renderPanelContent(); setupPanelClicks(); renderBgPreviews(); }
    showToast('Panel eliminado 🗑️');
  });

  // Export PNG
  document.getElementById('export-png-btn')?.addEventListener('click', async (e) => {
    sounds.playFanfare();
    triggerSparkleOnElement(e.currentTarget);
    try {
      await exportComicToPNG(editorState);
      showToast('¡Historieta exportada como PNG! 🎉', 'success');
    } catch {
      showToast('Error al exportar la historieta', 'error');
    }
  });

  // Preview modal (FIXED)
  document.getElementById('preview-comic-btn')?.addEventListener('click', (e) => {
    sounds.playFanfare();
    triggerSparkleOnElement(e.currentTarget);
    openPreviewModal();
  });

  // Reset / New comic
  document.getElementById('reset-comic-btn')?.addEventListener('click', () => {
    showModal({
      title: '¿Empezar una historieta nueva?',
      message: 'Se borrarán los paneles actuales. ¡También puedes pulsar PNG antes para guardarla!',
      confirmText: '✨ Sí, empezar nueva',
      cancelText: 'Cancelar',
      type: 'danger',
      onConfirm: () => {
        pushUndoSnapshot();
        const layout = editorState.currentLayout;
        editorState.comicTitle = '¡NUEVA HISTORIETA!';
        editorState.comicIssue = 'Nº 1';
        editorState.selectedVig = 0;
        editorState.vignettes = Array.from({ length: layout.count }, (_, i) => createVignette(i + 1));
        persistState();
        renderEditor();
        showToast('¡Nueva historieta lista! ✨', 'success');
      }
    });
  });

  // Panel tabs
  main.querySelectorAll('[data-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      sounds.playPop();
      editorState.activeTab = tab.dataset.tab;
      document.getElementById('panel-content').innerHTML = renderPanelContent();
      main.querySelectorAll('[data-tab]').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === editorState.activeTab);
        t.style.borderBottomColor = t.dataset.tab === editorState.activeTab ? 'var(--secondary)' : 'transparent';
      });
      setupPanelClicks();
      renderBgPreviews();
    });
  });

  setupPanelClicks();
  renderBgPreviews();

  function setupPanelClicks() {
    const panel = document.getElementById('panel-content');
    if (!panel) return;
    const vig = getSelectedVig();
    const myChars = backpack.getCharacters();

    // --- Fondos Tab ---
    panel.querySelectorAll('[data-set-bg]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        vig.background = btn.dataset.setBg;
        renderVignetteCanvas(vig, editorState.selectedVig, false);
        panel.querySelectorAll('[data-set-bg]').forEach(b => b.classList.toggle('active', b.dataset.setBg === vig.background));
        refreshUndoBtn();
        scheduleSave();
      });
    });

    // --- Efectos Tab ---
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
        refreshUndoBtn();
        scheduleSave();
      });
    });

    document.getElementById('clear-fx-btn')?.addEventListener('click', () => {
      pushUndoSnapshot();
      sounds.playPop();
      vig.activeEffects = [];
      renderVignetteFX(vig, editorState.selectedVig, false);
      panel.querySelectorAll('[data-toggle-fx]').forEach(b => b.classList.remove('active'));
      refreshUndoBtn();
      scheduleSave();
      showToast('Efectos eliminados 🗑️');
    });

    panel.querySelectorAll('[data-add-sfx]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playSparkle();
        const sf = MANGA_SFX[parseInt(btn.dataset.addSfx, 10)];
        if (!vig.sfx) vig.sfx = [];
        vig.sfx.push({
          text: sf.text,
          style: sf.style,
          color: sf.color,
          x: 15 + Math.round(Math.random() * 45),
          y: 20 + Math.round(Math.random() * 35),
        });
        updateVig();
        panel.innerHTML = renderPanelContent();
        setupPanelClicks();
        showToast(`¡${sf.label} añadido! 💥`);
      });
    });

    document.getElementById('custom-sfx-text')?.addEventListener('input', (e) => { editorState.customSfxText = e.target.value; });
    document.getElementById('custom-sfx-style')?.addEventListener('change', (e) => { editorState.customSfxStyle = e.target.value; });
    document.getElementById('custom-sfx-color')?.addEventListener('input', (e) => { editorState.customSfxColor = e.target.value; });
    document.getElementById('add-custom-sfx-btn')?.addEventListener('click', () => {
      const txt = (document.getElementById('custom-sfx-text')?.value || '').trim();
      if (!txt) return;
      pushUndoSnapshot();
      sounds.playSparkle();
      if (!vig.sfx) vig.sfx = [];
      vig.sfx.push({
        text: txt,
        style: editorState.customSfxStyle,
        color: editorState.customSfxColor,
        x: 18 + Math.round(Math.random() * 40),
        y: 22 + Math.round(Math.random() * 35),
      });
      updateVig();
      panel.innerHTML = renderPanelContent();
      setupPanelClicks();
      showToast(`¡${txt} añadido! 💥`);
    });

    panel.querySelectorAll('[data-del-sfx]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        vig.sfx.splice(parseInt(btn.dataset.delSfx, 10), 1);
        updateVig();
        panel.innerHTML = renderPanelContent();
        setupPanelClicks();
        showToast('Onomatopeya eliminada 🗑️');
      });
    });

    // --- Diálogos Tab ---
    const addBubble = (inputId, typeKey, x, y) => {
      const input = document.getElementById(inputId);
      const txt = (input?.value || '').trim();
      if (!txt) return;
      pushUndoSnapshot();
      sounds.playPop();
      if (inputId === 'msg1-input') editorState.msg1 = txt;
      else editorState.msg2 = txt;
      vig.bubbles.push({ text: txt, type: editorState[typeKey], x, y });
      updateVig();
      panel.innerHTML = renderPanelContent();
      setupPanelClicks();
      showToast('Globo añadido 💬');
    };

    document.getElementById('type-select-1')?.addEventListener('change', (e) => { editorState.bubbleType1 = e.target.value; });
    document.getElementById('type-select-2')?.addEventListener('change', (e) => { editorState.bubbleType2 = e.target.value; });
    document.getElementById('add-msg1-btn')?.addEventListener('click', () => addBubble('msg1-input', 'bubbleType1', 8, 12));
    document.getElementById('add-msg2-btn')?.addEventListener('click', () => addBubble('msg2-input', 'bubbleType2', 45, 16));
    document.getElementById('msg1-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') addBubble('msg1-input', 'bubbleType1', 8, 12); });
    document.getElementById('msg2-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') addBubble('msg2-input', 'bubbleType2', 45, 16); });

    panel.querySelectorAll('[data-edit-bubble-text]').forEach(input => {
      input.addEventListener('input', () => {
        const bi = parseInt(input.dataset.editBubbleText, 10);
        if (!vig.bubbles[bi]) return;
        vig.bubbles[bi].text = input.value;
        const bEl = main.querySelector(`[data-drag-kind="bubbles"][data-drag-vig="${editorState.selectedVig}"][data-drag-idx="${bi}"] > span`);
        if (bEl) bEl.textContent = input.value;
        scheduleSave();
      });
    });

    panel.querySelectorAll('[data-edit-bubble-type]').forEach(sel => {
      sel.addEventListener('change', () => {
        const bi = parseInt(sel.dataset.editBubbleType, 10);
        if (!vig.bubbles[bi]) return;
        pushUndoSnapshot();
        vig.bubbles[bi].type = sel.value;
        updateVig();
      });
    });

    panel.querySelectorAll('[data-del-bubble-panel]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        vig.bubbles.splice(parseInt(btn.dataset.delBubblePanel, 10), 1);
        updateVig();
        panel.innerHTML = renderPanelContent();
        setupPanelClicks();
        showToast('Globo eliminado 🗑️');
      });
    });

    panel.querySelectorAll('[data-move-bubble]').forEach(btn => {
      btn.addEventListener('click', () => {
        sounds.playPop();
        const bIdx = parseInt(btn.dataset.moveBubble, 10);
        const dir = btn.dataset.dir;
        const b = vig.bubbles[bIdx];
        if (!b) return;
        if (dir === 'up') b.y = Math.max(0, b.y - 8);
        else if (dir === 'down') b.y = Math.min(82, b.y + 8);
        else if (dir === 'left') b.x = Math.max(0, b.x - 8);
        else if (dir === 'right') b.x = Math.min(80, b.x + 8);
        updateVig();
      });
    });

    // --- Personajes Tab ---
    document.getElementById('select-char-left')?.addEventListener('change', (e) => {
      pushUndoSnapshot();
      sounds.playPop();
      const val = e.target.value;
      vig.charLeft = val === 'none' ? null : deepClone(myChars.find(c => c.id === val) || null);
      vig.poseLeft = null;
      renderVignetteCanvas(vig, editorState.selectedVig, false);
      panel.innerHTML = renderPanelContent();
      setupPanelClicks();
      refreshUndoBtn();
      scheduleSave();
    });

    document.getElementById('select-char-right')?.addEventListener('change', (e) => {
      pushUndoSnapshot();
      sounds.playPop();
      const val = e.target.value;
      vig.charRight = val === 'none' ? null : deepClone(myChars.find(c => c.id === val) || null);
      vig.poseRight = null;
      renderVignetteCanvas(vig, editorState.selectedVig, false);
      panel.innerHTML = renderPanelContent();
      setupPanelClicks();
      refreshUndoBtn();
      scheduleSave();
    });

    panel.querySelectorAll('[data-pose-left]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        const cvs = document.getElementById(`vig-canvas-${editorState.selectedVig}`);
        const cw = cvs?.width || 400;
        const ch = cvs?.height || 300;
        const posX = vig.charRight ? cw * 0.28 : cw * 0.5;
        const presets = getPresetPoses(posX, ch - 60, 0.75);
        if (presets[btn.dataset.poseLeft]) {
          vig.poseLeft = presets[btn.dataset.poseLeft];
          renderVignetteCanvas(vig, editorState.selectedVig, false);
          refreshUndoBtn();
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
        const ch = cvs?.height || 300;
        const presets = getPresetPoses(cw * 0.72, ch - 60, 0.75);
        if (presets[btn.dataset.poseRight]) {
          vig.poseRight = presets[btn.dataset.poseRight];
          renderVignetteCanvas(vig, editorState.selectedVig, false);
          refreshUndoBtn();
          scheduleSave();
        }
      });
    });

    document.getElementById('flip-left-btn')?.addEventListener('click', () => {
      if (!vig.poseLeft) return;
      pushUndoSnapshot();
      sounds.playPop();
      const cvs = document.getElementById(`vig-canvas-${editorState.selectedVig}`);
      const centerX = vig.charRight ? (cvs?.width || 400) * 0.28 : (cvs?.width || 400) * 0.5;
      vig.poseLeft = flipPoseHorizontally(vig.poseLeft, centerX);
      renderVignetteCanvas(vig, editorState.selectedVig, false);
      refreshUndoBtn();
      scheduleSave();
    });

    document.getElementById('flip-right-btn')?.addEventListener('click', () => {
      if (!vig.poseRight) return;
      pushUndoSnapshot();
      sounds.playPop();
      const cvs = document.getElementById(`vig-canvas-${editorState.selectedVig}`);
      const centerX = (cvs?.width || 400) * 0.72;
      vig.poseRight = flipPoseHorizontally(vig.poseRight, centerX);
      renderVignetteCanvas(vig, editorState.selectedVig, false);
      refreshUndoBtn();
      scheduleSave();
    });

    document.getElementById('swap-chars-btn')?.addEventListener('click', () => {
      pushUndoSnapshot();
      sounds.playPop();
      [vig.charLeft, vig.charRight] = [vig.charRight, vig.charLeft];
      vig.poseLeft = null;
      vig.poseRight = null;
      renderVignetteCanvas(vig, editorState.selectedVig, false);
      panel.innerHTML = renderPanelContent();
      setupPanelClicks();
      refreshUndoBtn();
      scheduleSave();
      showToast('Personajes intercambiados 🔄');
    });

    // --- Objetos Tab ---
    panel.querySelectorAll('[data-item-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playSparkle();
        const item = ITEMS_AND_OBJECTS[parseInt(btn.dataset.itemAdd, 10)];
        if (!vig.items) vig.items = [];
        vig.items.push({ emoji: item.emoji, x: 20 + Math.round(Math.random() * 45), y: 40 + Math.round(Math.random() * 25) });
        updateVig();
        panel.innerHTML = renderPanelContent();
        setupPanelClicks();
        showToast(`${item.label} añadido! ⚔️`);
      });
    });

    panel.querySelectorAll('[data-pet-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playSparkle();
        const pet = ANIMALS_AND_PETS[parseInt(btn.dataset.petAdd, 10)];
        if (!vig.items) vig.items = [];
        vig.items.push({ emoji: pet.emoji, x: 20 + Math.round(Math.random() * 45), y: 45 + Math.round(Math.random() * 25) });
        updateVig();
        panel.innerHTML = renderPanelContent();
        setupPanelClicks();
        showToast(`${pet.label} añadido! 🐉`);
      });
    });

    document.getElementById('clear-items-btn')?.addEventListener('click', () => {
      pushUndoSnapshot();
      sounds.playPop();
      vig.items = [];
      updateVig();
      panel.innerHTML = renderPanelContent();
      setupPanelClicks();
      showToast('Objetos eliminados 🗑️');
    });

    // --- Página Tab ---
    panel.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = MANGA_THEMES.find(th => th.id === btn.dataset.setTheme);
        if (t) {
          pushUndoSnapshot();
          sounds.playSparkle();
          editorState.currentTheme = t;
          persistState();
          renderEditor();
          showToast(`Tema "${t.label}" aplicado! 🎨`, 'success');
        }
      });
    });

    panel.querySelectorAll('[data-set-border]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        editorState.panelBorder = btn.dataset.setBorder;
        updateVig();
        panel.querySelectorAll('[data-set-border]').forEach(b => b.classList.toggle('active', b.dataset.setBorder === editorState.panelBorder));
      });
    });

    panel.querySelectorAll('[data-set-texture]').forEach(btn => {
      btn.addEventListener('click', () => {
        pushUndoSnapshot();
        sounds.playPop();
        editorState.pageTexture = btn.dataset.setTexture;
        persistState();
        renderEditor();
      });
    });
  }

  /* Render mini background previews in the Fondos tab */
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
