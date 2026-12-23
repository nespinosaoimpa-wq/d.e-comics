/**
 * @fileoverview Motor de fondos procedimentales manga/cómic para Chispa Creativa
 * @description Genera fondos de estilo cómic y manga utilizando la API Canvas 2D.
 */

/**
 * Lista de fondos de manga disponibles.
 * @type {Array<{id: string, label: string, category: string}>}
 */
export const MANGA_BACKGROUNDS = [
  { id: 'city_destruction', label: 'Ciudad Destruida', category: 'city' },
  { id: 'city_night', label: 'Ciudad de Noche', category: 'city' },
  { id: 'city_sunset', label: 'Atardecer Épico', category: 'city' },
  { id: 'battle_arena', label: 'Arena de Batalla', category: 'battle' },
  { id: 'battle_explosion', label: 'Explosión de Impacto', category: 'battle' },
  { id: 'space_cosmic', label: 'Espacio Cósmico', category: 'nature' },
  { id: 'forest_dark', label: 'Bosque Misterioso', category: 'nature' },
  { id: 'volcano_lair', label: 'Volcán de Villano', category: 'nature' },
  { id: 'speed_radial', label: 'Líneas de Velocidad', category: 'abstract' },
  { id: 'impact_burst', label: 'Estallido de Impacto', category: 'abstract' },
  { id: 'crosshatch_dark', label: 'Sombras de Cómic', category: 'atmosphere' },
  { id: 'halftone_gradient', label: 'Puntos de Cómic', category: 'atmosphere' },
  { id: 'storm_sky', label: 'Cielo Tormentoso', category: 'atmosphere' },
  { id: 'ocean_dramatic', label: 'Océano Dramático', category: 'nature' },
  { id: 'dojo_interior', label: 'Dojo Tradicional', category: 'city' }
];

/**
 * Renderiza líneas de velocidad radiales (efecto de concentración manga)
 * @param {CanvasRenderingContext2D} ctx - Contexto del canvas
 * @param {number} w - Ancho del canvas
 * @param {number} h - Alto del canvas
 * @param {number} cx - Coordenada X del centro (punto focal)
 * @param {number} cy - Coordenada Y del centro (punto focal)
 * @param {Object} options - Opciones de configuración
 */
