/* ============================================
   CHISPA CREATIVA — Pizarra Mágica Pro
   With Magic Brushes (Rainbow, Sparkle, Glow),
   Voice & Audio SFX, and 1-Click Auto-Animation!
   ============================================ */

import { triggerSparkle, triggerSparkleOnElement } from '../components/sparkle.js';
import { showModal, showToast } from '../components/modal.js';
import { sounds } from '../services/audio.js';
import { renderMascot } from '../components/mascot.js';

const COLORS = [
  '#1b1c1c', '#ffffff', '#ff3b3b', '#ff8c42',
  '#ffd500', '#4CAF50', '#00baff', '#3b5bdb',
  '#9C27B0', '#ac2471', '#ff9de2', '#a8edea',
  '#8B4513', '#666666', '#ff6b35', '#2ecc71',
];

const STICKERS = ['⭐','❤️','🔥','💫','🌈','😄','😎','🦄','🐉','🎵','💥','✨'];

let state = {
  tool: 'pen', // 'pen', 'brush', 'magic-rainbow', 'magic-sparkle', 'magic-glow', 'eraser', 'fill'
  color: '#3b5bdb',
  brushSize: 8,
  isDrawing: false,
  history: [],
  historyIndex: -1,
  hue: 0,
};

export function renderPizarra(navigate) {
  const main = document.getElementById('app-main');

  main.innerHTML = `
    <div class="pizarra-layout">

      <!-- Toolbar -->
      <div class="pizarra-toolbar" id="pizarra-toolbar" role="toolbar" aria-label="Herramientas de dibujo">

        <!-- Basic Tools -->
        <button class="tool-chip active squishy" data-tool="pen" title="Lápiz" aria-label="Lápiz">
          <span class="material-symbols-outlined icon-filled">edit</span>
        </button>
        <button class="tool-chip squishy" data-tool="brush" title="Pincel" aria-label="Pincel">
          <span class="material-symbols-outlined">brush</span>
        </button>

        <!-- Magic Brushes -->
        <button class="tool-chip squishy" data-tool="magic-rainbow" title="Pincel Arcoíris Mágico" aria-label="Pincel Arcoíris Mágico" style="background:linear-gradient(135deg,#ff9a9e,#fecfef,#a1c4fd)">
          <span style="font-size:1.4rem">🌈</span>
        </button>
        <button class="tool-chip squishy" data-tool="magic-sparkle" title="Pincel Purpurina" aria-label="Pincel Purpurina">
          <span style="font-size:1.4rem">✨</span>
        </button>
        <button class="tool-chip squishy" data-tool="magic-glow" title="Pincel Neón Glow" aria-label="Pincel Neón Glow" style="background:#1b1c1c;color:#00ffff">
          <span style="font-size:1.4rem">💡</span>
        </button>

        <button class="tool-chip squishy" data-tool="eraser" title="Borrador" aria-label="Borrador">
          <span class="material-symbols-outlined">ink_eraser</span>
        </button>
        <button class="tool-chip squishy" data-tool="fill" title="Relleno" aria-label="Relleno">
          <span class="material-symbols-outlined">format_color_fill</span>
        </button>
        <button class="tool-chip squishy" id="stickers-btn" title="Stickers" aria-label="Stickers">
          <span class="material-symbols-outlined">mood</span>
        </button>

        <div style="width:100%;height:1px;background:var(--outline-variant);margin:4px 0"></div>

        <!-- Color Button -->
        <div style="position:relative">
          <button class="color-current squishy" id="color-btn"
                  style="background:${state.color};width:44px;height:44px;border-radius:50%;border:3px solid var(--outline-variant)"
                  title="Color actual"></button>
          <div class="color-picker-panel" id="color-picker" style="display:none">
            <div class="color-swatches" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
              ${COLORS.map(c => `
                <button class="color-swatch ${c === state.color ? 'active' : ''}"
                        style="background:${c};width:32px;height:32px;border-radius:50%;border:2px solid ${c==='#ffffff'?'#ccc':'transparent'}"
                        data-color="${c}"></button>
              `).join('')}
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:8px">
              <span style="font-size:0.75rem;font-weight:700;font-family:var(--font-display)">Grosor</span>
              <input type="range" id="brush-size" min="2" max="50" value="${state.brushSize}" style="flex:1"/>
            </div>
          </div>
        </div>

        <!-- Stickers panel -->
        <div class="color-picker-panel" id="stickers-panel" style="display:none;min-width:180px">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
            ${STICKERS.map(s => `
              <button class="squishy" data-sticker="${s}" style="font-size:1.8rem;padding:4px;border-radius:8px;background:var(--surface-container);border:2px solid var(--outline-variant)">${s}</button>
            `).join('')}
          </div>
        </div>

        <div style="width:100%;height:1px;background:var(--outline-variant);margin:4px 0"></div>

        <!-- Undo/Redo -->
        <button class="tool-chip squishy" id="undo-btn" title="Deshacer" disabled>
          <span class="material-symbols-outlined">undo</span>
        </button>

        <!-- Clear + Auto-Motion -->
        <button class="tool-chip squishy" id="clear-btn" title="Limpiar" style="background:var(--error-container)">
          <span class="material-symbols-outlined" style="color:var(--error)">delete</span>
        </button>
      </div>

      <!-- Main Canvas Area -->
      <div class="pizarra-canvas-wrapper" id="canvas-wrapper">
        <canvas id="pizarra-canvas"></canvas>

        <!-- Magic Auto-Motion Floating Button -->
        <button class="btn btn-tertiary btn-lg squishy animate-float" id="auto-motion-btn"
                style="position:absolute;bottom:16px;right:16px;z-index:20;box-shadow:0 8px 24px rgba(172,36,113,0.35)">
          <span style="font-size:1.4rem">✨</span> ¡Dar Vida Mágica!
        </button>

        <!-- Empty Hint -->
        <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;color:var(--outline-variant)" id="canvas-hint">
          <span style="font-size:4rem">🎨</span>
          <p style="font-family:var(--font-display);font-weight:800;font-size:1.1rem;margin-top:0.5rem">¡Dibuja algo genial aquí!</p>
        </div>
      </div>

    </div>
  `;

  // Render Mascot Assistant
  renderMascot(main.querySelector('.pizarra-layout'), "¡Dibuja lo que quieras! Cuando termines, presiona '¡Dar Vida Mágica!' ✨");

  setupCanvas(navigate);
}

