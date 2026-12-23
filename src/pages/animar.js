/* ============================================
   CHISPA CREATIVA — Estudio de Animación Automática por Poses
   Keyframe Pose Rigging + Auto-Tweening (30 FPS) + Voice Recorder
   ============================================ */

import { triggerSparkleOnElement } from '../components/sparkle.js';
import { showToast } from '../components/modal.js';
import { sounds } from '../services/audio.js';
import { VoiceRecorder } from '../services/voice-recorder.js';
import { backpack } from '../services/character-backpack.js';
import { renderMascot } from '../components/mascot.js';
import {
  getDefaultPose,
  getPresetPoses,
  renderSkeleton,
  getClosestJoint,
  moveJoint,
} from '../services/skeletal-rig.js';
import {
  getInterpolatedPoseAtTime,
  getMotionSequencePresets,
} from '../services/animator-tween.js';

let animState = {
  selectedCharId: null,
  currentChar: null,
  keyframes: [],
  currentKeyframeIndex: 0,
  isPlaying: false,
  playAnimFrame: null,
  showOnion: true,
  hideJoints: false,
  sidebarCollapsed: false,
  studioMaximized: false,
  activeJoint: null,
  isDragging: false,
  selectedPreset: 'custom',
  speed: 1, // multiplier
};

const voiceRecorder = new VoiceRecorder();

export function selectCharacterForAnim(charId) {
  animState.selectedCharId = charId;
  animState.currentChar = null;
  animState.keyframes = []; // reset keyframes to load new character pose
}

