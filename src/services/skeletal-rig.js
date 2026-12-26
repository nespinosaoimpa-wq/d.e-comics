/* ============================================
   CHISPA CREATIVA — 2D Kinematic Skeletal Rigging Engine
   High-Res Anime & Superhero Renderer (Dragon Ball, Saitama, Yu-Gi-Oh!, Cyberpunk)
   ============================================ */

export function getDefaultPose(cx = 200, cy = 200, scale = 1) {
  const s = scale;
  return {
    pelvis:    { x: cx,       y: cy + 30 * s },
    chest:     { x: cx,       y: cy - 40 * s },
    neck:      { x: cx,       y: cy - 65 * s },
    head:      { x: cx,       y: cy - 110 * s },

    lShoulder: { x: cx - 35 * s, y: cy - 45 * s },
    lElbow:    { x: cx - 60 * s, y: cy - 10 * s },
    lHand:     { x: cx - 75 * s, y: cy + 25 * s },

    rShoulder: { x: cx + 35 * s, y: cy - 45 * s },
    rElbow:    { x: cx + 60 * s, y: cy - 10 * s },
    rHand:     { x: cx + 75 * s, y: cy + 25 * s },

    lHip:      { x: cx - 20 * s, y: cy + 35 * s },
    lKnee:     { x: cx - 25 * s, y: cy + 85 * s },
    lFoot:     { x: cx - 30 * s, y: cy + 135 * s },

    rHip:      { x: cx + 20 * s, y: cy + 35 * s },
    rKnee:     { x: cx + 25 * s, y: cy + 85 * s },
    rFoot:     { x: cx + 30 * s, y: cy + 135 * s },
  };
}

