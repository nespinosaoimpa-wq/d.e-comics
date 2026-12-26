/* ============================================
   CHISPA CREATIVA — Unified Character Renderer
   Draws either a modular rigged character (with cape & weapon)
   or a custom hand-drawn character image onto any 2D canvas.
   ============================================ */

import { renderSkeleton, getPresetPoses } from './skeletal-rig.js';

const drawingImageCache = new Map();

export function getCachedDrawingImage(dataUrl, onLoadCallback) {
  if (!dataUrl) return null;
  let img = drawingImageCache.get(dataUrl);
  if (!img) {
    img = new Image();
    img.onload = () => {
      if (onLoadCallback) onLoadCallback();
    };
    img.src = dataUrl;
    drawingImageCache.set(dataUrl, img);
  }
  return img;
}

export function loadImageAsync(dataUrl) {
  return new Promise((resolve) => {
    if (!dataUrl) { resolve(null); return; }
    const cached = drawingImageCache.get(dataUrl);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      resolve(cached);
      return;
    }
    const img = new Image();
    img.onload = () => {
      drawingImageCache.set(dataUrl, img);
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

export function scalePose(pose, targetW, targetH, refW, refH) {
  if (!pose || !refW || !refH || (refW === targetW && refH === targetH)) return pose;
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

export function renderCharacterOnPanel(ctx, char, options = {}) {
  if (!char) return;
  const {
    slot = 'left', // 'left' | 'right' | 'center'
    panelW = 400,
    panelH = 300,
    pose = null,
    refW = null,
    refH = null,
    flip = false,
    showJoints = false,
    activeJoint = null,
    onImageLoad = null,
    loadedImage = null,
  } = options;

  const centerX = slot === 'center' ? panelW * 0.5 : slot === 'left' ? panelW * 0.28 : panelW * 0.72;

  if (char.type === 'drawing' && char.drawingDataUrl) {
    const img = loadedImage || getCachedDrawingImage(char.drawingDataUrl, onImageLoad);
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const maxH = panelH * 0.78;
    const maxW = panelW * (slot === 'center' ? 0.65 : 0.44);
    const ratio = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
    const drawW = img.naturalWidth * ratio;
    const drawH = img.naturalHeight * ratio;
    const drawY = panelH - drawH - 12;

    ctx.save();
    ctx.translate(centerX, drawY + drawH / 2);
    if (flip) ctx.scale(-1, 1);
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
    return;
  }

  // Modular rigged character
  const defaultPreset = slot === 'right' ? 'ninja' : 'kamehameha';
  const basePose = pose
    ? scalePose(pose, panelW, panelH, refW, refH)
    : getPresetPoses(centerX, panelH - 60, Math.min(0.85, panelH / 340))[defaultPreset];

  renderSkeleton(ctx, basePose, {
    skinColor: char.skinColor || '#ffdbac',
    shirtColor: char.shirtColor || '#3b82f6',
    pantsColor: char.pantsColor || '#1e3a8a',
    hairColor: char.hairColor || '#ffd500',
    eyeColor: char.eyeColor || '#00e5ff',
    eyeStyle: char.eyeStyle || 'anime',
    mouthStyle: char.mouthStyle || 'smile',
    hairStyle: char.hairStyle || 'anime_spiky',
    auraEffect: char.auraEffect || 'none',
    hasCape: Boolean(char.hasCape),
    capeColor: char.capeColor || '#ef4444',
    weapon: char.weapon || 'none',
    limbThickness: 10,
  }, { showJoints, activeJoint });
}