export function renderAnimar() {
  const main = document.getElementById('app-main');

  const myChars = backpack.getCharacters();
  
  // Find current character by selectedCharId or default to newest saved character
  let foundChar = myChars.find(c => c.id === animState.selectedCharId);
  if (!foundChar && myChars.length > 0) {
    foundChar = myChars[0];
    animState.selectedCharId = foundChar.id;
  }
  
  // If character changed or was null, update current character & keyframe pose
  if (animState.currentChar !== foundChar) {
    animState.currentChar = foundChar;
    if (foundChar && foundChar.pose) {
      animState.keyframes = [JSON.parse(JSON.stringify(foundChar.pose))];
      animState.currentKeyframeIndex = 0;
    }
  }
  const isMaximized = animState.studioMaximized;
  const isCollapsed = animState.sidebarCollapsed;

  const layoutStyle = isMaximized
    ? 'position:fixed;inset:0;z-index:450;background:var(--background);height:100vh;max-width:100%;padding:12px;display:flex;flex-direction:column;gap:8px;box-shadow:0 0 40px rgba(0,0,0,0.5)'
    : 'display:flex;flex-direction:column;height:calc(100vh - 110px);max-width:1300px;margin:0 auto;padding:8px 12px';

  main.innerHTML = `
    <div class="animar-layout" style="${layoutStyle}">

      <!-- Top Bar -->
      <div style="background:var(--surface-container);padding:8px 14px;border-radius:16px;border:3px solid var(--outline-variant);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;flex-shrink:0">
        <div style="display:flex;align-items:center;gap:8px">
          <h1 class="text-title" style="color:var(--primary);display:flex;align-items:center;gap:6px;font-size:1.1rem;margin:0">
            <span class="material-symbols-outlined icon-filled">movie_edit</span> Estudio de Animación
          </h1>
          <button class="tag squishy ${isCollapsed ? 'active' : ''}" id="toggle-sidebar-btn" style="font-size:0.75rem;padding:4px 8px" title="Ocultar/Mostrar Mochila de Personajes">
            ${isCollapsed ? '🎒 Mochila' : '◀ Ocultar Mochila'}
          </button>
        </div>

        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <!-- Voice Recorder Button -->
          <button class="btn btn-tertiary btn-sm squishy" id="voice-rec-btn" aria-label="Grabar voz">
            <span class="material-symbols-outlined icon-filled">mic</span>
            <span id="voice-rec-text">Grabar Voz 🎙️</span>
          </button>
          <button class="btn btn-surface btn-sm squishy" id="voice-play-btn" style="display:none">
            <span class="material-symbols-outlined icon-filled">play_arrow</span> Voz
          </button>

          <!-- Auto Motion Selector Presets -->
          <div style="display:flex;align-items:center;gap:4px;background:var(--surface-container-lowest);padding:2px 8px;border-radius:999px;border:2px solid var(--outline-variant)">
            <span style="font-size:0.8rem;font-weight:800;font-family:var(--font-display)">Plantilla:</span>
            <select id="auto-preset-select" style="background:none;border:none;font-family:var(--font-display);font-weight:700;font-size:0.8rem;cursor:pointer">
              <option value="custom">🛠️ Poses Personalizadas</option>
              <option value="caminar">🏃 ¡Caminar!</option>
              <option value="saltar">🦘 ¡Saltar!</option>
              <option value="saludar">👋 ¡Saludar!</option>
              <option value="baile">💃 ¡Baile Loco!</option>
              <option value="ninja">🥷 ¡Patada Ninja!</option>
            </select>
          </div>

          <button class="tag ${animState.showOnion ? 'active' : ''}" id="onion-btn" style="font-size:0.75rem;padding:4px 8px">
            <span class="material-symbols-outlined">layers</span> Fantasma
          </button>

          <button class="tag ${animState.hideJoints ? 'active' : ''}" id="clean-view-btn" style="font-size:0.75rem;padding:4px 8px">
            <span class="material-symbols-outlined">${animState.hideJoints ? 'visibility_off' : 'visibility'}</span> Vista Limpia
          </button>

          <button class="btn ${isMaximized ? 'btn-lime' : 'btn-primary'} btn-sm squishy" id="maximize-studio-btn" style="font-size:0.8rem">
            <span class="material-symbols-outlined">${isMaximized ? 'fullscreen_exit' : 'fullscreen'}</span> ${isMaximized ? 'Restaurar' : 'Agrandar Pantalla ⛶'}
          </button>

          <button class="btn ${animState.isPlaying ? 'btn-danger' : 'btn-secondary'} squishy" id="play-btn" style="padding:6px 14px">
            <span class="material-symbols-outlined icon-filled">${animState.isPlaying ? 'stop' : 'play_arrow'}</span>
            ${animState.isPlaying ? 'Detener' : 'Reproducir 🎬'}
          </button>
        </div>
      </div>

      <!-- Main Canvas & Rigging Workspace -->
      <div style="display:flex;flex:1;gap:10px;overflow:hidden">

        <!-- Character Selection Sidebar -->
        <div style="width:${isCollapsed ? '64px' : '200px'};transition:width 0.2s ease;background:var(--surface-container-low);border-radius:16px;border:3px solid var(--outline-variant);padding:${isCollapsed ? '8px 4px' : '10px'};display:flex;flex-direction:column;gap:8px;overflow-y:auto;flex-shrink:0">
          ${!isCollapsed ? `<div style="font-family:var(--font-display);font-weight:800;font-size:0.8rem;color:var(--primary)">🎒 Personajes:</div>` : ''}
          
          <div style="display:flex;flex-direction:column;gap:6px">
            ${myChars.map(c => `
              <div class="asset-thumb squishy ${c.id === animState.selectedCharId ? 'selected' : ''}"
                   data-anim-char="${c.id}"
                   title="${c.name}"
                   style="display:flex;align-items:center;gap:${isCollapsed ? '0' : '8px'};justify-content:${isCollapsed ? 'center' : 'flex-start'};padding:${isCollapsed ? '8px 4px' : '6px 8px'};background:#fff;border-radius:12px;border:2px solid ${c.id === animState.selectedCharId ? 'var(--secondary)' : 'var(--outline-variant)'};cursor:pointer">
                <span style="font-size:${isCollapsed ? '1.5rem' : '1.6rem'}">${c.face}</span>
                ${!isCollapsed ? `
                  <div style="overflow:hidden">
                    <div style="font-family:var(--font-display);font-weight:800;font-size:0.75rem;white-space:nowrap;text-overflow:ellipsis;overflow:hidden">${c.name}</div>
                    <div style="font-size:0.6rem;color:var(--outline)">${c.style}</div>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Canvas Container -->
        <div id="anim-canvas-wrapper" style="flex:1;background:#ffffff;border-radius:16px;border:3px solid var(--outline-variant);position:relative;overflow:hidden;box-shadow:inset 0 2px 8px rgba(0,0,0,0.05);display:flex;align-items:center;justify-content:center">
          <canvas id="anim-rig-canvas" style="width:100%;height:100%;display:block;cursor:grab"></canvas>
          
          <!-- Floating Canvas Controls -->
          <div style="position:absolute;top:10px;left:10px;z-index:10;display:flex;gap:6px;flex-wrap:wrap">
            <button class="tag squishy ${animState.hideJoints ? 'active' : ''}" id="canvas-clean-toggle" style="background:rgba(255,255,255,0.92);box-shadow:0 3px 10px rgba(0,0,0,0.15);font-size:0.75rem;padding:3px 8px">
              ${animState.hideJoints ? '👁️ Puntos Ocultos' : '🟢 Puntos Visibles'}
            </button>
            <button class="btn btn-surface btn-sm squishy" id="canvas-toggle-sidebar" style="padding:3px 8px;font-size:0.75rem">
              ${isCollapsed ? '🎒 Mostrar Personajes' : '◀ Ocultar Personajes'}
            </button>
          </div>

          <!-- Hint overlay if playing -->
          <div id="anim-play-badge" style="display:${animState.isPlaying ? 'block' : 'none'};position:absolute;top:10px;right:10px;background:rgba(255,23,68,0.9);color:#fff;padding:4px 12px;border-radius:999px;font-family:var(--font-display);font-weight:800;font-size:0.8rem;box-shadow:0 4px 12px rgba(0,0,0,0.2)">
            🔴 REPRODUCIENDO EN VIVO
          </div>
        </div>

      </div>

      </div>

      <!-- Keyframes Timeline Strip -->
      <div style="margin-top:12px;background:var(--surface-container-high);padding:12px;border-radius:16px;border:3px solid var(--outline-variant);display:flex;align-items:center;gap:12px">
        <div style="font-family:var(--font-display);font-weight:900;font-size:0.85rem;color:var(--primary);min-width:110px">
          🎬 Poses Clave (Keyframes):
        </div>

        <div id="keyframes-strip" style="display:flex;gap:8px;overflow-x:auto;flex:1;padding:4px">
          ${renderKeyframeThumbs()}
        </div>

        <button class="btn btn-lime squishy" id="add-keyframe-btn" style="padding:8px 14px;font-size:0.85rem">
          <span class="material-symbols-outlined">add</span> Nueva Pose
        </button>
      </div>

    </div>
  `;

  renderMascot(main.querySelector('.animar-layout'), "¡Mueve el personaje para crear poses clave y la app creará el movimiento automático sin que tengas que dibujar! 🎬✨");

  setupAnimCanvas();
  setupAnimEvents();
}

function initDefaultKeyframes(canvasWidth, canvasHeight) {
  if (!animState.currentChar) return;
  const presets = getPresetPoses(canvasWidth / 2, canvasHeight / 2 + 10, 0.95);
  const basePose = animState.currentChar.pose || presets.stand;

  // Initialize with 2 default poses if empty
  if (animState.keyframes.length === 0) {
    animState.keyframes = [
      JSON.parse(JSON.stringify(basePose)),
      JSON.parse(JSON.stringify(presets.wave)),
    ];
  }
}

function setupAnimCanvas() {
  const canvas = document.getElementById('anim-rig-canvas');
  const wrapper = document.getElementById('anim-canvas-wrapper');
  if (!canvas || !wrapper) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    const r = wrapper.getBoundingClientRect();
    canvas.width = r.width || 600;
    canvas.height = r.height || 450;
    initDefaultKeyframes(canvas.width, canvas.height);
    redraw();
  }

  function getStyleOptions() {
    if (!animState.currentChar) {
      return { skinColor: '#ffdbac', shirtColor: '#3b82f6', pantsColor: '#1e293b', limbThickness: 14 };
    }
    return {
      skinColor: animState.currentChar.skinColor || '#ffdbac',
      shirtColor: animState.currentChar.shirtColor || '#3b82f6',
      pantsColor: animState.currentChar.pantsColor || '#1e293b',
      hairColor: animState.currentChar.hairColor || '#ffd500',
      eyeColor: animState.currentChar.eyeColor || '#00baff',
      eyeStyle: animState.currentChar.eyeStyle || 'saiyan_cyan',
      mouthStyle: animState.currentChar.mouthStyle || 'grin_teeth',
      hairStyle: animState.currentChar.hairStyle || 'goku_saiyan',
      auraEffect: animState.currentChar.auraEffect || 'ki_golden',
      hasCape: animState.currentChar.hasCape || false,
      limbThickness: 14,
    };
  }

  function redraw(currentInterpolatedPose = null) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const styleOpt = getStyleOptions();

    // 1. Draw Onion Skin (Previous Pose) if not playing and onion skin active
    if (!animState.isPlaying && animState.showOnion && animState.keyframes.length > 1) {
      const prevIdx = (animState.currentKeyframeIndex - 1 + animState.keyframes.length) % animState.keyframes.length;
      renderSkeleton(ctx, animState.keyframes[prevIdx], styleOpt, {
        showJoints: false,
        ghost: true,
      });
    }

    // 2. Draw Main Skeleton Pose
    const poseToDraw = currentInterpolatedPose || animState.keyframes[animState.currentKeyframeIndex] || getDefaultPose(canvas.width / 2, canvas.height / 2, 0.95);

    renderSkeleton(ctx, poseToDraw, styleOpt, {
      showJoints: !animState.isPlaying && !animState.hideJoints,
      activeJoint: animState.activeJoint,
    });
  }

  resizeCanvas();
  new ResizeObserver(resizeCanvas).observe(wrapper);

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches ? e.touches[0] : e;
    return {
      x: (touch.clientX - rect.left) * (canvas.width / rect.width),
      y: (touch.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function handleStart(e) {
    if (animState.isPlaying) return;
    const pt = getCanvasPos(e);
    const curPose = animState.keyframes[animState.currentKeyframeIndex];
    const j = getClosestJoint(curPose, pt, 35);
    if (j) {
      sounds.playSwoosh();
      animState.activeJoint = j;
      animState.isDragging = true;
      redraw();
      canvas.style.cursor = 'grabbing';
      e.preventDefault();
    }
  }

  function handleMove(e) {
    if (!animState.isDragging || !animState.activeJoint || animState.isPlaying) return;
    e.preventDefault();
    const pt = getCanvasPos(e);
    const curPose = animState.keyframes[animState.currentKeyframeIndex];
    animState.keyframes[animState.currentKeyframeIndex] = moveJoint(curPose, animState.activeJoint, pt.x, pt.y);
    redraw();
  }

  function handleEnd() {
    if (animState.isDragging) {
      animState.isDragging = false;
      animState.activeJoint = null;
      redraw();
      canvas.style.cursor = 'grab';
      updateKeyframeThumbs();
    }
  }

  canvas.addEventListener('mousedown', handleStart);
  canvas.addEventListener('mousemove', handleMove);
  canvas.addEventListener('mouseup', handleEnd);
  canvas.addEventListener('mouseleave', handleEnd);

  canvas.addEventListener('touchstart', handleStart, { passive: false });
  canvas.addEventListener('touchmove', handleMove, { passive: false });
  canvas.addEventListener('touchend', handleEnd);

  // Playback Loop
  let startTime = null;

  function animLoop(timestamp) {
    if (!animState.isPlaying) return;
    if (!startTime) startTime = timestamp;
    const elapsed = (timestamp - startTime) / 1000;
    const duration = 2.0; // 2 seconds for a full loop sequence
    const progress = (elapsed / duration) * animState.speed;

    const interpolatedPose = getInterpolatedPoseAtTime(animState.keyframes, progress);
    redraw(interpolatedPose);

    animState.playAnimFrame = requestAnimationFrame(animLoop);
  }

  window.__startAnimPlayback = () => {
    animState.isPlaying = true;
    document.getElementById('anim-play-badge').style.display = 'block';
    if (voiceRecorder.audioUrl) voiceRecorder.play();
    startTime = null;
    animState.playAnimFrame = requestAnimationFrame(animLoop);
  };

  window.__stopAnimPlayback = () => {
    animState.isPlaying = false;
    if (animState.playAnimFrame) cancelAnimationFrame(animState.playAnimFrame);
    document.getElementById('anim-play-badge').style.display = 'none';
    redraw();
  };

  window.__redrawAnimCanvas = redraw;
}

function renderKeyframeThumbs() {
  return animState.keyframes.map((kf, i) => `
    <div class="keyframe-thumb squishy ${i === animState.currentKeyframeIndex ? 'active' : ''}"
         data-kf-idx="${i}"
         style="padding:6px 12px;background:#fff;border-radius:10px;border:2px solid ${i === animState.currentKeyframeIndex ? 'var(--secondary)' : 'var(--outline-variant)'};font-family:var(--font-display);font-weight:800;font-size:0.8rem;cursor:pointer;flex-shrink:0;display:flex;align-items:center;gap:6px">
      <span>Pose ${i + 1}</span>
      ${animState.keyframes.length > 1 ? `
        <span class="del-kf-btn" data-del-kf="${i}" style="color:var(--error);font-size:1rem;cursor:pointer">×</span>
      ` : ''}
    </div>
  `).join('');
}

function updateKeyframeThumbs() {
  const strip = document.getElementById('keyframes-strip');
  if (strip) {
    strip.innerHTML = renderKeyframeThumbs();
    setupKeyframeClickEvents();
  }
}

function setupKeyframeClickEvents() {
  document.querySelectorAll('[data-kf-idx]').forEach(thumb => {
    thumb.addEventListener('click', (e) => {
      if (e.target.classList.contains('del-kf-btn')) return;
      sounds.playPop();
      animState.currentKeyframeIndex = parseInt(thumb.dataset.kfIdx);
      if (window.__redrawAnimCanvas) window.__redrawAnimCanvas();
      updateKeyframeThumbs();
    });
  });

  document.querySelectorAll('[data-del-kf]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      sounds.playPop();
      const idx = parseInt(btn.dataset.delKf);
      if (animState.keyframes.length <= 1) return;
      animState.keyframes.splice(idx, 1);
      animState.currentKeyframeIndex = Math.min(animState.currentKeyframeIndex, animState.keyframes.length - 1);
      if (window.__redrawAnimCanvas) window.__redrawAnimCanvas();
      updateKeyframeThumbs();
    });
  });
}