export function getPresetPoses(cx = 200, cy = 200, scale = 1) {
  const s = scale;
  return {
    stand: getDefaultPose(cx, cy, scale),
    wave: {
      pelvis:    { x: cx,       y: cy + 30 * s },
      chest:     { x: cx,       y: cy - 40 * s },
      neck:      { x: cx,       y: cy - 65 * s },
      head:      { x: cx,       y: cy - 110 * s },

      lShoulder: { x: cx - 35 * s, y: cy - 45 * s },
      lElbow:    { x: cx - 60 * s, y: cy - 10 * s },
      lHand:     { x: cx - 70 * s, y: cy + 25 * s },

      rShoulder: { x: cx + 35 * s, y: cy - 45 * s },
      rElbow:    { x: cx + 65 * s, y: cy - 80 * s },
      rHand:     { x: cx + 85 * s, y: cy - 120 * s },

      lHip:      { x: cx - 20 * s, y: cy + 35 * s },
      lKnee:     { x: cx - 25 * s, y: cy + 85 * s },
      lFoot:     { x: cx - 30 * s, y: cy + 135 * s },

      rHip:      { x: cx + 20 * s, y: cy + 35 * s },
      rKnee:     { x: cx + 25 * s, y: cy + 85 * s },
      rFoot:     { x: cx + 30 * s, y: cy + 135 * s },
    },
    run: {
      pelvis:    { x: cx,       y: cy + 20 * s },
      chest:     { x: cx + 10 * s, y: cy - 45 * s },
      neck:      { x: cx + 15 * s, y: cy - 70 * s },
      head:      { x: cx + 20 * s, y: cy - 115 * s },

      lShoulder: { x: cx - 25 * s, y: cy - 45 * s },
      lElbow:    { x: cx + 25 * s, y: cy - 40 * s },
      lHand:     { x: cx + 65 * s, y: cy - 35 * s },

      rShoulder: { x: cx + 45 * s, y: cy - 45 * s },
      rElbow:    { x: cx - 15 * s, y: cy - 25 * s },
      rHand:     { x: cx - 55 * s, y: cy - 10 * s },

      lHip:      { x: cx - 20 * s, y: cy + 25 * s },
      lKnee:     { x: cx + 35 * s, y: cy + 55 * s },
      lFoot:     { x: cx + 75 * s, y: cy + 85 * s },

      rHip:      { x: cx + 20 * s, y: cy + 25 * s },
      rKnee:     { x: cx - 45 * s, y: cy + 65 * s },
      rFoot:     { x: cx - 85 * s, y: cy + 115 * s },
    },
    jump: {
      pelvis:    { x: cx,       y: cy - 20 * s },
      chest:     { x: cx,       y: cy - 90 * s },
      neck:      { x: cx,       y: cy - 115 * s },
      head:      { x: cx,       y: cy - 160 * s },

      lShoulder: { x: cx - 35 * s, y: cy - 95 * s },
      lElbow:    { x: cx - 75 * s, y: cy - 135 * s },
      lHand:     { x: cx - 105 * s,y: cy - 175 * s },

      rShoulder: { x: cx + 35 * s, y: cy - 95 * s },
      rElbow:    { x: cx + 75 * s, y: cy - 135 * s },
      rHand:     { x: cx + 105 * s,y: cy - 175 * s },

      lHip:      { x: cx - 25 * s, y: cy - 15 * s },
      lKnee:     { x: cx - 55 * s, y: cy + 25 * s },
      lFoot:     { x: cx - 35 * s, y: cy + 75 * s },

      rHip:      { x: cx + 25 * s, y: cy - 15 * s },
      rKnee:     { x: cx + 55 * s, y: cy + 25 * s },
      rFoot:     { x: cx + 35 * s, y: cy + 75 * s },
    },
    ninja: {
      pelvis:    { x: cx,       y: cy + 40 * s },
      chest:     { x: cx - 20 * s, y: cy - 25 * s },
      neck:      { x: cx - 25 * s, y: cy - 50 * s },
      head:      { x: cx - 30 * s, y: cy - 95 * s },

      lShoulder: { x: cx - 50 * s, y: cy - 30 * s },
      lElbow:    { x: cx - 20 * s, y: cy - 55 * s },
      lHand:     { x: cx + 20 * s, y: cy - 45 * s },

      rShoulder: { x: cx + 10 * s, y: cy - 30 * s },
      rElbow:    { x: cx + 55 * s, y: cy - 10 * s },
      rHand:     { x: cx + 85 * s, y: cy - 40 * s },

      lHip:      { x: cx - 30 * s, y: cy + 45 * s },
      lKnee:     { x: cx - 75 * s, y: cy + 70 * s },
      lFoot:     { x: cx - 95 * s, y: cy + 120 * s },

      rHip:      { x: cx + 10 * s, y: cy + 45 * s },
      rKnee:     { x: cx + 60 * s, y: cy + 85 * s },
      rFoot:     { x: cx + 75 * s, y: cy + 135 * s },
    },
    kamehameha: {
      pelvis:    { x: cx,       y: cy + 30 * s },
      chest:     { x: cx - 25 * s, y: cy - 35 * s },
      neck:      { x: cx - 30 * s, y: cy - 60 * s },
      head:      { x: cx - 35 * s, y: cy - 105 * s },

      lShoulder: { x: cx - 55 * s, y: cy - 40 * s },
      lElbow:    { x: cx + 15 * s, y: cy - 30 * s },
      lHand:     { x: cx + 75 * s, y: cy - 25 * s },

      rShoulder: { x: cx + 5 * s,  y: cy - 40 * s },
      rElbow:    { x: cx + 35 * s, y: cy - 20 * s },
      rHand:     { x: cx + 85 * s, y: cy - 25 * s },

      lHip:      { x: cx - 35 * s, y: cy + 35 * s },
      lKnee:     { x: cx - 70 * s, y: cy + 75 * s },
      lFoot:     { x: cx - 90 * s, y: cy + 125 * s },

      rHip:      { x: cx + 15 * s, y: cy + 35 * s },
      rKnee:     { x: cx + 45 * s, y: cy + 80 * s },
      rFoot:     { x: cx + 65 * s, y: cy + 130 * s },
    }
  };
}

