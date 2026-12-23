/**
 * @fileoverview Librería de efectos visuales estilo manga para Chispa Creativa.
 * Renderiza efectos sobre contextos Canvas 2D HTML5.
 */

/**
 * Lista de efectos disponibles.
 * @type {Array<{id: string, label: string, category: string}>}
 */
export const MANGA_EFFECTS = [
  // Speed/Action Lines
  { id: 'speed_lines_radial', label: 'Líneas de Acción Radiales', category: 'lines' },
  { id: 'speed_lines_horizontal', label: 'Líneas de Velocidad (Horizontales)', category: 'lines' },
  { id: 'speed_lines_diagonal', label: 'Líneas de Acción Diagonales', category: 'lines' },
  
  // Screen Tones (manga shading)
  { id: 'tone_dots', label: 'Trama de Puntos', category: 'tone' },
  { id: 'tone_lines', label: 'Trama de Líneas', category: 'tone' },
  { id: 'tone_crosshatch', label: 'Trama Cruzada (Sombras)', category: 'tone' },
  { id: 'tone_gradient_dots', label: 'Trama de Degradado', category: 'tone' },

  // Impact Effects
  { id: 'impact_shockwave', label: 'Onda de Choque', category: 'impact' },
  { id: 'impact_crack', label: 'Grietas de Impacto', category: 'impact' },
  { id: 'impact_debris', label: 'Escombros Voladores', category: 'impact' },
  { id: 'impact_flash', label: 'Destello Dramático', category: 'impact' },

  // Atmospheric
  { id: 'atmosphere_rain', label: 'Lluvia Intensa', category: 'atmosphere' },
  { id: 'atmosphere_fog', label: 'Niebla Misteriosa', category: 'atmosphere' },
  { id: 'atmosphere_dust', label: 'Polvo Flotante', category: 'atmosphere' },
  { id: 'atmosphere_embers', label: 'Brasas Ardientes', category: 'atmosphere' },

  // Energy/Power
  { id: 'energy_aura_fire', label: 'Aura de Fuego', category: 'energy' },
  { id: 'energy_lightning', label: 'Rayos de Energía', category: 'energy' },
  { id: 'energy_ki_blast', label: 'Rayo de Poder', category: 'energy' },
  { id: 'energy_spiral', label: 'Espiral de Energía', category: 'energy' },

  // Drama/Focus
  { id: 'drama_vignette', label: 'Viñeta Oscura (Drama)', category: 'drama' },
  { id: 'drama_spotlight', label: 'Foco de Luz', category: 'drama' },
  { id: 'drama_zoom_blur', label: 'Desenfoque de Acercamiento', category: 'drama' }
];

/**
 * Aplica una trama de screentone al canvas.
 * @param {CanvasRenderingContext2D} ctx - Contexto del canvas.
 * @param {number} w - Ancho.
 * @param {number} h - Alto.
 * @param {string} pattern - Tipo de trama ('dots', 'lines', 'crosshatch').
 * @param {number} density - Densidad (tamaño del patrón).
 * @param {number} opacity - Opacidad del screentone.
 */