export function renderSpeedLines(ctx, w, h, cx, cy, options = {}) {
  const {
    count = 120,
    color = '#000000',
    thickness = 2,
    gap = 80,
    noise = 40
  } = options;

  ctx.save();
  ctx.fillStyle = color;
  const maxRadius = Math.max(w, h) * 1.5;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    // Variación aleatoria para que se vea más orgánico
    const currentGap = gap + Math.random() * noise;
    const currentThickness = thickness * (0.5 + Math.random());

    ctx.beginPath();
    // Punto inicial cerca del centro
    const startX = cx + Math.cos(angle) * currentGap;
    const startY = cy + Math.sin(angle) * currentGap;
    
    // Punto final fuera del canvas
    const endX = cx + Math.cos(angle) * maxRadius;
    const endY = cy + Math.sin(angle) * maxRadius;

    // Crear un triángulo alargado para la línea de velocidad
    const angleOffset = currentThickness / maxRadius;
    
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.lineTo(
      cx + Math.cos(angle + angleOffset) * maxRadius,
      cy + Math.sin(angle + angleOffset) * maxRadius
    );
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Renderiza un fondo manga procedural específico.
 * @param {CanvasRenderingContext2D} ctx - Contexto del canvas
 * @param {number} width - Ancho del canvas
 * @param {number} height - Alto del canvas
 * @param {string} backgroundId - ID del fondo a renderizar
 */
export function renderMangaBackground(ctx, width, height, backgroundId) {
  // Limpiar el canvas
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  
  // Usamos una semilla simple basada en el tamaño para mantener cierta consistencia
  // en los elementos aleatorios en el mismo tamaño de canvas.
  let seed = 1;
  const random = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };

  switch (backgroundId) {
    case 'city_destruction': {
      // Cielo oscuro dramático
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#1a0505');
      skyGrad.addColorStop(1, '#4a1515');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Humo / nubes de fondo
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = `rgba(30, 10, 10, ${0.1 + random() * 0.2})`;
        ctx.beginPath();
        ctx.arc(random() * width, height * 0.5 + random() * height * 0.5, 100 + random() * 150, 0, Math.PI * 2);
        ctx.fill();
      }

      // Edificios destruidos
      ctx.fillStyle = '#0a0a0a';
      let x = 0;
      while (x < width) {
        const w = 40 + random() * 80;
        const hBase = height * 0.3 + random() * height * 0.5;
        
        ctx.beginPath();
        ctx.moveTo(x, height);
        ctx.lineTo(x, height - hBase);
        
        // Techo destruido (bordes irregulares)
        let cx = x;
        while (cx < x + w) {
          cx += random() * 10 + 5;
          const drop = random() * 40;
          ctx.lineTo(Math.min(cx, x + w), height - hBase + drop);
        }
        
        ctx.lineTo(x + w, height);
        ctx.fill();

        // Escombros
        for (let d = 0; d < 5; d++) {
          ctx.fillRect(x + random() * w, height - hBase - 20 - random() * 100, 2 + random() * 4, 2 + random() * 4);
        }
        x += w + random() * 20;
      }
      break;
    }

    case 'city_night': {
      // Cielo nocturno
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#02001c');
      sky.addColorStop(1, '#1a1040');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Luna
      ctx.fillStyle = '#fce5cd';
      ctx.beginPath();
      ctx.arc(width * 0.8, height * 0.2, 50, 0, Math.PI * 2);
      ctx.fill();

      // Estrellas
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 50; i++) {
        ctx.fillRect(random() * width, random() * (height * 0.6), random() * 2 + 1, random() * 2 + 1);
      }

      // Edificios con ventanas
      let x = 0;
      while (x < width) {
        const w = 50 + random() * 60;
        const hBase = height * 0.4 + random() * height * 0.4;
        
        ctx.fillStyle = '#050510';
        ctx.fillRect(x, height - hBase, w, hBase);
        
        // Ventanas iluminadas
        ctx.fillStyle = '#ffeba3';
        for (let wy = height - hBase + 20; wy < height - 20; wy += 25) {
          for (let wx = x + 10; wx < x + w - 15; wx += 20) {
            if (random() > 0.6) {
              ctx.fillRect(wx, wy, 10, 15);
            }
          }
        }
        x += w + 5;
      }
      break;
    }

    case 'city_sunset': {
      // Atardecer
      const sunset = ctx.createLinearGradient(0, 0, 0, height);
      sunset.addColorStop(0, '#2b1055');
      sunset.addColorStop(0.3, '#75225b');
      sunset.addColorStop(0.6, '#d44e4e');
      sunset.addColorStop(1, '#f9a826');
      ctx.fillStyle = sunset;
      ctx.fillRect(0, 0, width, height);

      // Sol
      ctx.fillStyle = 'rgba(255, 235, 100, 0.9)';
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.6, 120, 0, Math.PI * 2);
      ctx.fill();

      // Nubes rasantes
      ctx.fillStyle = 'rgba(43, 16, 85, 0.4)';
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(random() * width - 100, height * 0.4 + random() * height * 0.2, 200 + random() * 200, 10 + random() * 15);
      }

      // Siluetas de edificios
      ctx.fillStyle = '#100515';
      let x = 0;
      while (x < width) {
        const w = 40 + random() * 50;
        const hBase = height * 0.2 + random() * height * 0.3;
        ctx.fillRect(x, height - hBase, w, hBase);
        // Antenas
        if (random() > 0.7) {
          ctx.fillRect(x + w / 2, height - hBase - 30, 2, 30);
        }
        x += w;
      }
      break;
    }

    case 'battle_arena': {
      // Fondo radial
      const bgGrad = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width);
      bgGrad.addColorStop(0, '#e0d6c8');
      bgGrad.addColorStop(1, '#594a38');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Líneas de perspectiva (suelo)
      ctx.strokeStyle = 'rgba(0,0,0,0.1)';
      ctx.lineWidth = 2;
      const cy = height * 0.3;
      for (let i = -10; i <= 10; i++) {
        ctx.beginPath();
        ctx.moveTo(width / 2, cy);
        ctx.lineTo(width / 2 + i * 150, height);
        ctx.stroke();
      }
      
      // Anillos del torneo
      ctx.scale(1, 0.3);
      ctx.beginPath();
      ctx.arc(width / 2, height * 2.2, width * 0.6, 0, Math.PI * 2);
      ctx.strokeStyle = '#c4b5a1';
      ctx.lineWidth = 15;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(width / 2, height * 2.2, width * 0.4, 0, Math.PI * 2);
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      // Focos de luz
      const light = ctx.createLinearGradient(0, 0, 0, height);
      light.addColorStop(0, 'rgba(255,255,255,0.3)');
      light.addColorStop(1, 'rgba(255,255,255,0)');
      
      ctx.fillStyle = light;
      ctx.beginPath();
      ctx.moveTo(width * 0.2, 0);
      ctx.lineTo(width * 0.4, 0);
      ctx.lineTo(width * 0.6, height);
      ctx.lineTo(width * 0.1, height);
      ctx.fill();

      // Polvo
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      for (let i = 0; i < 40; i++) {
        ctx.beginPath();
        ctx.arc(random() * width, height * 0.7 + random() * height * 0.3, 5 + random() * 20, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'battle_explosion': {
      const cx = width / 2;
      const cy = height / 2;
      
      // Destello central
      const radial = ctx.createRadialGradient(cx, cy, 0, cx, cy, width * 0.8);
      radial.addColorStop(0, '#ffffff');
      radial.addColorStop(0.1, '#fff5cc');
      radial.addColorStop(0.3, '#ffaa00');
      radial.addColorStop(0.6, '#cc0000');
      radial.addColorStop(1, '#110000');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Rayos de explosión
      ctx.fillStyle = 'rgba(255, 255, 200, 0.4)';
      const rays = 30;
      for (let i = 0; i < rays; i++) {
        const angle = (Math.PI * 2 * i) / rays + random() * 0.2;
        const length = width * 0.5 + random() * width * 0.5;
        const thickness = 20 + random() * 40;
        
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle - 0.05) * length, cy + Math.sin(angle - 0.05) * length);
        ctx.lineTo(cx + Math.cos(angle + 0.05) * length, cy + Math.sin(angle + 0.05) * length);
        ctx.fill();
      }

      // Anillos de onda expansiva
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.arc(cx, cy, width * 0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, cy, width * 0.4, 0, Math.PI * 2);
      ctx.stroke();

      // Escombros oscuros volando
      ctx.fillStyle = '#220000';
      for (let i = 0; i < 50; i++) {
        const angle = random() * Math.PI * 2;
        const dist = width * 0.1 + random() * width * 0.6;
        const size = 5 + random() * 15;
        const dx = cx + Math.cos(angle) * dist;
        const dy = cy + Math.sin(angle) * dist;
        
        ctx.save();
        ctx.translate(dx, dy);
        ctx.rotate(random() * Math.PI);
        ctx.fillRect(-size/2, -size/2, size, size);
        ctx.restore();
      }
      break;
    }

    case 'space_cosmic': {
      // Fondo oscuro azul
      const space = ctx.createLinearGradient(0, 0, width, height);
      space.addColorStop(0, '#050a1f');
      space.addColorStop(1, '#000000');
      ctx.fillStyle = space;
      ctx.fillRect(0, 0, width, height);

      // Nebulosas
      const drawNebula = (nx, ny, r, color1, color2) => {
        const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, r);
        grad.addColorStop(0, color1);
        grad.addColorStop(1, color2);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fill();
      };

      drawNebula(width * 0.3, height * 0.3, width * 0.4, 'rgba(100, 50, 200, 0.3)', 'rgba(0,0,0,0)');
      drawNebula(width * 0.8, height * 0.7, width * 0.5, 'rgba(50, 150, 200, 0.2)', 'rgba(0,0,0,0)');
      drawNebula(width * 0.5, height * 0.5, width * 0.3, 'rgba(200, 50, 100, 0.2)', 'rgba(0,0,0,0)');

      // Estrellas
      for (let i = 0; i < 200; i++) {
        ctx.fillStyle = random() > 0.9 ? '#ffebaa' : '#ffffff';
        const size = random() > 0.8 ? 2 + random() * 2 : random() * 1.5;
        ctx.beginPath();
        ctx.arc(random() * width, random() * height, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Planeta en silueta
      const planetGrad = ctx.createRadialGradient(width * 0.8, height * 0.2, 0, width * 0.8, height * 0.2, 120);
      planetGrad.addColorStop(0, '#ffffff');
      planetGrad.addColorStop(0.1, '#112244');
      planetGrad.addColorStop(1, '#000000');
      ctx.fillStyle = planetGrad;
      ctx.beginPath();
      ctx.arc(width * 0.8, height * 0.2, 100, 0, Math.PI * 2);
      ctx.fill();
      
      // Anillos del planeta
      ctx.strokeStyle = 'rgba(200, 220, 255, 0.4)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.ellipse(width * 0.8, height * 0.2, 180, 40, Math.PI / 6, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'forest_dark': {
      // Gradiente del bosque
      const forestGrad = ctx.createLinearGradient(0, 0, 0, height);
      forestGrad.addColorStop(0, '#001a0d');
      forestGrad.addColorStop(0.5, '#00331a');
      forestGrad.addColorStop(1, '#000a05');
      ctx.fillStyle = forestGrad;
      ctx.fillRect(0, 0, width, height);

      // Rayos de luz divinos / misteriosos
      const light = ctx.createLinearGradient(0, 0, width, height);
      light.addColorStop(0, 'rgba(150, 255, 180, 0.15)');
      light.addColorStop(1, 'rgba(0,0,0,0)');
      
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = light;
        ctx.beginPath();
        const startX = width * 0.2 + random() * width * 0.5;
        ctx.moveTo(startX, 0);
        ctx.lineTo(startX + 100, 0);
        ctx.lineTo(startX + 400, height);
        ctx.lineTo(startX + 100, height);
        ctx.fill();
      }

      // Árboles (troncos)
      ctx.fillStyle = '#000804';
      for (let i = 0; i < 15; i++) {
        const x = random() * width;
        const w = 20 + random() * 80;
        ctx.beginPath();
        ctx.moveTo(x, height);
        ctx.lineTo(x + 10 + random() * 10, 0);
        ctx.lineTo(x + w, 0);
        ctx.lineTo(x + w - 10 + random() * 10, height);
        ctx.fill();
        
        // Ramas
        if (random() > 0.5) {
          ctx.beginPath();
          ctx.moveTo(x + w/2, height * 0.5);
          ctx.lineTo(x + w/2 + (random() > 0.5 ? 100 : -100), height * 0.3);
          ctx.lineWidth = 10 + random() * 20;
          ctx.strokeStyle = '#000804';
          ctx.stroke();
        }
      }

      // Dosel arbóreo arriba (hojas oscuras)
      ctx.fillStyle = '#000502';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let x = 0; x <= width; x += 50) {
        ctx.lineTo(x, 50 + random() * 150);
      }
      ctx.lineTo(width, 0);
      ctx.fill();
      
      // Luciérnagas / partículas místicas
      ctx.fillStyle = '#aaffaa';
      for (let i = 0; i < 40; i++) {
        ctx.beginPath();
        ctx.arc(random() * width, height * 0.5 + random() * height * 0.5, 1 + random() * 2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'volcano_lair': {
      // Cielo ardiente
      const sky = ctx.createLinearGradient(0, 0, 0, height * 0.6);
      sky.addColorStop(0, '#550000');
      sky.addColorStop(0.5, '#cc2200');
      sky.addColorStop(1, '#ffaa00');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Montañas lejanas
      ctx.fillStyle = '#220000';
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 60) {
        ctx.lineTo(x, height * 0.6 + random() * 100);
      }
      ctx.lineTo(width, height);
      ctx.fill();

      // Volcán principal
      ctx.fillStyle = '#110000';
      ctx.beginPath();
      ctx.moveTo(width * 0.1, height);
      ctx.lineTo(width * 0.35, height * 0.4); // Cima izq
      ctx.lineTo(width * 0.65, height * 0.4); // Cima der
      ctx.lineTo(width * 0.9, height);
      ctx.fill();

      // Lava saliendo del cráter
      const lava = ctx.createLinearGradient(0, height * 0.4, 0, height);
      lava.addColorStop(0, '#ffffff');
      lava.addColorStop(0.1, '#ffee00');
      lava.addColorStop(0.5, '#ff3300');
      ctx.fillStyle = lava;
      
      ctx.beginPath();
      ctx.moveTo(width * 0.4, height * 0.4);
      ctx.lineTo(width * 0.45, height * 0.7);
      ctx.lineTo(width * 0.5, height * 0.9);
      ctx.lineTo(width * 0.55, height * 0.6);
      ctx.lineTo(width * 0.6, height * 0.4);
      ctx.fill();

      // Humo espeso
      ctx.fillStyle = 'rgba(20, 5, 5, 0.7)';
      for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        ctx.arc(width * 0.5 + (random() - 0.5) * 200, height * 0.3 - random() * 300, 50 + random() * 100, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Chispas
      ctx.fillStyle = '#ffff55';
      for (let i = 0; i < 60; i++) {
        const sx = width * 0.3 + random() * width * 0.4;
        const sy = height * 0.1 + random() * height * 0.5;
        ctx.fillRect(sx, sy, 3, 3);
      }
      break;
    }

    case 'speed_radial': {
      // Fondo blanco puro manga
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Líneas dramáticas negras
      renderSpeedLines(ctx, width, height, width / 2, height / 2, {
        count: 180,
        color: '#000000',
        thickness: 3,
        gap: Math.min(width, height) * 0.15,
        noise: 100
      });
      break;
    }

    case 'impact_burst': {
      // Fondo de alto contraste
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxRadius = Math.max(width, height);

      // Estallido blanco
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      const points = 40;
      for (let i = 0; i <= points; i++) {
        const angle = (Math.PI * 2 * i) / points;
        // Picos largos y cortos
        const r = (i % 2 === 0) ? maxRadius * 0.8 : maxRadius * 0.3 + random() * maxRadius * 0.2;
        ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
      }
      ctx.closePath();
      ctx.fill();

      // Líneas de velocidad secundarias desde el centro
      renderSpeedLines(ctx, width, height, cx, cy, {
        count: 60,
        color: '#000000',
        thickness: 2,
        gap: 0,
        noise: 0
      });
      break;
    }

    case 'crosshatch_dark': {
      // Gradiente oscuro
      const bg = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width);
      bg.addColorStop(0, '#555555');
      bg.addColorStop(1, '#000000');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Patrón de achurado (trama)
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      const step = 15;
      
      // Diagonal 1
      for (let i = -height; i < width + height; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - height, height);
        ctx.stroke();
      }
      
      // Diagonal 2 (solo en los bordes para oscurecer)
      for (let i = -height; i < width + height; i += step * 1.5) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + height, height);
        ctx.stroke();
      }
      break;
    }

    case 'halftone_gradient': {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#000000';
      const gridSize = 20;
      
      for (let y = 0; y < height; y += gridSize) {
        for (let x = 0; x < width; x += gridSize) {
          // El tamaño del punto depende de la distancia al borde superior izquierdo
          const factor = (x / width + y / height) / 2;
          const radius = factor * (gridSize / 2 * 0.9);
          
          if (radius > 0.5) {
            ctx.beginPath();
            ctx.arc(x + gridSize/2, y + gridSize/2, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      break;
    }

    case 'storm_sky': {
      // Cielo nublado oscuro
      const stormGrad = ctx.createLinearGradient(0, 0, 0, height);
      stormGrad.addColorStop(0, '#111115');
      stormGrad.addColorStop(0.5, '#2c303a');
      stormGrad.addColorStop(1, '#11151a');
      ctx.fillStyle = stormGrad;
      ctx.fillRect(0, 0, width, height);

      // Nubes oscuras superpuestas
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      for (let i = 0; i < 10; i++) {
        ctx.beginPath();
        ctx.ellipse(random() * width, random() * height * 0.5, 200 + random() * 200, 50 + random() * 50, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Relámpago
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      let lx = width * 0.4 + random() * width * 0.2;
      let ly = 0;
      ctx.moveTo(lx, ly);
      
      while (ly < height * 0.8) {
        lx += (random() - 0.5) * 100;
        ly += 50 + random() * 50;
        ctx.lineTo(lx, ly);
      }
      ctx.stroke();
      
      // Resplandor del relámpago
      ctx.strokeStyle = 'rgba(200, 220, 255, 0.4)';
      ctx.lineWidth = 15;
      ctx.stroke();

      // Lluvia inclinada
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 200; i++) {
        const rx = random() * width * 1.5;
        const ry = random() * height;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 30, ry + 100);
        ctx.stroke();
      }
      break;
    }

    case 'ocean_dramatic': {
      // Cielo
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.4);
      skyGrad.addColorStop(0, '#0a1520');
      skyGrad.addColorStop(1, '#1f354d');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height * 0.4);

      // Océano profundo
      const oceanGrad = ctx.createLinearGradient(0, height * 0.4, 0, height);
      oceanGrad.addColorStop(0, '#001a33');
      oceanGrad.addColorStop(1, '#000a14');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, height * 0.4, width, height * 0.6);

      // Olas estilizadas (estilo manga/ukiyo-e dramático)
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      
      for (let y = height * 0.45; y < height; y += 40 + (y - height * 0.4) * 0.1) {
        ctx.beginPath();
        let phase = random() * Math.PI * 2;
        ctx.moveTo(0, y);
        for (let x = 0; x <= width; x += 20) {
          // Curvas de olas
          const waveHeight = 10 + (y - height * 0.4) * 0.05;
          ctx.lineTo(x, y + Math.sin(x * 0.05 + phase) * waveHeight);
        }
        ctx.stroke();
        
        // Espuma de olas en los picos
        ctx.fillStyle = '#ffffff';
        for (let x = 10; x < width; x += 80) {
          if (random() > 0.4) {
            ctx.beginPath();
            ctx.arc(x, y - 5, 2 + random() * 4, 0, Math.PI * 2);
            ctx.fill();
            // Gotas esparcidas
            ctx.fillRect(x - 10 + random() * 20, y - 15 - random() * 10, 2, 2);
          }
        }
      }
      break;
    }

    case 'dojo_interior': {
      // Paredes traseras
      ctx.fillStyle = '#dfd3b6';
      ctx.fillRect(0, 0, width, height * 0.5);
      
      // Vigas de madera
      ctx.fillStyle = '#3a2511';
      ctx.fillRect(0, height * 0.5 - 20, width, 20); // Zócalo
      ctx.fillRect(width * 0.2, 0, 20, height * 0.5); // Columna 1
      ctx.fillRect(width * 0.8, 0, 20, height * 0.5); // Columna 2
      ctx.fillRect(0, 0, width, 20); // Viga superior

      // Pergamino colgante (Kakemono)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(width * 0.4, 40, width * 0.2, height * 0.4 - 40);
      ctx.fillStyle = '#8b0000';
      ctx.fillRect(width * 0.4, 40, width * 0.2, 10);
      ctx.fillRect(width * 0.4, height * 0.4 - 10, width * 0.2, 10);
      // Símbolo kanji abstracto en el pergamino
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 5;
      ctx.beginPath();
      const kx = width * 0.5;
      const ky = height * 0.25;
      ctx.moveTo(kx - 30, ky - 30);
      ctx.lineTo(kx + 30, ky - 30);
      ctx.moveTo(kx, ky - 30);
      ctx.lineTo(kx, ky + 40);
      ctx.moveTo(kx - 40, ky + 10);
      ctx.lineTo(kx + 40, ky + 10);
      ctx.stroke();

      // Suelo de tatami/madera (perspectiva)
      ctx.fillStyle = '#c7b07c';
      ctx.fillRect(0, height * 0.5, width, height * 0.5);
      
      ctx.strokeStyle = '#8c7644';
      ctx.lineWidth = 2;
      const originX = width / 2;
      const originY = height * 0.1; // Punto de fuga artificial
      
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath();
        ctx.moveTo(width / 2 + i * 40, height * 0.5);
        
        // Calcular intersección en la parte inferior de la pantalla
        const dx = (width / 2 + i * 40) - originX;
        const dy = (height * 0.5) - originY;
        const scale = (height - originY) / dy;
        
        ctx.lineTo(originX + dx * scale, height);
        ctx.stroke();
      }
      
      // Líneas horizontales del suelo
      for (let y = height * 0.55; y < height; y += (y - height * 0.4) * 0.2) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      break;
    }

    default:
      // Fondo por defecto (blanco) si no coincide
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      break;
  }

  ctx.restore();
}