// Draw Custom High-Res Vector Head & Face Features
function drawVectorHead(ctx, headPt, headRadius, style) {
  const {
    skinColor = '#ffdbac',
    eyeStyle = 'anime',
    eyeColor = '#00baff',
    mouthStyle = 'smile',
    hairStyle = 'anime_spiky',
    hairColor = '#ffd500',
  } = style;

  ctx.save();
  ctx.translate(headPt.x, headPt.y);

  const r = headRadius;

  // 1. Hair Back Layer (if long hair / cape)
  if (hairStyle === 'coletas_rosa') {
    ctx.fillStyle = hairColor;
    ctx.beginPath(); ctx.arc(-r * 1.1, 0, r * 0.55, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 1.1, 0, r * 0.55, 0, Math.PI * 2); ctx.fill();
  } else if (hairStyle === 'yugi_anime') {
    // Yu-Gi-Oh! Back Black/Purple Spikes
    ctx.beginPath();
    ctx.moveTo(-r * 1.4, -r * 0.2);
    ctx.lineTo(-r * 1.2, -r * 1.2);
    ctx.lineTo(0, -r * 1.6);
    ctx.lineTo(r * 1.2, -r * 1.2);
    ctx.lineTo(r * 1.4, -r * 0.2);
    ctx.fillStyle = '#6b21a8';
    ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#111'; ctx.stroke();
  }

  // 2. Base Skin Head Oval
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = skinColor;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#1b1c1c';
  ctx.stroke();

  // 3. Eyes Rendering
  ctx.save();
  if (eyeStyle === 'sunglasses') {
    ctx.beginPath();
    ctx.roundRect(-r * 0.7, -r * 0.35, r * 1.4, r * 0.45, [6]);
    ctx.fillStyle = '#111111';
    ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.4, -r * 0.25); ctx.lineTo(-r * 0.1, -r * 0.05);
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.stroke();

  } else if (eyeStyle === 'hero_mask') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.85, -r * 0.1);
    ctx.quadraticCurveTo(0, -r * 0.4, r * 0.85, -r * 0.1);
    ctx.quadraticCurveTo(r * 0.6, r * 0.25, 0, r * 0.1);
    ctx.quadraticCurveTo(-r * 0.6, r * 0.25, -r * 0.85, -r * 0.1);
    ctx.closePath();
    ctx.fillStyle = '#111';
    ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(-r * 0.35, -r * 0.1, r * 0.2, r * 0.12, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath();
    ctx.ellipse(r * 0.35, -r * 0.1, r * 0.2, r * 0.12, 0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#fff'; ctx.fill();

  } else if (eyeStyle === 'sharingan_red') {
    // Sharingan Red Eyes with Tomoe
    const drawSharingan = (cx) => {
      ctx.beginPath();
      ctx.ellipse(cx, -r * 0.1, r * 0.24, r * 0.24, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ff1744'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = '#111'; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, -r * 0.1, r * 0.08, 0, Math.PI * 2);
      ctx.fillStyle = '#111'; ctx.fill();
      // Tomoe dots
      ctx.beginPath(); ctx.arc(cx - 7, -r * 0.18, 3, 0, Math.PI * 2); ctx.fillStyle = '#111'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 7, -r * 0.18, 3, 0, Math.PI * 2); ctx.fillStyle = '#111'; ctx.fill();
    };
    drawSharingan(-r * 0.38); drawSharingan(r * 0.38);

  } else if (eyeStyle === 'saiyan_cyan') {
    // Super Saiyan Cyan Glowing Eyes
    const drawSaiyanEye = (cx) => {
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.25, -r * 0.22);
      ctx.lineTo(cx + r * 0.25, -r * 0.18);
      ctx.lineTo(cx + r * 0.18, -r * 0.02);
      ctx.lineTo(cx - r * 0.2, -r * 0.02);
      ctx.closePath();
      ctx.fillStyle = '#00e5ff'; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#111'; ctx.stroke();
      // Slanted Eyebrow
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.3, -r * 0.32); ctx.lineTo(cx + r * 0.3, -r * 0.22);
      ctx.lineWidth = 4; ctx.strokeStyle = hairColor; ctx.stroke();
    };
    drawSaiyanEye(-r * 0.38); drawSaiyanEye(r * 0.38);

  } else if (eyeStyle === 'saitama_derp') {
    // Saitama Derp Dot Eyes
    ctx.beginPath(); ctx.arc(-r * 0.35, -r * 0.1, 4, 0, Math.PI * 2); ctx.fillStyle = '#111'; ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.35, -r * 0.1, 4, 0, Math.PI * 2); ctx.fillStyle = '#111'; ctx.fill();

  } else if (eyeStyle === 'cyber_visor') {
    // Cyberpunk Neon Visor
    ctx.beginPath();
    ctx.roundRect(-r * 0.75, -r * 0.35, r * 1.5, r * 0.4, [4]);
    ctx.fillStyle = '#00e5ff'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#ff007f'; ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('CYBER', -r * 0.4, -r * 0.12);

  } else {
    // Standard Anime Expressive Glossy Eyes
    const drawAnimeEye = (cx) => {
      ctx.beginPath();
      ctx.ellipse(cx, -r * 0.1, r * 0.22, r * 0.3, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = '#1b1c1c'; ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, -r * 0.1, r * 0.14, r * 0.22, 0, 0, Math.PI * 2);
      ctx.fillStyle = eyeColor; ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, -r * 0.1, r * 0.08, 0, Math.PI * 2);
      ctx.fillStyle = '#111111'; ctx.fill();

      ctx.beginPath();
      ctx.arc(cx - r * 0.05, -r * 0.18, r * 0.06, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
    };
    drawAnimeEye(-r * 0.38); drawAnimeEye(r * 0.38);
  }
  ctx.restore();

  // 4. Mouth Rendering
  ctx.save();
  if (mouthStyle === 'grin_teeth') {
    ctx.beginPath(); ctx.arc(0, r * 0.2, r * 0.35, 0, Math.PI); ctx.closePath();
    ctx.fillStyle = '#d32f2f'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#111'; ctx.stroke();
    ctx.beginPath(); ctx.rect(-r * 0.25, r * 0.2, r * 0.5, r * 0.1);
    ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke();

  } else if (mouthStyle === 'tongue') {
    ctx.beginPath(); ctx.arc(0, r * 0.2, r * 0.32, 0, Math.PI); ctx.closePath();
    ctx.fillStyle = '#111'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, r * 0.35, r * 0.18, 0, Math.PI);
    ctx.fillStyle = '#ff80ab'; ctx.fill();

  } else if (mouthStyle === 'angry_grit') {
    ctx.beginPath(); ctx.rect(-r * 0.3, r * 0.2, r * 0.6, r * 0.18);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#111'; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.1, r * 0.2); ctx.lineTo(-r * 0.1, r * 0.38);
    ctx.moveTo(r * 0.1, r * 0.2); ctx.lineTo(r * 0.1, r * 0.38);
    ctx.stroke();

  } else {
    ctx.beginPath(); ctx.arc(0, r * 0.1, r * 0.32, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#111111'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.stroke();
  }
  ctx.restore();

  // 5. Hair Front Layer & Helmets
  ctx.save();
  if (hairStyle === 'goku_saiyan' || hairStyle === 'anime_spiky') {
    // Mega Super Saiyan Spikes
    ctx.beginPath();
    ctx.moveTo(-r * 1.1, -r * 0.1);
    ctx.lineTo(-r * 0.9, -r * 1.1);
    ctx.lineTo(-r * 0.5, -r * 0.7);
    ctx.lineTo(-r * 0.2, -r * 1.5);
    ctx.lineTo(0, -r * 0.8);
    ctx.lineTo(r * 0.2, -r * 1.5);
    ctx.lineTo(r * 0.5, -r * 0.7);
    ctx.lineTo(r * 0.9, -r * 1.1);
    ctx.lineTo(r * 1.1, -r * 0.1);
    ctx.lineTo(r * 0.7, -r * 0.2);
    ctx.lineTo(0, -r * 0.5);
    ctx.lineTo(-r * 0.7, -r * 0.2);
    ctx.closePath();
    ctx.fillStyle = hairColor; ctx.fill();
    ctx.lineWidth = 3.5; ctx.strokeStyle = '#111'; ctx.stroke();

  } else if (hairStyle === 'saitama_bald') {
    // Saitama Head Shine Highlight
    ctx.beginPath();
    ctx.arc(-r * 0.4, -r * 0.5, 6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill();

  } else if (hairStyle === 'yugi_anime') {
    // Yu-Gi-Oh! Golden Bangs Front
    ctx.beginPath();
    ctx.moveTo(-r * 0.8, -r * 0.3);
    ctx.lineTo(-r * 0.5, -r * 0.9);
    ctx.lineTo(0, -r * 0.4);
    ctx.lineTo(r * 0.5, -r * 0.9);
    ctx.lineTo(r * 0.8, -r * 0.3);
    ctx.closePath();
    ctx.fillStyle = '#ffd500'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#111'; ctx.stroke();

  } else if (hairStyle === 'naruto_bandana') {
    // Shinobi Ninja Bandana
    ctx.beginPath();
    ctx.rect(-r * 0.9, -r * 0.65, r * 1.8, r * 0.35);
    ctx.fillStyle = '#1e3a8a'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#111'; ctx.stroke();

    // Silver Plate
    ctx.beginPath();
    ctx.roundRect(-r * 0.45, -r * 0.6, r * 0.9, r * 0.25, [4]);
    ctx.fillStyle = '#e2e8f0'; ctx.fill(); ctx.stroke();

  } else if (hairStyle === 'gorra_cool') {
    ctx.beginPath(); ctx.arc(0, -r * 0.25, r * 1.05, Math.PI, 0);
    ctx.fillStyle = hairColor; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#111'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(r * 0.3, -r * 0.25, r * 0.9, r * 0.22, 0.1, 0, Math.PI * 2);
    ctx.fillStyle = '#111'; ctx.fill();

  } else if (hairStyle === 'ninja_hood') {
    ctx.beginPath(); ctx.arc(0, 0, r * 1.12, 0, Math.PI * 2);
    ctx.fillStyle = hairColor; ctx.fill();
    ctx.beginPath(); ctx.roundRect(-r * 0.7, -r * 0.4, r * 1.4, r * 0.5, [12]);
    ctx.fillStyle = skinColor; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#111'; ctx.stroke();

  } else if (hairStyle === 'corona_oro') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.8, -r * 0.5); ctx.lineTo(-r * 0.9, -r * 1.25);
    ctx.lineTo(-r * 0.4, -r * 0.8); ctx.lineTo(0, -r * 1.4);
    ctx.lineTo(r * 0.4, -r * 0.8); ctx.lineTo(r * 0.9, -r * 1.25);
    ctx.lineTo(r * 0.8, -r * 0.5); ctx.closePath();
    ctx.fillStyle = '#ffd500'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#111'; ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
}

