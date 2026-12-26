/* ============================================
   CHISPA COMICS — Cinematic 2D Hero Avatar Engine
   Animated-film & Superhero quality rendering
   (Inspired by Marvel, DC, Disney/Pixar & HBO Animation)
   ============================================ */

export function getDefaultPose(cx = 200, cy = 200, scale = 1) {
  const s = scale;
  return {
    pelvis:    { x: cx,          y: cy + 28 * s },
    chest:     { x: cx,          y: cy - 36 * s },
    neck:      { x: cx,          y: cy - 58 * s },
    head:      { x: cx,          y: cy - 102 * s },

    lShoulder: { x: cx - 32 * s, y: cy - 40 * s },
    lElbow:    { x: cx - 54 * s, y: cy - 4 * s },
    lHand:     { x: cx - 64 * s, y: cy + 32 * s },

    rShoulder: { x: cx + 32 * s, y: cy - 40 * s },
    rElbow:    { x: cx + 54 * s, y: cy - 4 * s },
    rHand:     { x: cx + 64 * s, y: cy + 32 * s },

    lHip:      { x: cx - 18 * s, y: cy + 34 * s },
    lKnee:     { x: cx - 22 * s, y: cy + 84 * s },
    lFoot:     { x: cx - 26 * s, y: cy + 132 * s },

    rHip:      { x: cx + 18 * s, y: cy + 34 * s },
    rKnee:     { x: cx + 22 * s, y: cy + 84 * s },
    rFoot:     { x: cx + 26 * s, y: cy + 132 * s },
  };
}

export function getPresetPoses(cx = 200, cy = 200, scale = 1) {
  const s = scale;
  return {
    stand: getDefaultPose(cx, cy, scale),
    wave: {
      pelvis:    { x: cx,          y: cy + 28 * s },
      chest:     { x: cx,          y: cy - 36 * s },
      neck:      { x: cx,          y: cy - 58 * s },
      head:      { x: cx,          y: cy - 102 * s },

      lShoulder: { x: cx - 32 * s, y: cy - 40 * s },
      lElbow:    { x: cx - 54 * s, y: cy - 4 * s },
      lHand:     { x: cx - 60 * s, y: cy + 30 * s },

      rShoulder: { x: cx + 32 * s, y: cy - 40 * s },
      rElbow:    { x: cx + 62 * s, y: cy - 76 * s },
      rHand:     { x: cx + 78 * s, y: cy - 116 * s },

      lHip:      { x: cx - 18 * s, y: cy + 34 * s },
      lKnee:     { x: cx - 22 * s, y: cy + 84 * s },
      lFoot:     { x: cx - 26 * s, y: cy + 132 * s },

      rHip:      { x: cx + 18 * s, y: cy + 34 * s },
      rKnee:     { x: cx + 22 * s, y: cy + 84 * s },
      rFoot:     { x: cx + 26 * s, y: cy + 132 * s },
    },
    run: {
      pelvis:    { x: cx,          y: cy + 20 * s },
      chest:     { x: cx + 10 * s, y: cy - 42 * s },
      neck:      { x: cx + 14 * s, y: cy - 64 * s },
      head:      { x: cx + 20 * s, y: cy - 106 * s },

      lShoulder: { x: cx - 22 * s, y: cy - 42 * s },
      lElbow:    { x: cx + 24 * s, y: cy - 36 * s },
      lHand:     { x: cx + 62 * s, y: cy - 30 * s },

      rShoulder: { x: cx + 40 * s, y: cy - 42 * s },
      rElbow:    { x: cx - 12 * s, y: cy - 22 * s },
      rHand:     { x: cx - 50 * s, y: cy - 8 * s },

      lHip:      { x: cx - 18 * s, y: cy + 25 * s },
      lKnee:     { x: cx + 34 * s, y: cy + 54 * s },
      lFoot:     { x: cx + 72 * s, y: cy + 84 * s },

      rHip:      { x: cx + 18 * s, y: cy + 25 * s },
      rKnee:     { x: cx - 42 * s, y: cy + 62 * s },
      rFoot:     { x: cx - 80 * s, y: cy + 110 * s },
    },
    jump: {
      pelvis:    { x: cx,          y: cy - 16 * s },
      chest:     { x: cx,          y: cy - 82 * s },
      neck:      { x: cx,          y: cy - 104 * s },
      head:      { x: cx,          y: cy - 146 * s },

      lShoulder: { x: cx - 32 * s, y: cy - 86 * s },
      lElbow:    { x: cx - 68 * s, y: cy - 124 * s },
      lHand:     { x: cx - 94 * s, y: cy - 160 * s },

      rShoulder: { x: cx + 32 * s, y: cy - 86 * s },
      rElbow:    { x: cx + 68 * s, y: cy - 124 * s },
      rHand:     { x: cx + 94 * s, y: cy - 160 * s },

      lHip:      { x: cx - 22 * s, y: cy - 10 * s },
      lKnee:     { x: cx - 48 * s, y: cy + 28 * s },
      lFoot:     { x: cx - 30 * s, y: cy + 74 * s },

      rHip:      { x: cx + 22 * s, y: cy - 10 * s },
      rKnee:     { x: cx + 48 * s, y: cy + 28 * s },
      rFoot:     { x: cx + 30 * s, y: cy + 74 * s },
    },
    ninja: {
      pelvis:    { x: cx,          y: cy + 36 * s },
      chest:     { x: cx - 16 * s, y: cy - 26 * s },
      neck:      { x: cx - 20 * s, y: cy - 48 * s },
      head:      { x: cx - 24 * s, y: cy - 90 * s },

      lShoulder: { x: cx - 46 * s, y: cy - 30 * s },
      lElbow:    { x: cx - 18 * s, y: cy - 52 * s },
      lHand:     { x: cx + 18 * s, y: cy - 44 * s },

      rShoulder: { x: cx + 12 * s, y: cy - 30 * s },
      rElbow:    { x: cx + 52 * s, y: cy - 10 * s },
      rHand:     { x: cx + 78 * s, y: cy - 38 * s },

      lHip:      { x: cx - 26 * s, y: cy + 40 * s },
      lKnee:     { x: cx - 68 * s, y: cy + 68 * s },
      lFoot:     { x: cx - 86 * s, y: cy + 118 * s },

      rHip:      { x: cx + 12 * s, y: cy + 40 * s },
      rKnee:     { x: cx + 56 * s, y: cy + 80 * s },
      rFoot:     { x: cx + 70 * s, y: cy + 128 * s },
    },
    kamehameha: {
      pelvis:    { x: cx,          y: cy + 28 * s },
      chest:     { x: cx - 18 * s, y: cy - 34 * s },
      neck:      { x: cx - 22 * s, y: cy - 56 * s },
      head:      { x: cx - 26 * s, y: cy - 98 * s },

      lShoulder: { x: cx - 48 * s, y: cy - 38 * s },
      lElbow:    { x: cx + 12 * s, y: cy - 28 * s },
      lHand:     { x: cx + 66 * s, y: cy - 24 * s },

      rShoulder: { x: cx + 8 * s,  y: cy - 38 * s },
      rElbow:    { x: cx + 38 * s, y: cy - 18 * s },
      rHand:     { x: cx + 80 * s, y: cy - 24 * s },

      lHip:      { x: cx - 28 * s, y: cy + 34 * s },
      lKnee:     { x: cx - 60 * s, y: cy + 74 * s },
      lFoot:     { x: cx - 78 * s, y: cy + 124 * s },

      rHip:      { x: cx + 14 * s, y: cy + 34 * s },
      rKnee:     { x: cx + 44 * s, y: cy + 78 * s },
      rFoot:     { x: cx + 60 * s, y: cy + 126 * s },
    }
  };
}