function setupAnimEvents() {
  const main = document.getElementById('app-main');

  setupKeyframeClickEvents();

  // Character selection
  main.querySelectorAll('[data-anim-char]').forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playPop();
      const id = btn.dataset.animChar;
      const myChars = backpack.getCharacters();
      const found = myChars.find(c => c.id === id);
      if (found) {
        animState.selectedCharId = id;
        animState.currentChar = found;
        if (found.pose) {
          animState.keyframes[animState.currentKeyframeIndex] = JSON.parse(JSON.stringify(found.pose));
        }
        renderAnimar();
      }
    });
  });

  // Auto Preset selector
  document.getElementById('auto-preset-select')?.addEventListener('change', (e) => {
    sounds.playPop();
    const val = e.target.value;
    animState.selectedPreset = val;
    const canvas = document.getElementById('anim-rig-canvas');
    const cw = canvas?.width || 600;
    const ch = canvas?.height || 450;

    if (val !== 'custom') {
      const presetsSeq = getMotionSequencePresets(cw / 2, ch / 2 + 10, 0.95);
      if (presetsSeq[val]) {
        animState.keyframes = JSON.parse(JSON.stringify(presetsSeq[val]));
        animState.currentKeyframeIndex = 0;
        updateKeyframeThumbs();
        if (window.__redrawAnimCanvas) window.__redrawAnimCanvas();
        showToast(`Cargada secuencia: ${e.target.options[e.target.selectedIndex].text} ✨`);
      }
    }
  });

  // Onion skin toggle
  document.getElementById('onion-btn')?.addEventListener('click', (e) => {
    sounds.playPop();
    animState.showOnion = !animState.showOnion;
    e.currentTarget.classList.toggle('active', animState.showOnion);
    if (window.__redrawAnimCanvas) window.__redrawAnimCanvas();
  });

  // Play / Stop button
  document.getElementById('play-btn')?.addEventListener('click', (e) => {
    sounds.playPop();
    if (animState.isPlaying) {
      if (window.__stopAnimPlayback) window.__stopAnimPlayback();
      e.currentTarget.innerHTML = `<span class="material-symbols-outlined icon-filled">play_arrow</span> Reproducir 🎬`;
      e.currentTarget.classList.remove('btn-danger');
      e.currentTarget.classList.add('btn-secondary');
    } else {
      triggerSparkleOnElement(e.currentTarget);
      if (window.__startAnimPlayback) window.__startAnimPlayback();
      e.currentTarget.innerHTML = `<span class="material-symbols-outlined icon-filled">stop</span> Detener`;
      e.currentTarget.classList.remove('btn-secondary');
      e.currentTarget.classList.add('btn-danger');
    }
  });

  // Add Keyframe button
  document.getElementById('add-keyframe-btn')?.addEventListener('click', (e) => {
    sounds.playSparkle();
    triggerSparkleOnElement(e.currentTarget);
    const curPose = animState.keyframes[animState.currentKeyframeIndex] || getDefaultPose(300, 220, 0.95);
    animState.keyframes.push(JSON.parse(JSON.stringify(curPose)));
    animState.currentKeyframeIndex = animState.keyframes.length - 1;
    updateKeyframeThumbs();
    if (window.__redrawAnimCanvas) window.__redrawAnimCanvas();
    showToast(`Pose ${animState.keyframes.length} creada ✨`);
  });

  // Sidebar toggle
  const toggleSidebar = () => {
    sounds.playPop();
    animState.sidebarCollapsed = !animState.sidebarCollapsed;
    renderAnimar();
  };
  document.getElementById('toggle-sidebar-btn')?.addEventListener('click', toggleSidebar);
  document.getElementById('canvas-toggle-sidebar')?.addEventListener('click', toggleSidebar);

  // Maximize Studio View toggle (Keeps all editing tools while expanding screen to 100%)
  document.getElementById('maximize-studio-btn')?.addEventListener('click', () => {
    sounds.playSparkle();
    animState.studioMaximized = !animState.studioMaximized;
    renderAnimar();
    showToast(animState.studioMaximized ? '⛶ Pantalla de Estudio Agrandada' : 'Pantalla Normal');
  });

  // Clean View toggles
  const toggleCleanView = () => {
    sounds.playPop();
    animState.hideJoints = !animState.hideJoints;
    if (window.__redrawAnimCanvas) window.__redrawAnimCanvas();
    const cleanBtn = document.getElementById('clean-view-btn');
    if (cleanBtn) {
      cleanBtn.classList.toggle('active', animState.hideJoints);
      cleanBtn.innerHTML = `<span class="material-symbols-outlined">${animState.hideJoints ? 'visibility_off' : 'visibility'}</span> Vista Limpia`;
    }
    const canvasToggle = document.getElementById('canvas-clean-toggle');
    if (canvasToggle) {
      canvasToggle.classList.toggle('active', animState.hideJoints);
      canvasToggle.innerHTML = animState.hideJoints ? '👁️ Puntos Ocultos' : '🟢 Puntos Visibles';
    }
    showToast(animState.hideJoints ? '👁️ Vista Limpia activada (puntos ocultos)' : '🟢 Puntos de articulación visibles');
  };

  document.getElementById('clean-view-btn')?.addEventListener('click', toggleCleanView);
  document.getElementById('canvas-clean-toggle')?.addEventListener('click', toggleCleanView);

  // Fullscreen Cinema Player
  document.getElementById('fullscreen-btn')?.addEventListener('click', () => {
    sounds.playFanfare();
    openFullscreenCleanPlayer();
  });
  document.getElementById('canvas-expand-btn')?.addEventListener('click', () => {
    sounds.playFanfare();
    openFullscreenCleanPlayer();
  });
}