// Render Rigged Character onto 2D Canvas with Aura & Power FX
export function renderSkeleton(ctx, pose, style = {}, options = {}) {
  if (!pose) return;

  const {
    skinColor = '#ffdbac',
    shirtColor = '#3b82f6',
    pantsColor = '#1e293b',
    eyeStyle = 'anime',
    eyeColor = '#00baff',
    mouthStyle = 'smile',
    hairStyle = 'anime_spiky',
    hairColor = '#ffd500',
    auraEffect = 'ki_golden',
    limbThickness = 14,
  } = style;

  const { showJoints = true, activeJoint = null, ghost = false } = options;

  ctx.save();

  if (ghost) {
    ctx.globalAlpha = 0.35;
  }

  // 0. Super Ki Aura FX (Glow behind character)
  if (auraEffect && auraEffect !== 'none') {
    ctx.save();
    const auraColor = auraEffect === 'ki_golden' ? 'rgba(255,213,0,0.4)'
      : auraEffect === 'ki_blue' ? 'rgba(0,229,255,0.4)'
      : auraEffect === 'fire' ? 'rgba(255,23,68,0.45)'
      : 'rgba(156,39,176,0.4)';

    ctx.beginPath();
    ctx.arc(pose.chest.x, pose.chest.y, 110, 0, Math.PI * 2);
    ctx.fillStyle = auraColor;
    ctx.fill();

    // Outer flame sparks
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.arc(pose.chest.x + Math.cos(ang) * 90, pose.chest.y + Math.sin(ang) * 90, 25, 0, Math.PI * 2);
      ctx.fillStyle = auraColor;
      ctx.fill();
    }
    ctx.restore();
  }

  const drawLimb = (p1, p2, color, thickness) => {
    if (!p1 || !p2) return;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  };

  // 1. Draw Hero Cape (if Saitama or Hero Cape)
  if (hairStyle === 'saitama_bald' || style.hasCape) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pose.lShoulder.x, pose.lShoulder.y);
    ctx.lineTo(pose.rShoulder.x, pose.rShoulder.y);
    ctx.lineTo(pose.rFoot.x + 40, pose.rFoot.y + 20);
    ctx.lineTo(pose.lFoot.x - 40, pose.lFoot.y + 20);
    ctx.closePath();
    ctx.fillStyle = style.capeColor || '#ef4444';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    ctx.restore();
  }

  // 2. Draw Legs (Pants/Boots)
  drawLimb(pose.pelvis, pose.lHip, pantsColor, limbThickness + 2);
  drawLimb(pose.lHip, pose.lKnee, pantsColor, limbThickness);
  drawLimb(pose.lKnee, pose.lFoot, skinColor, limbThickness - 2);

  drawLimb(pose.pelvis, pose.rHip, pantsColor, limbThickness + 2);
  drawLimb(pose.rHip, pose.rKnee, pantsColor, limbThickness);
  drawLimb(pose.rKnee, pose.rFoot, skinColor, limbThickness - 2);

  // 3. Draw Torso / Shirt
  drawLimb(pose.pelvis, pose.chest, shirtColor, limbThickness + 14);
  drawLimb(pose.chest, pose.neck, skinColor, limbThickness + 2);

  // Superhero Emblem on Chest
  ctx.save();
  ctx.beginPath();
  ctx.arc(pose.chest.x, pose.chest.y + 5, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd500'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = '#111'; ctx.stroke();
  ctx.restore();

  // 4. Draw Arms
  drawLimb(pose.chest, pose.lShoulder, shirtColor, limbThickness + 4);
  drawLimb(pose.lShoulder, pose.lElbow, shirtColor, limbThickness);
  drawLimb(pose.lElbow, pose.lHand, skinColor, limbThickness - 2);

  drawLimb(pose.chest, pose.rShoulder, shirtColor, limbThickness + 4);
  drawLimb(pose.rShoulder, pose.rElbow, shirtColor, limbThickness);
  drawLimb(pose.rElbow, pose.rHand, skinColor, limbThickness - 2);

  // 5. Draw Kamehameha / Power Blast from Hands
  if (auraEffect === 'kamehameha' && pose.rHand) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(pose.rHand.x, pose.rHand.y, 25, 0, Math.PI * 2);
    ctx.fillStyle = '#00e5ff'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
    // Beam
    ctx.beginPath();
    ctx.moveTo(pose.rHand.x, pose.rHand.y - 20);
    ctx.lineTo(pose.rHand.x + 180, pose.rHand.y - 40);
    ctx.lineTo(pose.rHand.x + 180, pose.rHand.y + 40);
    ctx.lineTo(pose.rHand.x, pose.rHand.y + 20);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0,229,255,0.7)'; ctx.fill();
    ctx.restore();
  }

  // 6. Draw Hands & Feet Spheres
  const drawNodeSphere = (pt, color, radius) => {
    if (!pt) return;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#1b1c1c';
    ctx.stroke();
  };

  drawNodeSphere(pose.lHand, skinColor, 8);
  drawNodeSphere(pose.rHand, skinColor, 8);
  drawNodeSphere(pose.lFoot, pantsColor, 9);
  drawNodeSphere(pose.rFoot, pantsColor, 9);

  // 6.5. Draw Equipped Weapon / Power
  drawWeaponInHand(ctx, pose, style.weapon || 'none');

  // 7. Render Vector Head
  drawVectorHead(ctx, pose.head, 32, style);

  // 8. Draw Joint Nodes for Interactive Kinematic Dragging
  if (showJoints) {
    const jointKeys = ['head', 'neck', 'chest', 'pelvis', 'lShoulder', 'lElbow', 'lHand', 'rShoulder', 'rElbow', 'rHand', 'lHip', 'lKnee', 'lFoot', 'rHip', 'rKnee', 'rFoot'];
    jointKeys.forEach(k => {
      const pt = pose[k];
      if (!pt) return;
      const isActive = activeJoint === k;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isActive ? 9 : 6, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? '#ff1744' : '#00e676';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    });
  }

  ctx.restore();
}

