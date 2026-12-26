/* ============================================
   CHISPA COMICS — Smart Drawing Auto-Correct Engine
   Helps kids draw smoothly with mouse or touch:
   1. Stroke smoothing (removes hand jitter)
   2. Automatic shape snapping (wobbly circles -> clean ovals,
      shaky lines -> crisp lines/limbs, rectangles -> rounded boxes)
   3. Optional horizontal symmetry (Espejo)
   4. White comic-sticker halo on export so drawings pop on dark panels
   ============================================ */

export function smoothPoints(points, passes = 2) {
  if (!Array.isArray(points) || points.length < 3) return points || [];
  let current = points.map(p => ({ x: p.x, y: p.y }));
  for (let pass = 0; pass < passes; pass++) {
    const next = [current[0]];
    for (let i = 1; i < current.length - 1; i++) {
      next.push({
        x: (current[i - 1].x + current[i].x * 2 + current[i + 1].x) / 4,
        y: (current[i - 1].y + current[i].y * 2 + current[i + 1].y) / 4,
      });
    }
    next.push(current[current.length - 1]);
    current = next;
  }
  return current;
}

export function getStrokeMetrics(points) {
  if (!points || points.length < 2) {
    return { pathLen: 0, directDist: 0, minX: 0, maxX: 0, minY: 0, maxY: 0, width: 0, height: 0, cx: 0, cy: 0 };
  }
  let pathLen = 0;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
    if (i > 0) {
      pathLen += Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y);
    }
  }
  const first = points[0];
  const last = points[points.length - 1];
  const directDist = Math.hypot(last.x - first.x, last.y - first.y);
  const width = maxX - minX;
  const height = maxY - minY;
  return {
    pathLen,
    directDist,
    minX,
    maxX,
    minY,
    maxY,
    width,
    height,
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
  };
}

/**
 * Classifies a raw freehand stroke into a clean geometric primitive
 * when possible, or returns a silky smoothed curve otherwise.
 */
export function recognizeAndCorrectStroke(rawPoints) {
  if (!Array.isArray(rawPoints) || rawPoints.length < 2) {
    return { kind: 'dot', point: rawPoints?.[0] || { x: 0, y: 0 } };
  }

  const m = getStrokeMetrics(rawPoints);
  if (m.pathLen < 12) {
    return { kind: 'dot', point: rawPoints[0] };
  }

  const first = rawPoints[0];
  const last = rawPoints[rawPoints.length - 1];
  const diag = Math.hypot(m.width, m.height) || 1;
  const closeRatio = m.directDist / Math.max(diag, 1);

  // 1. Nearly Straight Line (e.g. arms, legs, sword, horizon)
  const straightness = m.directDist / m.pathLen;
  if (straightness >= 0.87 && m.pathLen >= 18) {
    return {
      kind: 'line',
      x1: first.x,
      y1: first.y,
      x2: last.x,
      y2: last.y,
    };
  }

  // 2. Closed Loop -> Snap to Clean Circle / Oval (e.g. head, torso, eyes)
  if (closeRatio <= 0.42 && m.width >= 16 && m.height >= 16 && m.pathLen > diag * 1.9) {
    const rx = m.width / 2;
    const ry = m.height / 2;
    // Check how well points fit an ellipse
    let fitSum = 0;
    for (const p of rawPoints) {
      const nx = (p.x - m.cx) / (rx || 1);
      const ny = (p.y - m.cy) / (ry || 1);
      const rDist = Math.hypot(nx, ny);
      fitSum += Math.abs(rDist - 1);
    }
    const avgErr = fitSum / rawPoints.length;

    if (avgErr <= 0.34) {
      // Snap near-circles to perfect circles
      const aspect = rx / (ry || 1);
      if (aspect >= 0.82 && aspect <= 1.22) {
        const avgR = (rx + ry) / 2;
        return { kind: 'ellipse', cx: m.cx, cy: m.cy, rx: avgR, ry: avgR };
      }
      return { kind: 'ellipse', cx: m.cx, cy: m.cy, rx, ry };
    }

    // Closed non-ellipse (boxy torso/shield/cape) -> clean rounded rect
    if (avgErr <= 0.55) {
      return {
        kind: 'roundedRect',
        x: m.minX,
        y: m.minY,
        w: m.width,
        h: m.height,
        r: Math.min(18, m.width * 0.22, m.height * 0.22),
      };
    }
  }

  // 3. Fallback: Silky Smoothed Quadratic Curve
  return {
    kind: 'curve',
    points: smoothPoints(rawPoints, 3),
  };
}

export function mirrorShapeHorizontally(shape, axisX) {
  if (!shape) return shape;
  switch (shape.kind) {
    case 'dot':
      return { kind: 'dot', point: { x: 2 * axisX - shape.point.x, y: shape.point.y } };
    case 'line':
      return {
        kind: 'line',
        x1: 2 * axisX - shape.x1,
        y1: shape.y1,
        x2: 2 * axisX - shape.x2,
        y2: shape.y2,
      };
    case 'ellipse':
      return { ...shape, cx: 2 * axisX - shape.cx };
    case 'roundedRect':
      return { ...shape, x: 2 * axisX - (shape.x + shape.w) };
    case 'curve':
      return {
        kind: 'curve',
        points: shape.points.map(p => ({ x: 2 * axisX - p.x, y: p.y })),
      };
    default:
      return shape;
  }
}

export function drawCorrectedShape(ctx, shape, color, lineWidth, isEraser = false) {
  if (!shape) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (isEraser) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.lineWidth = lineWidth * 1.8;
  } else {
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineWidth;
  }

  switch (shape.kind) {
    case 'dot':
      ctx.beginPath();
      ctx.arc(shape.point.x, shape.point.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'line':
      ctx.beginPath();
      ctx.moveTo(shape.x1, shape.y1);
      ctx.lineTo(shape.x2, shape.y2);
      ctx.stroke();
      break;
    case 'ellipse':
      ctx.beginPath();
      ctx.ellipse(shape.cx, shape.cy, shape.rx, shape.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'roundedRect':
      ctx.beginPath();
      ctx.roundRect(shape.x, shape.y, shape.w, shape.h, shape.r);
      ctx.stroke();
      break;
    case 'curve': {
      const pts = shape.points;
      if (pts.length < 2) break;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

/**
 * Exports a kid's freehand canvas with a crisp white sticker halo
 * around every stroke so dark drawings stay 100% visible on dark comic backgrounds!
 */
export function exportDrawingWithStickerHalo(sourceCanvas) {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d');

  // Create white silhouette mask
  const mask = document.createElement('canvas');
  mask.width = w;
  mask.height = h;
  const mCtx = mask.getContext('2d');
  mCtx.drawImage(sourceCanvas, 0, 0);
  mCtx.globalCompositeOperation = 'source-in';
  mCtx.fillStyle = '#ffffff';
  mCtx.fillRect(0, 0, w, h);

  // Draw crisp 6px white comic sticker halo around the drawing
  const r = 6;
  const steps = 12;
  for (let i = 0; i < steps; i++) {
    const ang = (Math.PI * 2 * i) / steps;
    ctx.drawImage(mask, Math.cos(ang) * r, Math.sin(ang) * r);
  }
  ctx.drawImage(sourceCanvas, 0, 0);
  return out.toDataURL('image/png');
}