function setupCanvas(navigate) {
  const canvas = document.getElementById('pizarra-canvas');
  const wrapper = document.getElementById('canvas-wrapper');
  const ctx = canvas.getContext('2d');
  const hint = document.getElementById('canvas-hint');

  function resizeCanvas() {
    const r = wrapper.getBoundingClientRect();
    const imageData = canvas.width > 0 ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
    canvas.width = r.width;
    canvas.height = r.height;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (imageData) ctx.putImageData(imageData, 0, 0);
  }

  resizeCanvas();
  new ResizeObserver(resizeCanvas).observe(wrapper);

  function saveHistory() {
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(canvas.toDataURL());
    state.historyIndex = state.history.length - 1;
    const undo = document.getElementById('undo-btn');
    if (undo) undo.disabled = state.historyIndex <= 0;
  }

  let lastX = 0, lastY = 0;

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches ? e.touches[0] : e;
    return {
      x: (touch.clientX - rect.left) * (canvas.width / rect.width),
      y: (touch.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function startDraw(e) {
    sounds.playSwoosh();
    state.isDrawing = true;
    const { x, y } = getPos(e);
    lastX = x; lastY = y;
    ctx.beginPath();
    ctx.moveTo(x, y);
    if (hint) hint.style.display = 'none';
    e.preventDefault();
  }

  function draw(e) {
    if (!state.isDrawing) return;
    e.preventDefault();
    const { x, y } = getPos(e);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (state.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = state.brushSize * 3;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = state.brushSize;

      if (state.tool === 'magic-rainbow') {
        state.hue = (state.hue + 4) % 360;
        ctx.strokeStyle = `hsl(${state.hue}, 100%, 50%)`;
      } else if (state.tool === 'magic-glow') {
        ctx.strokeStyle = '#00ffff';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#00ffff';
      } else if (state.tool === 'magic-sparkle') {
        ctx.strokeStyle = state.color;
        if (Math.random() > 0.4) {
          triggerSparkle(e.clientX || e.touches[0].clientX, e.clientY || e.touches[0].clientY);
        }
      } else {
        ctx.shadowBlur = 0;
        ctx.strokeStyle = state.color;
      }
    }

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.shadowBlur = 0;

    lastX = x; lastY = y;
  }

  function endDraw() {
    if (!state.isDrawing) return;
    state.isDrawing = false;
    ctx.globalCompositeOperation = 'source-over';
    saveHistory();
  }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', endDraw);
  canvas.addEventListener('mouseleave', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', draw, { passive: false });
  canvas.addEventListener('touchend', endDraw);

  // Tool buttons
  document.querySelectorAll('[data-tool]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      state.tool = btn.dataset.tool;
      document.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('active', b.dataset.tool === state.tool));
    });
  });

  // Color picker toggle
  document.getElementById('color-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    sounds.playPop();
    const picker = document.getElementById('color-picker');
    picker.style.display = picker.style.display === 'none' ? 'block' : 'none';
  });

  // Color selection
  document.querySelectorAll('[data-color]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      state.color = btn.dataset.color;
      document.getElementById('color-btn').style.background = state.color;
      document.getElementById('color-picker').style.display = 'none';
    });
  });

  // Brush size
  document.getElementById('brush-size')?.addEventListener('input', (e) => {
    state.brushSize = parseInt(e.target.value);
  });

  // Stickers toggle & placement
  document.getElementById('stickers-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    sounds.playPop();
    const panel = document.getElementById('stickers-panel');
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  });

  document.querySelectorAll('[data-sticker]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playSparkle();
      const s = btn.dataset.sticker;
      ctx.font = `${state.brushSize * 5 + 40}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(s, canvas.width / 2, canvas.height / 2);
      saveHistory();
      document.getElementById('stickers-panel').style.display = 'none';
      if (hint) hint.style.display = 'none';
    });
  });

  // Undo
  document.getElementById('undo-btn')?.addEventListener('click', () => {
    sounds.playPop();
    if (state.historyIndex > 0) {
      state.historyIndex--;
      const img = new Image();
      img.src = state.history[state.historyIndex];
      img.onload = () => {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
      };
    }
  });

  // Clear
  document.getElementById('clear-btn')?.addEventListener('click', () => {
    sounds.playPop();
    showModal({
      title: '¿Limpiar la pizarra?',
      message: '¿Quieres empezar un dibujo nuevo?',
      confirmText: 'Sí, limpiar 🧹',
      cancelText: 'No',
      type: 'danger',
      onConfirm: () => {
        sounds.playSwoosh();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        saveHistory();
        if (hint) hint.style.display = 'block';
      }
    });
  });

  // ✨ 1-Click Magic Auto-Motion (Animate the Drawing!)
  document.getElementById('auto-motion-btn')?.addEventListener('click', (e) => {
    triggerSparkleOnElement(e.currentTarget);
    sounds.playFanfare();
    showToast('✨ ¡Tu dibujo ha cobrado vida! Pasando al Estudio de Animación...', 'success');
    setTimeout(() => navigate('animar'), 800);
  });

  saveHistory();
}