function drawStarShape(ctx, cx, cy, spikes, outerR, innerR) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
}

function drawWeaponInHand(ctx, pose, weapon) {
  if (!weapon || weapon === 'none') return;
  const hand = weapon === 'shield' ? (pose.lHand || pose.rHand) : (pose.rHand || pose.lHand);
  if (!hand) return;

  ctx.save();
  ctx.translate(hand.x, hand.y);

  switch (weapon) {
    case 'sword': {
      ctx.rotate(-0.65);
      // Handle
      ctx.fillStyle = '#5d4037';
      ctx.fillRect(-4, 0, 8, 18);
      // Crossguard
      ctx.fillStyle = '#ffd500';
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 2;
      ctx.fillRect(-16, -4, 32, 7);
      ctx.strokeRect(-16, -4, 32, 7);
      // Blade
      ctx.beginPath();
      ctx.moveTo(-6, -4);
      ctx.lineTo(-5, -66);
      ctx.lineTo(0, -78);
      ctx.lineTo(5, -66);
      ctx.lineTo(6, -4);
      ctx.closePath();
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      ctx.stroke();
      // Shine line
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(0, -68);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      break;
    }
    case 'laser_sword': {
      ctx.rotate(-0.65);
      // Handle
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 2;
      ctx.fillRect(-5, -4, 10, 22);
      ctx.strokeRect(-5, -4, 10, 22);
      // Glowing energy blade
      ctx.shadowColor = '#00e5ff';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#00e5ff';
      ctx.beginPath();
      ctx.roundRect(-5, -78, 10, 74, 5);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-2, -74, 4, 68, 2);
      ctx.fill();
      break;
    }
    case 'magic_wand': {
      ctx.rotate(-0.55);
      // Wand stick
      ctx.fillStyle = '#ec4899';
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 2;
      ctx.fillRect(-3, -52, 6, 62);
      ctx.strokeRect(-3, -52, 6, 62);
      // Glowing star tip
      ctx.shadowColor = '#ffd500';
      ctx.shadowBlur = 14;
      drawStarShape(ctx, 0, -58, 5, 16, 7);
      ctx.fillStyle = '#ffd500';
      ctx.fill();
      ctx.strokeStyle = '#b45309';
      ctx.stroke();
      break;
    }
    case 'shield': {
      // Hero shield on left hand
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.quadraticCurveTo(28, -24, 24, 6);
      ctx.quadraticCurveTo(18, 24, 0, 34);
      ctx.quadraticCurveTo(-18, 24, -24, 6);
      ctx.quadraticCurveTo(-28, -24, 0, -28);
      ctx.closePath();
      ctx.fillStyle = '#2563eb';
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#111';
      ctx.stroke();
      drawStarShape(ctx, 0, 2, 5, 11, 5);
      ctx.fillStyle = '#ffd500';
      ctx.fill();
      break;
    }
    case 'hammer': {
      ctx.rotate(-0.55);
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 2;
      ctx.fillRect(-4, -52, 8, 66);
      ctx.strokeRect(-4, -52, 8, 66);
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.roundRect(-22, -70, 44, 24, 5);
      ctx.fill();
      ctx.stroke();
      // Lightning bolt emblem
      ctx.fillStyle = '#ffd500';
      ctx.beginPath();
      ctx.moveTo(2, -66); ctx.lineTo(-6, -57); ctx.lineTo(0, -57);
      ctx.lineTo(-4, -49); ctx.lineTo(7, -59); ctx.lineTo(1, -59);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'fire_orb': {
      ctx.shadowColor = '#ff5722';
      ctx.shadowBlur = 18;
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
      g.addColorStop(0, '#fff59d');
      g.addColorStop(0.5, '#ff9800');
      g.addColorStop(1, 'rgba(255,23,68,0.85)');
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      break;
    }
    case 'star_power': {
      ctx.shadowColor = '#ffd500';
      ctx.shadowBlur = 16;
      drawStarShape(ctx, 0, 0, 5, 22, 10);
      ctx.fillStyle = '#ffd500';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#fff';
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}

export function getClosestJoint(pose, pt, maxDist = 30) {
  if (!pose || !pt) return null;
  let closestKey = null;
  let minD = maxDist;

  Object.keys(pose).forEach(k => {
    const node = pose[k];
    const d = Math.hypot(node.x - pt.x, node.y - pt.y);
    if (d < minD) {
      minD = d;
      closestKey = k;
    }
  });

  return closestKey;
}

export function moveJoint(pose, jointKey, newX, newY) {
  if (!pose || !pose[jointKey]) return pose;
  const newPose = JSON.parse(JSON.stringify(pose));
  newPose[jointKey] = { x: newX, y: newY };
  return newPose;
}
