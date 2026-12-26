import test from 'node:test';
import assert from 'node:assert/strict';

// Minimal localStorage polyfill for Node test environment
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
  clear: () => store.clear(),
};

import { backpack } from '../src/services/character-backpack.js';
import { getDefaultPose, getPresetPoses, getClosestJoint, moveJoint, renderSkeleton } from '../src/services/skeletal-rig.js';
import { scalePose, renderCharacterOnPanel } from '../src/services/character-renderer.js';
import { recognizeAndCorrectStroke, mirrorShapeHorizontally } from '../src/services/smart-draw.js';

function createMockCtx() {
  const calls = [];
  const noop = () => {};
  return new Proxy({
    calls,
    createRadialGradient: () => ({ addColorStop: noop }),
    createLinearGradient: () => ({ addColorStop: noop }),
    measureText: (t) => ({ width: String(t).length * 8 }),
  }, {
    get(target, prop) {
      if (prop in target) return target[prop];
      return (...args) => {
        calls.push({ prop, args });
      };
    },
    set(target, prop, value) {
      target[prop] = value;
      return true;
    }
  });
}

test('backpack returns inclusive default heroes and villains with capes & weapons', () => {
  localStorage.clear();
  const defaults = backpack.getCharacters();
  assert.ok(defaults.length >= 4, 'Should have at least 4 default characters');
  assert.ok(defaults.some(c => c.role === 'hero'), 'Should include heroes');
  assert.ok(defaults.some(c => c.role === 'villain'), 'Should include villains');
  assert.ok(defaults.some(c => c.weapon && c.weapon !== 'none'), 'Should include characters with weapons');
  assert.ok(defaults.some(c => c.hasCape && c.capeColor), 'Should include characters with colored capes');
});

test('backpack saves modular rigged character with cape and weapon', () => {
  localStorage.clear();
  const saved = backpack.saveCharacter({
    name: 'Princesa Rayo',
    role: 'hero',
    hasCape: true,
    capeColor: '#ffd500',
    weapon: 'magic_wand',
    auraEffect: 'ki_golden',
  });
  assert.equal(saved.type, 'rig');
  assert.equal(saved.name, 'Princesa Rayo');
  assert.equal(saved.hasCape, true);
  assert.equal(saved.capeColor, '#ffd500');
  assert.equal(saved.weapon, 'magic_wand');

  const all = backpack.getCharacters();
  assert.equal(all[0].name, 'Princesa Rayo');
});

test('backpack saves custom hand-drawn character and deletes cleanly', () => {
  localStorage.clear();
  const fakePng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const saved = backpack.saveCharacter({
    type: 'drawing',
    name: 'Gato Volador',
    role: 'hero',
    drawingDataUrl: fakePng,
  });
  assert.equal(saved.type, 'drawing');
  assert.equal(saved.drawingDataUrl, fakePng);

  const beforeCount = backpack.getCharacters().length;
  backpack.deleteCharacter(saved.id);
  const afterCount = backpack.getCharacters().length;
  assert.equal(afterCount, beforeCount - 1);
});

test('skeletal-rig renders all weapons and colored capes without throwing', () => {
  const pose = getDefaultPose(200, 200, 1);
  const weapons = ['none', 'sword', 'laser_sword', 'magic_wand', 'shield', 'hammer', 'fire_orb', 'star_power'];
  for (const weapon of weapons) {
    const ctx = createMockCtx();
    assert.doesNotThrow(() => {
      renderSkeleton(ctx, pose, {
        hasCape: true,
        capeColor: '#ef4444',
        weapon,
        auraEffect: 'ki_golden',
      }, { showJoints: false });
    }, `Weapon "${weapon}" should render without throwing`);
    assert.ok(ctx.calls.length > 10, `Weapon "${weapon}" should emit canvas draw calls`);
  }
});

test('skeletal-rig joint picking, moving, and pose scaling work accurately', () => {
  const presets = getPresetPoses(200, 200, 1);
  assert.ok(presets.stand && presets.wave && presets.run && presets.kamehameha);

  const closest = getClosestJoint(presets.stand, presets.stand.head, 30);
  assert.equal(closest, 'head');

  const moved = moveJoint(presets.stand, 'head', 250, 100);
  assert.equal(moved.head.x, 250);
  assert.equal(moved.head.y, 100);

  const scaled = scalePose(presets.stand, 800, 600, 400, 300);
  assert.equal(scaled.head.x, presets.stand.head.x * 2);
  assert.equal(scaled.head.y, presets.stand.head.y * 2);
});

test('renderCharacterOnPanel supports both rigged and hand-drawn characters', () => {
  const ctx1 = createMockCtx();
  renderCharacterOnPanel(ctx1, backpack.getDefaults()[0], {
    slot: 'left',
    panelW: 400,
    panelH: 300,
    showJoints: false,
  });
  assert.ok(ctx1.calls.length > 10);

  const ctx2 = createMockCtx();
  const mockImg = { complete: true, naturalWidth: 200, naturalHeight: 200 };
  renderCharacterOnPanel(ctx2, {
    type: 'drawing',
    drawingDataUrl: 'data:image/png;base64,abc',
  }, {
    slot: 'right',
    panelW: 400,
    panelH: 300,
    flip: true,
    loadedImage: mockImg,
  });
  assert.ok(ctx2.calls.some(c => c.prop === 'drawImage'), 'Hand-drawn character should call drawImage');
  assert.ok(ctx2.calls.some(c => c.prop === 'scale'), 'Flipped hand-drawn character should call scale(-1, 1)');
});

test('smart-draw auto-corrects shaky lines, wobbly circles, and mirrors symmetrically', () => {
  // 1. Wobbly line -> snaps to crisp straight line
  const shakyLine = [];
  for (let i = 0; i <= 10; i++) {
    shakyLine.push({ x: 50 + i * 15, y: 100 + (i % 2 === 0 ? 3 : -3) });
  }
  const correctedLine = recognizeAndCorrectStroke(shakyLine);
  assert.equal(correctedLine.kind, 'line');

  // 2. Wobbly circle -> snaps to clean ellipse/circle
  const shakyCircle = [];
  for (let i = 0; i <= 24; i++) {
    const ang = (Math.PI * 2 * i) / 24;
    const jitter = (i % 2 === 0 ? 4 : -4);
    shakyCircle.push({ x: 200 + Math.cos(ang) * (50 + jitter), y: 150 + Math.sin(ang) * (50 - jitter) });
  }
  const correctedCircle = recognizeAndCorrectStroke(shakyCircle);
  assert.equal(correctedCircle.kind, 'ellipse');

  // 3. Symmetry mirror around x = 240
  const mirrored = mirrorShapeHorizontally(correctedCircle, 240);
  assert.equal(mirrored.kind, 'ellipse');
  assert.ok(Math.abs(mirrored.cx - (480 - correctedCircle.cx)) < 0.001);
});
