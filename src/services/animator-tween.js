/* ============================================
   CHISPA CREATIVA — Keyframe & Auto-Tween Engine
   Interpolates skeletal poses at 30 FPS for kid animations
   ============================================ */

import { getPresetPoses, getDefaultPose } from './skeletal-rig.js';

// Smooth Hermite easing for ultra-natural motion
function easeInOut(t) {
  return t * t * (3 - 2 * t);
}

// Lerp between two single poses poseA and poseB
export function interpolatePose(poseA, poseB, t) {
  if (!poseA) return poseB;
  if (!poseB) return poseA;

  const smoothT = easeInOut(Math.max(0, Math.min(1, t)));
  const result = {};

  const keys = Object.keys(poseA);
  keys.forEach(k => {
    const ptA = poseA[k];
    const ptB = poseB[k] || ptA;

    result[k] = {
      x: ptA.x + (ptB.x - ptA.x) * smoothT,
      y: ptA.y + (ptB.y - ptA.y) * smoothT,
    };
  });

  return result;
}

// Interpolate across an array of keyframes [pose0, pose1, pose2, ...]
export function getInterpolatedPoseAtTime(keyframes, globalProgress) {
  if (!keyframes || keyframes.length === 0) return null;
  if (keyframes.length === 1) return keyframes[0];

  const count = keyframes.length;
  // Loop progress modulo 1
  const normProgress = ((globalProgress % 1) + 1) % 1;
  const totalSegments = count; // looping sequence
  const totalTime = normProgress * totalSegments;

  const indexA = Math.floor(totalTime) % count;
  const indexB = (indexA + 1) % count;
  const localT = totalTime - Math.floor(totalTime);

  return interpolatePose(keyframes[indexA], keyframes[indexB], localT);
}

// Motion Presets (Generates Keyframe Sequences Automatically)
export function getMotionSequencePresets(cx = 300, cy = 300, scale = 1) {
  const presets = getPresetPoses(cx, cy, scale);

  return {
    caminar: [
      presets.stand,
      presets.run,
      presets.stand,
      {
        ...presets.run,
        lHand: presets.run.rHand,
        rHand: presets.run.lHand,
        lFoot: presets.run.rFoot,
        rFoot: presets.run.lFoot,
      }
    ],
    saltar: [
      presets.stand,
      presets.ninja, // crouch
      presets.jump,  // peak air
      presets.ninja, // land
      presets.stand
    ],
    saludar: [
      presets.stand,
      presets.wave,
      { ...presets.wave, rHand: { x: presets.wave.rHand.x - 30, y: presets.wave.rHand.y } },
      presets.wave,
      presets.stand
    ],
    baile: [
      presets.dance,
      { ...presets.dance, pelvis: { x: cx + 20, y: cy + 10 } },
      presets.jump,
      { ...presets.dance, pelvis: { x: cx - 20, y: cy + 10 } }
    ],
    ninja: [
      presets.stand,
      presets.ninja,
      presets.run,
      presets.jump,
      presets.stand
    ]
  };
}