/* ---- Color Shade Helper ---- */
function shadeHex(hex, percent) {
  if (!hex || typeof hex !== 'string' || !hex.startsWith('#') || hex.length !== 7) return hex || '#334155';
  const num = parseInt(hex.slice(1), 16);
  const amt = Math.round(2.55 * percent);
  const r = Math.max(0, Math.min(255, (num >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amt));
  const b = Math.max(0, Math.min(255, (num & 0xff) + amt));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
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

/* ---- Outlined Comic/Animated Limb ---- */
function drawOutlinedLimb(ctx, p1, p2, fillColor, thickness, inkColor = '#0f172a') {
  if (!p1 || !p2) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Outer ink stroke
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = thickness + 5;
  ctx.stroke();
  // Main color fill
  ctx.strokeStyle = fillColor;
  ctx.lineWidth = thickness;
  ctx.stroke();
  // Subtle specular rim highlight
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * (thickness * 0.22);
  const ny = (dx / len) * (thickness * 0.22);
  ctx.beginPath();
  ctx.moveTo(p1.x + nx, p1.y + ny);
  ctx.lineTo(p2.x + nx, p2.y + ny);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = Math.max(2, thickness * 0.22);
  ctx.stroke();
  ctx.restore();
}

/* ---- Animated-Film Expressive Head ---- */
function drawVectorHead(ctx, headPt, headRadius, style) {
  if (!headPt) return;
  const {
    skinColor = '#ffdbac',
    eyeStyle = 'anime',
    eyeColor = '#0284c7',
    mouthStyle = 'smile',
    hairStyle = 'anime_spiky',
    hairColor = '#ffd500',
    shirtColor = '#e62429',
  } = style;

  const ink = '#0f172a';
  const r = headRadius;
  const hairDark = shadeHex(hairColor, -22);
  const hairLight = shadeHex(hairColor, 26);

  ctx.save();
  ctx.translate(headPt.x, headPt.y);

  // 1. Hair Back Layer (Disney sweeping twin-tails / long locks / heroic spikes)
  if (hairStyle === 'coletas_rosa') {
    const drawTail = (side) => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(side * r * 0.72, -r * 0.42);
      ctx.bezierCurveTo(side * r * 1.55, -r * 0.5, side * r * 1.65, r * 0.65, side * r * 1.05, r * 1.08);
      ctx.bezierCurveTo(side * r * 0.9, r * 0.6, side * r * 1.05, r * 0.15, side * r * 0.72, -r * 0.05);
      ctx.closePath();
      ctx.fillStyle = hairColor;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = ink;
      ctx.stroke();
      // Hair ribbon
      ctx.beginPath();
      ctx.arc(side * r * 0.85, -r * 0.34, r * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = '#facc15';
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };
    drawTail(-1);
    drawTail(1);
  } else if (hairStyle === 'corona_oro') {
    // Flowing Disney princess/Wonder-hero back hair
    ctx.beginPath();
    ctx.moveTo(-r * 0.95, -r * 0.2);
    ctx.quadraticCurveTo(-r * 1.25, r * 0.65, -r * 0.82, r * 1.15);
    ctx.quadraticCurveTo(0, r * 1.32, r * 0.82, r * 1.15);
    ctx.quadraticCurveTo(r * 1.25, r * 0.65, r * 0.95, -r * 0.2);
    ctx.closePath();
    ctx.fillStyle = hairDark;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.stroke();
  } else if (hairStyle === 'yugi_anime') {
    ctx.beginPath();
    ctx.moveTo(-r * 1.35, 0);
    ctx.lineTo(-r * 1.18, -r * 1.08);
    ctx.lineTo(-r * 0.45, -r * 0.88);
    ctx.lineTo(0, -r * 1.48);
    ctx.lineTo(r * 0.45, -r * 0.88);
    ctx.lineTo(r * 1.18, -r * 1.08);
    ctx.lineTo(r * 1.35, 0);
    ctx.closePath();
    ctx.fillStyle = '#4c1d95';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.stroke();
  }

  // 2. Ears (subtle animated ears)
  if (hairStyle !== 'ninja_hood') {
    [-1, 1].forEach(side => {
      ctx.beginPath();
      ctx.ellipse(side * r * 0.96, r * 0.04, r * 0.16, r * 0.24, 0, 0, Math.PI * 2);
      ctx.fillStyle = skinColor;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = ink;
      ctx.stroke();
    });
  }

  // 3. Sculpted Animated Face Shape (Pixar/DC Animated oval with gentle chin)
  ctx.beginPath();
  ctx.moveTo(-r * 0.92, -r * 0.12);
  ctx.bezierCurveTo(-r * 0.95, -r * 1.08, r * 0.95, -r * 1.08, r * 0.92, -r * 0.12);
  ctx.bezierCurveTo(r * 0.9, r * 0.62, r * 0.42, r * 0.98, 0, r * 1.0);
  ctx.bezierCurveTo(-r * 0.42, r * 0.98, -r * 0.9, r * 0.62, -r * 0.92, -r * 0.12);
  ctx.closePath();
  ctx.fillStyle = hairStyle === 'ninja_hood' ? shirtColor : skinColor;
  ctx.fill();

  // Soft cel-shading shadow on right cheek
  ctx.save();
  ctx.clip();
  ctx.beginPath();
  ctx.ellipse(r * 0.55, r * 0.15, r * 0.72, r * 1.05, 0.12, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.07)';
  ctx.fill();
  // Cute rosy cheeks (unless hooded)
  if (hairStyle !== 'ninja_hood') {
    ctx.fillStyle = 'rgba(244, 63, 94, 0.22)';
    ctx.beginPath(); ctx.ellipse(-r * 0.5, r * 0.28, r * 0.18, r * 0.1, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(r * 0.5, r * 0.28, r * 0.18, r * 0.1, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  ctx.lineWidth = 3;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // If ninja/superhero cowl, draw skin lower-jaw opening (Batman/Flash/Captain America style)
  if (hairStyle === 'ninja_hood') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.64, r * 0.26);
    ctx.quadraticCurveTo(0, r * 0.18, r * 0.64, r * 0.26);
    ctx.bezierCurveTo(r * 0.6, r * 0.72, r * 0.3, r * 0.95, 0, r * 0.97);
    ctx.bezierCurveTo(-r * 0.3, r * 0.95, -r * 0.6, r * 0.72, -r * 0.64, r * 0.26);
    ctx.closePath();
    ctx.fillStyle = skinColor;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ink;
    ctx.stroke();
  }

  // Subtle cute nose
  ctx.beginPath();
  ctx.moveTo(0, r * 0.05);
  ctx.quadraticCurveTo(r * 0.07, r * 0.17, -r * 0.02, r * 0.22);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.stroke();

  // 4. Eyes Rendering (Disney / Marvel / DC Animated quality)
  ctx.save();
  if (eyeStyle === 'sunglasses') {
    // Sleek Marvel/Stark Tinted Visor
    ctx.beginPath();
    ctx.roundRect(-r * 0.78, -r * 0.32, r * 1.56, r * 0.46, 10);
    const vg = ctx.createLinearGradient(-r * 0.7, -r * 0.3, r * 0.7, r * 0.2);
    vg.addColorStop(0, '#0f172a');
    vg.addColorStop(0.5, '#1e3a8a');
    vg.addColorStop(1, '#0284c7');
    ctx.fillStyle = vg;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#facc15';
    ctx.stroke();
    // Glossy diagonal reflection
    ctx.beginPath();
    ctx.moveTo(-r * 0.5, -r * 0.25);
    ctx.lineTo(-r * 0.18, r * 0.08);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 4;
    ctx.stroke();
  } else if (eyeStyle === 'hero_mask') {
    // DC / Incredibles Domino Mask with crisp white animated eyes
    ctx.beginPath();
    ctx.moveTo(-r * 0.86, -r * 0.12);
    ctx.quadraticCurveTo(-r * 0.42, -r * 0.44, 0, -r * 0.18);
    ctx.quadraticCurveTo(r * 0.42, -r * 0.44, r * 0.86, -r * 0.12);
    ctx.quadraticCurveTo(r * 0.55, r * 0.22, 0, r * 0.06);
    ctx.quadraticCurveTo(-r * 0.55, r * 0.22, -r * 0.86, -r * 0.12);
    ctx.closePath();
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    [-1, 1].forEach(side => {
      ctx.beginPath();
      ctx.moveTo(side * r * 0.18, -r * 0.04);
      ctx.lineTo(side * r * 0.62, -r * 0.16);
      ctx.lineTo(side * r * 0.52, r * 0.04);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    });
  } else if (eyeStyle === 'saiyan_cyan') {
    // Glowing Super-Power Eyes with heroic angled brows
    [-1, 1].forEach(side => {
      const cx = side * r * 0.36;
      ctx.beginPath();
      ctx.ellipse(cx, -r * 0.06, r * 0.22, r * 0.18, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = ink;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, -r * 0.06, r * 0.13, 0, Math.PI * 2);
      ctx.fillStyle = '#00d8ff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, -r * 0.06, r * 0.06, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - 3, -r * 0.11, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      // Angled heroic brow
      ctx.beginPath();
      ctx.moveTo(cx - side * r * 0.24, -r * 0.22);
      ctx.lineTo(cx + side * r * 0.26, -r * 0.34);
      ctx.strokeStyle = hairDark;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.stroke();
    });
  } else if (eyeStyle === 'sharingan_red') {
    [-1, 1].forEach(side => {
      const cx = side * r * 0.36;
      ctx.beginPath();
      ctx.ellipse(cx, -r * 0.06, r * 0.22, r * 0.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = ink;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, -r * 0.06, r * 0.15, 0, Math.PI * 2);
      ctx.fillStyle = '#e62429';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, -r * 0.06, r * 0.06, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - 3, -r * 0.11, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    });
  } else {
    // Disney / Pixar Expressive Big Glossy Eyes (anime, happy_star, saitama_derp)
    const isStar = eyeStyle === 'happy_star';
    const isSimple = eyeStyle === 'saitama_derp';
    [-1, 1].forEach(side => {
      const cx = side * r * 0.36;
      const ey = -r * 0.06;
      // Sclera
      ctx.beginPath();
      ctx.ellipse(cx, ey, r * (isSimple ? 0.17 : 0.22), r * (isSimple ? 0.17 : 0.26), 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = ink;
      ctx.stroke();

      // Iris
      ctx.beginPath();
      ctx.ellipse(cx, ey + r * 0.02, r * (isSimple ? 0.07 : 0.15), r * (isSimple ? 0.07 : 0.19), 0, 0, Math.PI * 2);
      ctx.fillStyle = isSimple ? '#0f172a' : (eyeColor || '#0284c7');
      ctx.fill();

      if (!isSimple) {
        // Deep pupil
        ctx.beginPath();
        ctx.arc(cx, ey + r * 0.03, r * 0.08, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        // Twin Pixar catchlights
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx - r * 0.06, ey - r * 0.06, r * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + r * 0.05, ey + r * 0.09, r * 0.03, 0, Math.PI * 2);
        ctx.fill();

        if (isStar) {
          drawStarShape(ctx, cx, ey + r * 0.02, 4, r * 0.09, r * 0.03);
          ctx.fillStyle = '#fde047';
          ctx.fill();
        }
      }

      // Expressive upper lash arc & eyebrow
      ctx.beginPath();
      ctx.arc(cx, ey, r * 0.23, Math.PI * 1.15, Math.PI * 1.85);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - r * 0.18, ey - r * 0.34);
      ctx.quadraticCurveTo(cx, ey - r * 0.42, cx + r * 0.18, ey - r * 0.33);
      ctx.strokeStyle = hairDark;
      ctx.lineWidth = 2.8;
      ctx.stroke();
    });
  }
  ctx.restore();

  // 5. Expressive Mouth
  ctx.save();
  if (mouthStyle === 'grin_teeth') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.36, r * 0.4);
    ctx.quadraticCurveTo(0, r * 0.44, r * 0.36, r * 0.4);
    ctx.quadraticCurveTo(0, r * 0.82, -r * 0.36, r * 0.4);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ink;
    ctx.stroke();
  } else if (mouthStyle === 'angry_grit') {
    ctx.beginPath();
    ctx.roundRect(-r * 0.32, r * 0.44, r * 0.64, r * 0.24, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ink;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.3, r * 0.56);
    ctx.lineTo(r * 0.3, r * 0.56);
    ctx.lineWidth = 1.6;
    ctx.stroke();
  } else if (mouthStyle === 'tongue') {
    ctx.beginPath();
    ctx.arc(0, r * 0.42, r * 0.28, 0, Math.PI);
    ctx.fillStyle = '#991b1b';
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = ink;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, r * 0.62, r * 0.16, 0, Math.PI);
    ctx.fillStyle = '#fb7185';
    ctx.fill();
    ctx.stroke();
  } else {
    // Warm Disney Hero Smile
    ctx.beginPath();
    ctx.moveTo(-r * 0.3, r * 0.44);
    ctx.quadraticCurveTo(0, r * 0.72, r * 0.3, r * 0.44);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  ctx.restore();

  // 6. Sculpted Hair Front / Crown / Hood / Cap
  ctx.save();
  if (hairStyle === 'goku_saiyan') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.96, -r * 0.22);
    ctx.lineTo(-r * 1.28, -r * 0.72);
    ctx.lineTo(-r * 0.72, -r * 0.76);
    ctx.lineTo(-r * 0.82, -r * 1.42);
    ctx.lineTo(-r * 0.25, -r * 1.04);
    ctx.lineTo(0, -r * 1.56);
    ctx.lineTo(r * 0.28, -r * 1.04);
    ctx.lineTo(r * 0.85, -r * 1.4);
    ctx.lineTo(r * 0.74, -r * 0.74);
    ctx.lineTo(r * 1.28, -r * 0.7);
    ctx.lineTo(r * 0.96, -r * 0.22);
    ctx.quadraticCurveTo(r * 0.45, -r * 0.62, 0, -r * 0.42);
    ctx.quadraticCurveTo(-r * 0.45, -r * 0.62, -r * 0.96, -r * 0.22);
    ctx.closePath();
    ctx.fillStyle = hairColor;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.stroke();
  } else if (hairStyle === 'coletas_rosa' || hairStyle === 'corona_oro') {
    // Sweeping animated bangs
    ctx.beginPath();
    ctx.moveTo(-r * 0.96, -r * 0.14);
    ctx.bezierCurveTo(-r * 1.02, -r * 1.24, r * 1.02, -r * 1.24, r * 0.96, -r * 0.14);
    ctx.quadraticCurveTo(r * 0.45, -r * 0.62, 0, -r * 0.42);
    ctx.quadraticCurveTo(-r * 0.45, -r * 0.62, -r * 0.96, -r * 0.14);
    ctx.closePath();
    ctx.fillStyle = hairColor;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.stroke();
    // Hair shine arc
    ctx.beginPath();
    ctx.arc(0, -r * 0.52, r * 0.56, Math.PI * 1.18, Math.PI * 1.82);
    ctx.strokeStyle = hairLight;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();

    if (hairStyle === 'corona_oro') {
      // Royal Gold Tiara / Crown
      ctx.beginPath();
      ctx.moveTo(-r * 0.68, -r * 0.8);
      ctx.lineTo(-r * 0.55, -r * 1.32);
      ctx.lineTo(-r * 0.22, -r * 1.0);
      ctx.lineTo(0, -r * 1.48);
      ctx.lineTo(r * 0.22, -r * 1.0);
      ctx.lineTo(r * 0.55, -r * 1.32);
      ctx.lineTo(r * 0.68, -r * 0.8);
      ctx.closePath();
      ctx.fillStyle = '#facc15';
      ctx.fill();
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = ink;
      ctx.stroke();
      // Center gem
      ctx.beginPath();
      ctx.arc(0, -r * 1.02, r * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = '#e62429';
      ctx.fill();
    }
  } else if (hairStyle === 'gorra_cool') {
    ctx.beginPath();
    ctx.arc(0, -r * 0.25, r * 0.98, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = hairColor;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.stroke();
    // Curved cap visor
    ctx.beginPath();
    ctx.ellipse(r * 0.12, -r * 0.28, r * 1.08, r * 0.22, -0.06, Math.PI, 0, true);
    ctx.fillStyle = hairDark;
    ctx.fill();
    ctx.stroke();
  } else if (hairStyle === 'ninja_hood') {
    // Sleek DC/Batman-inspired cowl crest ears
    ctx.beginPath();
    ctx.moveTo(-r * 0.72, -r * 0.72);
    ctx.lineTo(-r * 0.85, -r * 1.32);
    ctx.lineTo(-r * 0.34, -r * 0.96);
    ctx.moveTo(r * 0.72, -r * 0.72);
    ctx.lineTo(r * 0.85, -r * 1.32);
    ctx.lineTo(r * 0.34, -r * 0.96);
    ctx.fillStyle = shirtColor;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.stroke();
  } else if (hairStyle === 'naruto_bandana') {
    // Hair + Metallic Hero Headband
    ctx.beginPath();
    ctx.moveTo(-r * 0.95, -r * 0.38);
    ctx.lineTo(-r * 1.08, -r * 0.98);
    ctx.lineTo(-r * 0.42, -r * 1.24);
    ctx.lineTo(0, -r * 1.38);
    ctx.lineTo(r * 0.42, -r * 1.24);
    ctx.lineTo(r * 1.08, -r * 0.98);
    ctx.lineTo(r * 0.95, -r * 0.38);
    ctx.closePath();
    ctx.fillStyle = hairColor;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.stroke();
    // Band
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-r * 0.96, -r * 0.56, r * 1.92, r * 0.28);
    ctx.strokeRect(-r * 0.96, -r * 0.56, r * 1.92, r * 0.28);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-r * 0.44, -r * 0.52, r * 0.88, r * 0.2);
    ctx.strokeRect(-r * 0.44, -r * 0.52, r * 0.88, r * 0.2);
  } else if (hairStyle === 'saitama_bald') {
    // Glossy specular shine on head
    ctx.beginPath();
    ctx.ellipse(-r * 0.32, -r * 0.58, r * 0.24, r * 0.12, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fill();
  } else {
    // Modern Swept Heroic Hair (anime_spiky / yugi_anime)
    ctx.beginPath();
    ctx.moveTo(-r * 0.96, -r * 0.18);
    ctx.bezierCurveTo(-r * 1.15, -r * 1.1, -r * 0.2, -r * 1.38, r * 0.28, -r * 1.25);
    ctx.bezierCurveTo(r * 0.95, -r * 1.1, r * 1.12, -r * 0.55, r * 0.96, -r * 0.18);
    ctx.quadraticCurveTo(r * 0.5, -r * 0.56, r * 0.14, -r * 0.32);
    ctx.quadraticCurveTo(-r * 0.18, -r * 0.64, -r * 0.52, -r * 0.36);
    ctx.quadraticCurveTo(-r * 0.78, -r * 0.52, -r * 0.96, -r * 0.18);
    ctx.closePath();
    ctx.fillStyle = hairColor;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.stroke();
    // Hair highlight streak
    ctx.beginPath();
    ctx.moveTo(-r * 0.45, -r * 0.85);
    ctx.quadraticCurveTo(0, -r * 1.05, r * 0.45, -r * 0.82);
    ctx.strokeStyle = hairLight;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
}

/* ---- Main Cinematic Character Renderer ---- */
export function renderSkeleton(ctx, pose, style = {}, options = {}) {
  if (!pose) return;
  const {
    skinColor = '#ffdbac',
    shirtColor = '#e62429',
    pantsColor = '#1e293b',
    auraEffect = 'none',
    limbThickness = 15,
    hasCape = false,
    capeColor = '#e62429',
    weapon = 'none',
    hairStyle = 'anime_spiky',
  } = style;

  const { showJoints = false, activeJoint = null, ghost = false } = options;
  const ink = '#0f172a';
  const suitDark = shadeHex(shirtColor, -22);
  const pantsDark = shadeHex(pantsColor, -18);

  ctx.save();
  if (ghost) ctx.globalAlpha = 0.35;

  // 0. Cinematic Energy Aura (soft multi-ring glow + crisp diamond sparkles)
  if (auraEffect && auraEffect !== 'none' && pose.chest) {
    ctx.save();
    const palette = auraEffect === 'ki_golden' ? ['#fef08a', 'rgba(250,204,21,0.42)', 'rgba(250,204,21,0)']
      : auraEffect === 'ki_blue' ? ['#bae6fd', 'rgba(0,216,255,0.42)', 'rgba(0,216,255,0)']
      : auraEffect === 'fire' ? ['#fed7aa', 'rgba(239,68,68,0.46)', 'rgba(239,68,68,0)']
      : ['#f5d0fe', 'rgba(168,85,247,0.42)', 'rgba(168,85,247,0)'];

    const g = ctx.createRadialGradient(pose.chest.x, pose.chest.y, 18, pose.chest.x, pose.chest.y, 128);
    g.addColorStop(0, palette[0]);
    g.addColorStop(0.55, palette[1]);
    g.addColorStop(1, palette[2]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(pose.chest.x, pose.chest.y, 128, 0, Math.PI * 2);
    ctx.fill();

    // Floating crisp 4-point hero sparkles
    const sparkOffsets = [[-82, -62, 10], [88, -48, 8], [-74, 58, 7], [78, 66, 11], [0, -135, 9]];
    sparkOffsets.forEach(([ox, oy, sr]) => {
      drawStarShape(ctx, pose.chest.x + ox, pose.chest.y + oy, 4, sr, sr * 0.35);
      ctx.fillStyle = palette[0];
      ctx.fill();
    });
    ctx.restore();
  }

  // 1. Dynamic Billowing Superhero Cape (behind body)
  if (hairStyle === 'saitama_bald' || hasCape) {
    ctx.save();
    const capeShade = shadeHex(capeColor || '#e62429', -26);
    ctx.beginPath();
    ctx.moveTo(pose.lShoulder.x - 4, pose.lShoulder.y - 4);
    ctx.lineTo(pose.rShoulder.x + 4, pose.rShoulder.y - 4);
    ctx.quadraticCurveTo(pose.rFoot.x + 46, (pose.rShoulder.y + pose.rFoot.y) * 0.55, pose.rFoot.x + 36, pose.rFoot.y + 12);
    ctx.quadraticCurveTo((pose.lFoot.x + pose.rFoot.x) * 0.5, pose.rFoot.y + 24, pose.lFoot.x - 36, pose.lFoot.y + 12);
    ctx.quadraticCurveTo(pose.lFoot.x - 46, (pose.lShoulder.y + pose.lFoot.y) * 0.55, pose.lShoulder.x - 4, pose.lShoulder.y - 4);
    ctx.closePath();
    const cg = ctx.createLinearGradient(pose.chest.x, pose.lShoulder.y, pose.chest.x, pose.lFoot.y + 16);
    cg.addColorStop(0, capeColor || '#e62429');
    cg.addColorStop(1, capeShade);
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    ctx.stroke();
    ctx.restore();
  }

  // 2. Legs & Hero Boots
  drawOutlinedLimb(ctx, pose.lHip, pose.lKnee, pantsColor, limbThickness + 2, ink);
  drawOutlinedLimb(ctx, pose.lKnee, pose.lFoot, pantsDark, limbThickness + 1, ink);
  drawOutlinedLimb(ctx, pose.rHip, pose.rKnee, pantsColor, limbThickness + 2, ink);
  drawOutlinedLimb(ctx, pose.rKnee, pose.rFoot, pantsDark, limbThickness + 1, ink);

  // Hero Boots
  [pose.lFoot, pose.rFoot].forEach((ft, idx) => {
    if (!ft) return;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(ft.x + (idx === 0 ? -4 : 4), ft.y + 4, 15, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = suitDark;
    ctx.fill();
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = ink;
    ctx.stroke();
    ctx.restore();
  });

  // 3. Sculpted Superhero Torso & Utility Belt
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pose.lShoulder.x - 4, pose.lShoulder.y - 6);
  ctx.lineTo(pose.rShoulder.x + 4, pose.rShoulder.y - 6);
  ctx.lineTo(pose.rHip.x + 8, pose.pelvis.y + 10);
  ctx.lineTo(pose.lHip.x - 8, pose.pelvis.y + 10);
  ctx.closePath();
  const tg = ctx.createLinearGradient(pose.lShoulder.x, pose.chest.y, pose.rShoulder.x, pose.pelvis.y);
  tg.addColorStop(0, shirtColor);
  tg.addColorStop(1, suitDark);
  ctx.fillStyle = tg;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // Golden Utility Belt
  const beltY = pose.pelvis.y - 2;
  ctx.beginPath();
  ctx.roundRect(pose.lHip.x - 9, beltY, (pose.rHip.x - pose.lHip.x) + 18, 12, 4);
  ctx.fillStyle = '#facc15';
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = ink;
  ctx.stroke();
  // Belt Buckle
  ctx.beginPath();
  ctx.roundRect(pose.pelvis.x - 7, beltY - 1, 14, 14, 3);
  ctx.fillStyle = '#fef08a';
  ctx.fill();
  ctx.stroke();

  // Heroic Chest Emblem (Star inside Shield/Circle)
  ctx.beginPath();
  ctx.arc(pose.chest.x, pose.chest.y + 4, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#facc15';
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = ink;
  ctx.stroke();
  drawStarShape(ctx, pose.chest.x, pose.chest.y + 4, 5, 9, 4);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  // Neck
  drawOutlinedLimb(ctx, pose.chest, pose.neck, skinColor, limbThickness - 2, ink);

  // 4. Arms & Hero Gauntlets (Gloves)
  drawOutlinedLimb(ctx, pose.lShoulder, pose.lElbow, shirtColor, limbThickness, ink);
  drawOutlinedLimb(ctx, pose.lElbow, pose.lHand, suitDark, limbThickness - 1, ink);
  drawOutlinedLimb(ctx, pose.rShoulder, pose.rElbow, shirtColor, limbThickness, ink);
  drawOutlinedLimb(ctx, pose.rElbow, pose.rHand, suitDark, limbThickness - 1, ink);

  // Hands / Gloves
  [pose.lHand, pose.rHand].forEach(pt => {
    if (!pt) return;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = '#facc15';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ink;
    ctx.stroke();
  });

  // 5. Energy Blast Beam (if kamehameha aura)
  if (auraEffect === 'kamehameha' && pose.rHand) {
    ctx.save();
    ctx.shadowColor = '#00d8ff';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(pose.rHand.x, pose.rHand.y, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#00d8ff';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pose.rHand.x, pose.rHand.y - 16);
    ctx.lineTo(pose.rHand.x + 170, pose.rHand.y - 34);
    ctx.lineTo(pose.rHand.x + 170, pose.rHand.y + 34);
    ctx.lineTo(pose.rHand.x, pose.rHand.y + 16);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0,216,255,0.72)';
    ctx.fill();
    ctx.restore();
  }

  // 6. Equipped Weapon / Power in Hand
  drawWeaponInHand(ctx, pose, weapon);

  // 7. Expressive Animated Head
  drawVectorHead(ctx, pose.head, 34, style);

  // 8. Optional Joint Handles (only shown when explicitly toggled on)
  if (showJoints) {
    const jointKeys = ['head', 'chest', 'pelvis', 'lElbow', 'lHand', 'rElbow', 'rHand', 'lKnee', 'lFoot', 'rKnee', 'rFoot'];
    jointKeys.forEach(k => {
      const pt = pose[k];
      if (!pt) return;
      const isActive = activeJoint === k;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isActive ? 8 : 5.5, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? '#e62429' : 'rgba(2, 132, 199, 0.85)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    });
  }

  ctx.restore();
}

function drawWeaponInHand(ctx, pose, weapon) {
  if (!weapon || weapon === 'none') return;
  const hand = weapon === 'shield' ? (pose.lHand || pose.rHand) : (pose.rHand || pose.lHand);
  if (!hand) return;

  ctx.save();
  ctx.translate(hand.x, hand.y);

  switch (weapon) {
    case 'sword': {
      ctx.rotate(-0.62);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-4, 0, 8, 18);
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.2;
      ctx.fillRect(-16, -4, 32, 7);
      ctx.strokeRect(-16, -4, 32, 7);
      ctx.beginPath();
      ctx.moveTo(-6, -4);
      ctx.lineTo(-5, -68);
      ctx.lineTo(0, -82);
      ctx.lineTo(5, -68);
      ctx.lineTo(6, -4);
      ctx.closePath();
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(0, -70);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      break;
    }
    case 'laser_sword': {
      ctx.rotate(-0.62);
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.fillRect(-5, -4, 10, 22);
      ctx.strokeRect(-5, -4, 10, 22);
      ctx.shadowColor = '#00d8ff';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#00d8ff';
      ctx.beginPath();
      ctx.roundRect(-5, -80, 10, 76, 5);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-2, -76, 4, 70, 2);
      ctx.fill();
      break;
    }
    case 'magic_wand': {
      ctx.rotate(-0.55);
      ctx.fillStyle = '#ec4899';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.2;
      ctx.fillRect(-3.5, -54, 7, 64);
      ctx.strokeRect(-3.5, -54, 7, 64);
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 16;
      drawStarShape(ctx, 0, -60, 5, 17, 7.5);
      ctx.fillStyle = '#facc15';
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.stroke();
      break;
    }
    case 'shield': {
      // Iconic Vibranium/Hero Round Shield
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fillStyle = '#e62429';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#0f172a';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fillStyle = '#1d4ed8';
      ctx.fill();
      drawStarShape(ctx, 0, 0, 5, 9, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      break;
    }
    case 'hammer': {
      ctx.rotate(-0.55);
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.2;
      ctx.fillRect(-4, -52, 8, 66);
      ctx.strokeRect(-4, -52, 8, 66);
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.roundRect(-24, -72, 48, 26, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(2, -67); ctx.lineTo(-7, -58); ctx.lineTo(0, -58);
      ctx.lineTo(-4, -49); ctx.lineTo(8, -60); ctx.lineTo(1, -60);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'fire_orb': {
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 18;
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 25);
      g.addColorStop(0, '#fef08a');
      g.addColorStop(0.5, '#f97316');
      g.addColorStop(1, 'rgba(230,36,41,0.88)');
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      break;
    }
    case 'star_power': {
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 16;
      drawStarShape(ctx, 0, 0, 5, 22, 10);
      ctx.fillStyle = '#facc15';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#ffffff';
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
