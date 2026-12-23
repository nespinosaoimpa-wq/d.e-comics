/* ============================================
   CHISPA CREATIVA — Comic Page PNG Exporter
   Composites the full manga/comic page onto an offscreen
   Canvas 2D and triggers a PNG download.
   ============================================ */

import { renderMangaBackground } from './manga-backgrounds.js';
import { renderMangaEffect } from './manga-fx.js';
import { renderSkeleton, getPresetPoses } from './skeletal-rig.js';

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.length > 0 ? lines : [''];
}

function getExportGrid(count, structure, innerW) {
  const gap = 14;
  const rects = [];

  const pushRow = (indices, y, h, weights) => {
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const availW = innerW - gap * (indices.length - 1);
    let x = 0;
    indices.forEach((idx, k) => {
      if (idx >= count) return;
      const w = (availW * weights[k]) / totalWeight;
      rects[idx] = { x, y, w, h };
      x += w + gap;
    });
    return y + h + gap;
  };

  let y = 0;
  if (structure === 'splash' && count === 1) {
    y = pushRow([0], y, 760, [1]);
  } else if (structure === 'manga-classic' && count >= 6) {
    y = pushRow([0, 1], y, 360, [0.6, 0.4]);
    y = pushRow([2, 3, 4], y, 290, [1, 1, 1]);
    y = pushRow([5], y, 240, [1]);
    for (let i = 6; i < count; i += 2) {
      const row = i + 1 < count ? [i, i + 1] : [i];
      y = pushRow(row, y, 300, row.map(() => 1));
    }
  } else if (structure === 'action-cascade' && count >= 3) {
    y = pushRow([0, 1], y, 380, [0.56, 0.44]);
    y = pushRow([2], y, 270, [1]);
    for (let i = 3; i < count; i += 2) {
      const row = i + 1 < count ? [i, i + 1] : [i];
      y = pushRow(row, y, 300, row.map(() => 1));
    }
  } else if (structure === 'impact-focus' && count >= 3) {
    y = pushRow([0], y, 420, [1]);
    y = pushRow([1, 2], y, 280, [1, 1]);
    for (let i = 3; i < count; i += 2) {
      const row = i + 1 < count ? [i, i + 1] : [i];
      y = pushRow(row, y, 300, row.map(() => 1));
    }
  } else if (structure === 'closeup-strip' && count >= 4) {
    y = pushRow([0], y, 240, [1]);
    y = pushRow([1, 2, 3], y, 320, [1, 1, 1]);
    for (let i = 4; i < count; i += 2) {
      const row = i + 1 < count ? [i, i + 1] : [i];
      y = pushRow(row, y, 300, row.map(() => 1));
    }
  } else if (structure === 'battle-spread' && count >= 5) {
    y = pushRow([0, 1], y, 390, [0.65, 0.35]);
    y = pushRow([2, 3, 4], y, 290, [1, 1, 1]);
    for (let i = 5; i < count; i += 2) {
      const row = i + 1 < count ? [i, i + 1] : [i];
      y = pushRow(row, y, 300, row.map(() => 1));
    }
  } else if (structure === 'storyboard') {
    for (let i = 0; i < count; i += 4) {
      const row = [];
      for (let j = i; j < Math.min(i + 4, count); j++) row.push(j);
      y = pushRow(row, y, 260, row.map(() => 1));
    }
  } else {
    for (let i = 0; i < count; i += 2) {
      const row = i + 1 < count ? [i, i + 1] : [i];
      y = pushRow(row, y, 340, row.map(() => 1));
    }
  }

  return { rects, totalHeight: Math.max(300, y - gap) };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawSpeechBubble(ctx, bubble, panelW, panelH) {
  const bx = (bubble.x / 100) * panelW;
  const by = (bubble.y / 100) * panelH;
  const maxW = Math.min(240, panelW * 0.56);
  const type = bubble.type || 'speech';

  ctx.save();
  const fontSize = type === 'shout' ? 20 : type === 'whisper' ? 14 : type === 'narration' ? 15 : 17;
  const fontFamily = type === 'narration' ? '"Quicksand", sans-serif' : '"Bangers", "Plus Jakarta Sans", sans-serif';
  ctx.font = `900 ${fontSize}px ${fontFamily}`;

  const padX = type === 'shout' ? 20 : 14;
  const padY = type === 'shout' ? 14 : 10;
  const text = type === 'shout' ? String(bubble.text || '').toUpperCase() : String(bubble.text || '');
  const lines = wrapText(ctx, text, maxW - padX * 2);
  const lineH = fontSize * 1.25;
  const contentW = Math.max(60, ...lines.map(l => ctx.measureText(l).width));
  const bw = Math.min(maxW, contentW + padX * 2);
  const bh = lines.length * lineH + padY * 2;

  const drawX = Math.max(6, Math.min(panelW - bw - 6, bx));
  const drawY = Math.max(6, Math.min(panelH - bh - 12, by));

  if (type === 'narration') {
    ctx.fillStyle = '#0a0a0a';
    drawRoundedRect(ctx, drawX, drawY, bw, bh, 6);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
  } else if (type === 'whisper') {
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = '#555555';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    drawRoundedRect(ctx, drawX, drawY, bw, bh, 18);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#444444';
  } else if (type === 'shout') {
    // Spiky shout burst
    const cx = drawX + bw / 2;
    const cy = drawY + bh / 2;
    const rx = bw * 0.6;
    const ry = bh * 0.62;
    ctx.beginPath();
    const spikes = 16;
    for (let i = 0; i < spikes * 2; i++) {
      const angle = (Math.PI * i) / spikes;
      const radScale = i % 2 === 0 ? 1.12 : 0.85;
      const px = cx + Math.cos(angle) * rx * radScale;
      const py = cy + Math.sin(angle) * ry * radScale;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.fillStyle = '#0a0a0a';
  } else {
    // Speech or thought
    ctx.fillStyle = '#0a0a0a';
    drawRoundedRect(ctx, drawX + 3, drawY + 4, bw, bh, type === 'thought' ? 24 : 18);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, drawX, drawY, bw, bh, type === 'thought' ? 24 : 18);
    ctx.fill();
    ctx.stroke();

    if (type === 'speech') {
      ctx.beginPath();
      ctx.moveTo(drawX + bw * 0.22, drawY + bh - 1);
      ctx.lineTo(drawX + bw * 0.16, drawY + bh + 13);
      ctx.lineTo(drawX + bw * 0.34, drawY + bh - 1);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#0a0a0a';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    } else if (type === 'thought') {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0a0a0a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(drawX + bw * 0.24, drawY + bh + 8, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(drawX + bw * 0.18, drawY + bh + 16, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#0a0a0a';
  }

  ctx.textBaseline = 'top';
  lines.forEach((l, li) => {
    ctx.fillText(l, drawX + padX, drawY + padY + li * lineH);
  });
  ctx.restore();
}

function drawSFX(ctx, sf, panelW, panelH) {
  const sx = (sf.x / 100) * panelW;
  const sy = (sf.y / 100) * panelH;
  const size = sf.style === 'energy' ? 46 : sf.style === 'subtle' ? 28 : 42;

  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(-0.18);
  ctx.font = `900 ${size}px "Bangers", "Plus Jakarta Sans", sans-serif`;
  ctx.textBaseline = 'top';
  ctx.lineJoin = 'round';
  ctx.lineWidth = sf.style === 'subtle' ? 4 : 7;
  ctx.strokeStyle = '#0a0a0a';
  ctx.fillStyle = sf.color || '#ffd500';
  if (sf.style === 'energy') {
    ctx.shadowColor = 'rgba(0,229,255,0.8)';
    ctx.shadowBlur = 14;
  }
  ctx.strokeText(sf.text, 0, 0);
  ctx.fillText(sf.text, 0, 0);
  ctx.restore();
}

function getPageBgColor(pageTexture, fallbackBg) {
  if (pageTexture === 'aged') return '#faf6ee';
  if (pageTexture === 'kraft') return '#e8dcc8';
  return fallbackBg || '#ffffff';
}

export async function exportComicToPNG(editorState) {
  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch { /* ignore */ }
  }

  const theme = editorState.currentTheme;
  const pageW = 1200;
  const pad = 28;
  const headerH = 82;
  const footerH = 38;
  const innerW = pageW - pad * 2;
  const { rects, totalHeight } = getExportGrid(
    editorState.vignettes.length,
    editorState.currentLayout.structure,
    innerW
  );
  const pageH = pad + headerH + totalHeight + footerH + pad;

  const canvas = document.createElement('canvas');
  canvas.width = pageW;
  canvas.height = pageH;
  const ctx = canvas.getContext('2d');

  // Page background
  ctx.fillStyle = getPageBgColor(editorState.pageTexture, theme.pageBg);
  ctx.fillRect(0, 0, pageW, pageH);

  // Subtle texture lines for textured/aged paper
  if (editorState.pageTexture === 'textured' || editorState.pageTexture === 'aged') {
    ctx.fillStyle = 'rgba(0,0,0,0.03)';
    for (let y = 0; y < pageH; y += 8) {
      for (let x = (y % 16 === 0 ? 0 : 4); x < pageW; x += 8) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }
  }

  // Outer comic border
  ctx.strokeStyle = theme.inkColor;
  ctx.lineWidth = Math.max(4, theme.borderWidth);
  ctx.strokeRect(pad - 6, pad - 6, innerW + 12, pageH - pad * 2 + 12);

  // Cover Header Banner
  ctx.fillStyle = theme.headerBg;
  ctx.fillRect(pad, pad, innerW, headerH);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 38px "Bangers", "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${theme.headerText}  •  ${editorState.comicTitle || 'MI HISTORIETA'}`, pad + 24, pad + headerH / 2);

  // Issue badge
  const issueText = editorState.comicIssue || 'Nº 1';
  ctx.font = '900 24px "Bangers", "Plus Jakarta Sans", sans-serif';
  const issueW = Math.max(76, ctx.measureText(issueText).width + 26);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(pad + innerW - issueW - 20, pad + headerH / 2 - 20, issueW, 40);
  ctx.fillStyle = '#0a0a0a';
  ctx.textAlign = 'center';
  ctx.fillText(issueText, pad + innerW - issueW / 2 - 20, pad + headerH / 2);
  ctx.textAlign = 'left';

  // Render each vignette panel
  const contentTop = pad + headerH + 14;
  editorState.vignettes.forEach((vig, i) => {
    const r = rects[i];
    if (!r) return;
    const px = pad + r.x;
    const py = contentTop + r.y;

    const pCanvas = document.createElement('canvas');
    pCanvas.width = Math.max(200, Math.round(r.w));
    pCanvas.height = Math.max(150, Math.round(r.h));
    const pCtx = pCanvas.getContext('2d');

    // Background
    try {
      renderMangaBackground(pCtx, pCanvas.width, pCanvas.height, vig.background);
    } catch {
      pCtx.fillStyle = '#1a1a2e';
      pCtx.fillRect(0, 0, pCanvas.width, pCanvas.height);
    }

    // Characters (scaled to panel)
    const isSingle = !vig.charRight;
    if (vig.charLeft) {
      const posX = isSingle ? pCanvas.width * 0.5 : pCanvas.width * 0.28;
      const pose = vig.poseLeft
        ? scalePoseForExport(vig.poseLeft, pCanvas.width, pCanvas.height, vig.refW, vig.refH)
        : getPresetPoses(posX, pCanvas.height - 60, 0.85).kamehameha;
      renderSkeleton(pCtx, pose, {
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
      }, { showJoints: false });
    }
    if (vig.charRight) {
      const pose = vig.poseRight
        ? scalePoseForExport(vig.poseRight, pCanvas.width, pCanvas.height, vig.refW, vig.refH)
        : getPresetPoses(pCanvas.width * 0.72, pCanvas.height - 60, 0.85).ninja;
      renderSkeleton(pCtx, pose, {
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
      }, { showJoints: false });
    }

    // FX overlays
    (vig.activeEffects || []).forEach(fxId => {
      try {
        renderMangaEffect(pCtx, pCanvas.width, pCanvas.height, fxId, {
          cx: pCanvas.width / 2,
          cy: pCanvas.height / 2,
          intensity: 0.7,
          color: theme.inkColor,
        });
      } catch { /* skip unknown fx */ }
    });

    // Item Stickers
    (vig.items || []).forEach(it => {
      pCtx.save();
      pCtx.font = '44px sans-serif';
      pCtx.textBaseline = 'top';
      pCtx.shadowColor = 'rgba(0,0,0,0.45)';
      pCtx.shadowBlur = 8;
      pCtx.fillText(it.emoji, (it.x / 100) * pCanvas.width, (it.y / 100) * pCanvas.height);
      pCtx.restore();
    });

    // Speech Bubbles
    (vig.bubbles || []).forEach(b => drawSpeechBubble(pCtx, b, pCanvas.width, pCanvas.height));

    // SFX
    (vig.sfx || []).forEach(sf => drawSFX(pCtx, sf, pCanvas.width, pCanvas.height));

    // Panel Number Badge
    pCtx.fillStyle = theme.inkColor;
    pCtx.fillRect(8, 8, 28, 28);
    pCtx.fillStyle = '#ffffff';
    pCtx.font = '900 18px "Bangers", "Plus Jakarta Sans", sans-serif';
    pCtx.textAlign = 'center';
    pCtx.textBaseline = 'middle';
    pCtx.fillText(String(i + 1), 22, 22);
    pCtx.textAlign = 'left';

    // Shadow & Panel Frame on main page
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    if (editorState.panelBorder === 'manga-heavy' || editorState.panelBorder === 'manga-diagonal') {
      ctx.fillRect(px + 5, py + 6, r.w, r.h);
    }
    ctx.drawImage(pCanvas, px, py, r.w, r.h);
    if (editorState.panelBorder !== 'manga-bleed') {
      ctx.strokeStyle = theme.inkColor;
      ctx.lineWidth = editorState.panelBorder === 'manga-double' ? 3 : 5;
      ctx.strokeRect(px, py, r.w, r.h);
      if (editorState.panelBorder === 'manga-double') {
        ctx.lineWidth = 2;
        ctx.strokeRect(px - 4, py - 4, r.w + 8, r.h + 8);
      }
    }
    ctx.restore();
  });

  // Footer Credit
  ctx.fillStyle = theme.inkColor;
  ctx.globalAlpha = 0.65;
  ctx.font = '700 15px "Quicksand", sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('Creado con Chispa Creativa • Manga Studio Pro', pad + innerW, pageH - pad - 12);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';

  // Download PNG
  const slug = (editorState.comicTitle || 'historieta')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'historieta';

  const link = document.createElement('a');
  link.download = `${slug}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function scalePoseForExport(pose, targetW, targetH, refW, refH) {
  if (!refW || !refH || refW <= 0 || refH <= 0) return pose;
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