export function applyScreenTone(ctx, w, h, pattern, density = 4, opacity = 0.5) {
  const offscreen = document.createElement('canvas');
  offscreen.width = density;
  offscreen.height = density;
  const octx = offscreen.getContext('2d');
  
  octx.fillStyle = 'black';
  if (pattern === 'dots') {
    octx.beginPath();
    octx.arc(density / 2, density / 2, density * 0.35, 0, Math.PI * 2);
    octx.fill();
  } else if (pattern === 'lines') {
    octx.beginPath();
    octx.moveTo(0, 0);
    octx.lineTo(density, density);
    octx.lineWidth = density * 0.3;
    octx.stroke();
  } else if (pattern === 'crosshatch') {
    octx.lineWidth = density * 0.2;
    octx.beginPath();
    octx.moveTo(0, 0); octx.lineTo(density, density);
    octx.moveTo(density, 0); octx.lineTo(0, density);
    octx.stroke();
  }
  
  const ctxPattern = ctx.createPattern(offscreen, 'repeat');
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = ctxPattern;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

/**
 * Dibuja un rayo ramificado.
 * @param {CanvasRenderingContext2D} ctx - Contexto del canvas.
 * @param {number} x1 - Inicio X.
 * @param {number} y1 - Inicio Y.
 * @param {number} x2 - Fin X.
 * @param {number} y2 - Fin Y.
 * @param {Object} options - Opciones.
 */
export function drawLightningBolt(ctx, x1, y1, x2, y2, options = {}) {
  const {
    color = '#fff',
    glowColor = '#0ff',
    segments = 10,
    branchProbability = 0.3,
    lineWidth = 3
  } = options;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const ang = Math.atan2(dy, dx);
  
  let cx = x1, cy = y1;
  const step = dist / segments;
  
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  
  for (let i = 1; i <= segments; i++) {
    const t = i / segments;
    const nx = x1 + dx * t;
    const ny = y1 + dy * t;
    
    const jitterMax = step * 0.5;
    const jx = nx + (Math.random() - 0.5) * jitterMax;
    const jy = ny + (Math.random() - 0.5) * jitterMax;
    
    ctx.lineTo(jx, jy);
    
    if (Math.random() < branchProbability) {
      const bLen = step * (1 + Math.random() * 2);
      const bAng = ang + (Math.random() - 0.5) * Math.PI;
      const bx = jx + Math.cos(bAng) * bLen;
      const by = jy + Math.sin(bAng) * bLen;
      ctx.moveTo(jx, jy);
      ctx.lineTo(bx, by);
      ctx.moveTo(jx, jy);
    }
    
    cx = jx;
    cy = jy;
  }
  
  ctx.stroke();
  ctx.restore();
}

/**
 * Dibuja rayos de explosión desde un centro.
 * @param {CanvasRenderingContext2D} ctx - Contexto.
 * @param {number} cx - Centro X.
 * @param {number} cy - Centro Y.
 * @param {number} radius - Radio.
 * @param {number} rayCount - Cantidad de rayos.
 */
export function drawExplosionRays(ctx, cx, cy, radius, rayCount = 20) {
  ctx.save();
  ctx.fillStyle = 'black';
  ctx.beginPath();
  for (let i = 0; i < rayCount; i++) {
    const angle = (i / rayCount) * Math.PI * 2;
    const innerR = radius * (0.2 + Math.random() * 0.3);
    const outerR = radius * (0.8 + Math.random() * 0.5);
    
    ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
    ctx.lineTo(cx + Math.cos(angle - 0.05) * outerR, cy + Math.sin(angle - 0.05) * outerR);
    ctx.lineTo(cx + Math.cos(angle + 0.05) * outerR, cy + Math.sin(angle + 0.05) * outerR);
  }
  ctx.fill();
  ctx.restore();
}

/**
 * Renderiza el efecto manga especificado en el canvas.
 * @param {CanvasRenderingContext2D} ctx - Contexto Canvas 2D.
 * @param {number} width - Ancho del lienzo.
 * @param {number} height - Alto del lienzo.
 * @param {string} effectId - Identificador del efecto.
 * @param {Object} options - Configuraciones opcionales.
 */
export function renderMangaEffect(ctx, width, height, effectId, options = {}) {
  const {
    intensity = 0.5,
    color = 'black',
    cx = width / 2,
    cy = height / 2,
    opacity = 1
  } = options;

  ctx.save();
  ctx.globalAlpha = opacity;

  switch (effectId) {
    case 'speed_lines_radial': {
      ctx.fillStyle = color;
      const lines = Math.floor(60 + intensity * 100);
      const maxRadius = Math.hypot(width, height);
      for (let i = 0; i < lines; i++) {
        const angle = (Math.PI * 2 * i) / lines;
        const r1 = (Math.random() * 100) + 50 * (1 - intensity);
        const r2 = maxRadius;
        
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
        ctx.lineTo(cx + Math.cos(angle - 0.01) * r2, cy + Math.sin(angle - 0.01) * r2);
        ctx.lineTo(cx + Math.cos(angle + 0.01) * r2, cy + Math.sin(angle + 0.01) * r2);
        ctx.fill();
      }
      break;
    }
    case 'speed_lines_horizontal': {
      ctx.fillStyle = color;
      const lines = Math.floor(40 + intensity * 60);
      for (let i = 0; i < lines; i++) {
        const y = Math.random() * height;
        const length = width * (0.3 + Math.random() * 0.7);
        const thickness = Math.random() * 3 + 1;
        const xStart = Math.random() > 0.5 ? 0 : width - length;
        ctx.fillRect(xStart, y, length, thickness);
      }
      break;
    }
    case 'speed_lines_diagonal': {
      ctx.fillStyle = color;
      const lines = Math.floor(40 + intensity * 60);
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.translate(-cx, -cy);
      const maxDist = Math.hypot(width, height) * 2;
      for (let i = 0; i < lines; i++) {
        const y = cy - maxDist / 2 + Math.random() * maxDist;
        const length = maxDist * (0.3 + Math.random() * 0.7);
        const thickness = Math.random() * 3 + 1;
        const xStart = cx - maxDist / 2;
        ctx.fillRect(xStart, y, length, thickness);
      }
      break;
    }
    
    case 'tone_dots':
      applyScreenTone(ctx, width, height, 'dots', 4, intensity * 0.8);
      break;
    case 'tone_lines':
      applyScreenTone(ctx, width, height, 'lines', 4, intensity * 0.8);
      break;
    case 'tone_crosshatch':
      applyScreenTone(ctx, width, height, 'crosshatch', 5, intensity * 0.8);
      break;
    case 'tone_gradient_dots': {
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext('2d');
      applyScreenTone(octx, width, height, 'dots', 4, 1);
      
      octx.globalCompositeOperation = 'destination-in';
      octx.fillStyle = grad;
      octx.fillRect(0, 0, width, height);
      
      ctx.globalAlpha = intensity;
      ctx.drawImage(offscreen, 0, 0);
      break;
    }
    
    case 'impact_shockwave': {
      ctx.strokeStyle = color;
      const rings = Math.floor(3 + intensity * 3);
      for (let i = 0; i < rings; i++) {
        ctx.beginPath();
        ctx.lineWidth = Math.random() * 4 + 1;
        const r = (i + 1) * 30 + Math.random() * 20;
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      break;
    }
    case 'impact_crack': {
      ctx.strokeStyle = color;
      const branches = Math.floor(5 + intensity * 5);
      for (let i = 0; i < branches; i++) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        let currX = cx;
        let currY = cy;
        let ang = (i / branches) * Math.PI * 2 + (Math.random() - 0.5);
        const steps = Math.floor(5 + Math.random() * 5);
        ctx.lineWidth = 3;
        for (let j = 0; j < steps; j++) {
          const stepDist = 15 + Math.random() * 20;
          currX += Math.cos(ang) * stepDist;
          currY += Math.sin(ang) * stepDist;
          ctx.lineTo(currX, currY);
          ang += (Math.random() - 0.5);
          ctx.lineWidth *= 0.7;
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(currX, currY);
        }
      }
      break;
    }
    case 'impact_debris': {
      ctx.fillStyle = color;
      const particles = Math.floor(10 + intensity * 20);
      for (let i = 0; i < particles; i++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 20 + Math.random() * 150;
        const size = Math.random() * 8 + 2;
        ctx.fillRect(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, size, size);
      }
      break;
    }
    case 'impact_flash': {
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.min(width, height) * 0.8);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      break;
    }
    
    case 'atmosphere_rain': {
      ctx.strokeStyle = color === 'black' ? '#ffffff' : color;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = intensity * 0.6;
      const drops = Math.floor(100 + intensity * 200);
      for (let i = 0; i < drops; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const len = 20 + Math.random() * 30;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - len * 0.3, y + len);
        ctx.stroke();
      }
      break;
    }
    case 'atmosphere_fog': {
      const grad = ctx.createLinearGradient(0, height * (1 - intensity), 0, height);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(1, 'rgba(255,255,255,0.8)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      break;
    }
    case 'atmosphere_dust': {
      ctx.fillStyle = color === 'black' ? '#eeeeee' : color;
      const dustCount = Math.floor(50 + intensity * 50);
      for (let i = 0; i < dustCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const r = Math.random() * 2 + 0.5;
        ctx.globalAlpha = Math.random() * intensity;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'atmosphere_embers': {
      const embersCount = Math.floor(30 + intensity * 30);
      for (let i = 0; i < embersCount; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? '#ff6600' : '#ffcc00';
        const x = Math.random() * width;
        const y = Math.random() * height;
        const r = Math.random() * 3 + 1;
        ctx.globalAlpha = Math.random() * intensity;
        ctx.shadowColor = '#ff0000';
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    
    case 'energy_aura_fire': {
      ctx.globalCompositeOperation = 'screen';
      const flames = Math.floor(20 + intensity * 20);
      for (let i = 0; i < flames; i++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 50 + Math.random() * 40;
        const fx = cx + Math.cos(ang) * dist;
        const fy = cy + Math.sin(ang) * dist;
        const grad = ctx.createRadialGradient(fx, fy, 0, fx, fy, 30 + Math.random() * 20);
        grad.addColorStop(0, 'rgba(255,200,0,0.8)');
        grad.addColorStop(0.5, 'rgba(255,50,0,0.5)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fx, fy, 50, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'energy_lightning': {
      const bolts = Math.floor(3 + intensity * 3);
      for (let i = 0; i < bolts; i++) {
        const ang = Math.random() * Math.PI * 2;
        const maxDist = Math.min(width, height) * 0.6;
        const endX = cx + Math.cos(ang) * maxDist;
        const endY = cy + Math.sin(ang) * maxDist;
        drawLightningBolt(ctx, cx, cy, endX, endY, {
          color: '#fff',
          glowColor: '#0af',
          segments: 15,
          lineWidth: 2 + Math.random() * 3
        });
      }
      break;
    }
    case 'energy_ki_blast': {
      ctx.globalCompositeOperation = 'screen';
      const grad = ctx.createLinearGradient(0, cy - 50, 0, cy + 50);
      grad.addColorStop(0, 'rgba(0,255,255,0)');
      grad.addColorStop(0.5, 'rgba(200,255,255,1)');
      grad.addColorStop(1, 'rgba(0,255,255,0)');
      ctx.fillStyle = grad;
      ctx.shadowColor = '#0ff';
      ctx.shadowBlur = 20;
      ctx.fillRect(cx, cy - 50, width - cx, 100);
      ctx.beginPath();
      ctx.arc(cx, cy, 60, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
      break;
    }
    case 'energy_spiral': {
      ctx.strokeStyle = '#0af';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#00f';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let i = 0; i < 200 * intensity; i++) {
        const ang = i * 0.1;
        const rad = i * 0.5;
        const x = cx + Math.cos(ang) * rad;
        const y = cy + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      break;
    }
    
    case 'drama_vignette': {
      const grad = ctx.createRadialGradient(cx, cy, Math.min(width, height) * 0.4, cx, cy, Math.max(width, height) * 0.7);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, `rgba(0,0,0,${0.6 * intensity})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      break;
    }
    case 'drama_spotlight': {
      ctx.fillStyle = `rgba(0,0,0,${0.7 * intensity})`;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'destination-out';
      
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 200);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 200, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.beginPath();
      ctx.moveTo(cx - 100, 0);
      ctx.lineTo(cx + 100, 0);
      ctx.lineTo(cx + 150, cy);
      ctx.lineTo(cx - 150, cy);
      const coneGrad = ctx.createLinearGradient(0, 0, 0, cy);
      coneGrad.addColorStop(0, 'rgba(0,0,0,1)');
      coneGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = coneGrad;
      ctx.fill();
      
      break;
    }
    case 'drama_zoom_blur': {
      ctx.fillStyle = color;
      const lines = Math.floor(100 + intensity * 150);
      const maxRadius = Math.hypot(width, height);
      for (let i = 0; i < lines; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r1 = 100 + Math.random() * (maxRadius * 0.5);
        const r2 = r1 + 50 + Math.random() * 150;
        
        ctx.beginPath();
        ctx.globalAlpha = (Math.random() * 0.4 + 0.1) * intensity;
        ctx.lineWidth = Math.random() * 3 + 1;
        ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
        ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
        ctx.stroke();
      }
      break;
    }
  }

  ctx.restore();
}