function openFullscreenCleanPlayer() {
  const overlay = document.createElement('div');
  overlay.className = 'fullscreen-clean-overlay animate-bounce-in';
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 500;
    background: rgba(13, 17, 23, 0.95);
    backdrop-filter: blur(12px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px;
  `;

  const charName = animState.currentChar?.name || 'Personaje Anime';

  overlay.innerHTML = `
    <div style="position:absolute;top:20px;left:24px;color:#fff;font-family:var(--font-display);font-weight:900;font-size:1.4rem;display:flex;align-items:center;gap:10px">
      <span style="font-size:2rem">${animState.currentChar?.face || '✨'}</span>
      <span>Vista Limpia: <span style="color:var(--primary-container)">${charName}</span></span>
    </div>

    <div style="position:absolute;top:20px;right:24px;display:flex;gap:10px;z-index:510">
      <button class="btn btn-secondary squishy" id="fs-play-btn" style="padding:10px 20px;font-size:1rem">
        <span class="material-symbols-outlined icon-filled">play_arrow</span> Reproducir 🎬
      </button>
      <button class="btn btn-danger squishy" id="fs-close-btn" style="padding:10px 20px;font-size:1rem">
        ✖ Cerrar
      </button>
    </div>

    <!-- Canvas Preview Box -->
    <div style="width:100%;max-width:1100px;height:calc(100vh - 120px);background:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,0.6);border:4px solid var(--outline-variant);position:relative;display:flex;align-items:center;justify-content:center">
      <canvas id="fs-clean-canvas" style="width:100%;height:100%;display:block"></canvas>
    </div>
  `;

  document.body.appendChild(overlay);

  const cvs = overlay.querySelector('#fs-clean-canvas');
  cvs.width = cvs.parentElement.clientWidth || 900;
  cvs.height = cvs.parentElement.clientHeight || 600;
  const ctx = cvs.getContext('2d');

  let isFsPlaying = true;
  let startTime = null;
  let animFrame = null;

  function getStyleOptions() {
    if (!animState.currentChar) return { skinColor: '#ffdbac', shirtColor: '#3b82f6', pantsColor: '#1e293b', limbThickness: 16 };
    return {
      skinColor: animState.currentChar.skinColor || '#ffdbac',
      shirtColor: animState.currentChar.shirtColor || '#3b82f6',
      pantsColor: animState.currentChar.pantsColor || '#1e293b',
      hairColor: animState.currentChar.hairColor || '#ffd500',
      eyeColor: animState.currentChar.eyeColor || '#00baff',
      eyeStyle: animState.currentChar.eyeStyle || 'saiyan_cyan',
      mouthStyle: animState.currentChar.mouthStyle || 'grin_teeth',
      hairStyle: animState.currentChar.hairStyle || 'goku_saiyan',
      auraEffect: animState.currentChar.auraEffect || 'ki_golden',
      hasCape: animState.currentChar.hasCape || false,
      limbThickness: 16,
    };
  }

  function drawFs(pose) {
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    renderSkeleton(ctx, pose, getStyleOptions(), { showJoints: false });
  }

  function fsLoop(timestamp) {
    if (!isFsPlaying) return;
    if (!startTime) startTime = timestamp;
    const elapsed = (timestamp - startTime) / 1000;
    const duration = 2.0;
    const progress = (elapsed / duration) * animState.speed;
    const pose = getInterpolatedPoseAtTime(animState.keyframes, progress);
    drawFs(pose);
    animFrame = requestAnimationFrame(fsLoop);
  }

  if (voiceRecorder.audioUrl) voiceRecorder.play();
  animFrame = requestAnimationFrame(fsLoop);

  const fsPlayBtn = overlay.querySelector('#fs-play-btn');
  fsPlayBtn?.addEventListener('click', () => {
    sounds.playPop();
    isFsPlaying = !isFsPlaying;
    if (isFsPlaying) {
      fsPlayBtn.innerHTML = '<span class="material-symbols-outlined icon-filled">stop</span> Detener';
      fsPlayBtn.className = 'btn btn-danger squishy';
      startTime = null;
      if (voiceRecorder.audioUrl) voiceRecorder.play();
      animFrame = requestAnimationFrame(fsLoop);
    } else {
      fsPlayBtn.innerHTML = '<span class="material-symbols-outlined icon-filled">play_arrow</span> Reproducir 🎬';
      fsPlayBtn.className = 'btn btn-secondary squishy';
      if (animFrame) cancelAnimationFrame(animFrame);
    }
  });

  const close = () => {
    isFsPlaying = false;
    if (animFrame) cancelAnimationFrame(animFrame);
    overlay.remove();
  };

  overlay.querySelector('#fs-close-btn')?.addEventListener('click', close);
}
