/* ============================================
   CHISPA CREATIVA — Character Backpack Service
   Stores both modular rigged characters (with capes & weapons)
   and freehand hand-drawn characters!
   ============================================ */

import { getDefaultPose } from './skeletal-rig.js';

const STORAGE_KEY = 'chispa_character_backpack';

export const backpack = {
  getCharacters() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return this.getDefaults();
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : this.getDefaults();
    } catch {
      return this.getDefaults();
    }
  },

  saveCharacter(char) {
    const chars = this.getCharacters();
    const isDrawing = char.type === 'drawing' && Boolean(char.drawingDataUrl);

    const newChar = {
      id: char.id || Date.now().toString(),
      type: isDrawing ? 'drawing' : 'rig',
      name: (char.name || 'Mi Personaje').trim(),
      role: char.role || 'hero', // 'hero' | 'villain'
      style: isDrawing ? 'Dibujo Propio' : (char.style || 'Personaje Armado'),
      drawingDataUrl: isDrawing ? char.drawingDataUrl : null,
      skinColor: char.skinColor || '#ffdbac',
      shirtColor: char.shirtColor || '#3b82f6',
      pantsColor: char.pantsColor || '#1e293b',
      eyeStyle: char.eyeStyle || 'anime',
      eyeColor: char.eyeColor || '#00baff',
      mouthStyle: char.mouthStyle || 'smile',
      hairStyle: char.hairStyle || 'anime_spiky',
      hairColor: char.hairColor || '#ffd500',
      auraEffect: char.auraEffect || 'none',
      hasCape: Boolean(char.hasCape),
      capeColor: char.capeColor || '#ef4444',
      weapon: char.weapon || 'none',
      pose: char.pose || getDefaultPose(200, 220, 0.9),
      iconId: char.iconId || (isDrawing ? 'brush' : (char.role === 'villain' ? 'mask' : 'hero')),
      face: char.face || (isDrawing ? '🎨' : '🦸'),
      date: new Date().toLocaleDateString()
    };

    const existingIdx = chars.findIndex(c => c.id === newChar.id);
    if (existingIdx >= 0) {
      chars[existingIdx] = newChar;
    } else {
      chars.unshift(newChar);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(chars));
    return newChar;
  },

  deleteCharacter(id) {
    let chars = this.getCharacters();
    chars = chars.filter(c => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chars));
  },

  getDefaults() {
    return [
      {
        id: '1',
        type: 'rig',
        role: 'hero',
        name: 'Luna Estrella',
        style: 'Heroína Mágica',
        skinColor: '#ffdbac',
        shirtColor: '#ec4899',
        pantsColor: '#701a75',
        eyeStyle: 'happy_star',
        eyeColor: '#9c27b0',
        mouthStyle: 'smile',
        hairStyle: 'coletas_rosa',
        hairColor: '#ff007f',
        auraEffect: 'ki_golden',
        hasCape: true,
        capeColor: '#ffd500',
        weapon: 'magic_wand',
        iconId: 'wand',
        face: '✨',
        pose: getDefaultPose(200, 220, 0.9),
      },
      {
        id: '2',
        type: 'rig',
        role: 'hero',
        name: 'Leo Rayo',
        style: 'Súper Héroe',
        skinColor: '#f1c27d',
        shirtColor: '#3b82f6',
        pantsColor: '#1e3a8a',
        eyeStyle: 'saiyan_cyan',
        eyeColor: '#00e5ff',
        mouthStyle: 'grin_teeth',
        hairStyle: 'goku_saiyan',
        hairColor: '#ffd500',
        auraEffect: 'ki_blue',
        hasCape: true,
        capeColor: '#ef4444',
        weapon: 'sword',
        iconId: 'bolt',
        face: '⚡',
        pose: getDefaultPose(200, 220, 0.9),
      },
      {
        id: '3',
        type: 'rig',
        role: 'villain',
        name: 'Sombra Oscura',
        style: 'Villano Ninja',
        skinColor: '#e0ac69',
        shirtColor: '#1e293b',
        pantsColor: '#000000',
        eyeStyle: 'sharingan_red',
        eyeColor: '#ff1744',
        mouthStyle: 'angry_grit',
        hairStyle: 'ninja_hood',
        hairColor: '#1b1c1c',
        auraEffect: 'fire',
        hasCape: true,
        capeColor: '#7e22ce',
        weapon: 'laser_sword',
        iconId: 'mask',
        face: '🥷',
        pose: getDefaultPose(200, 220, 0.9),
      },
      {
        id: '4',
        type: 'rig',
        role: 'villain',
        name: 'Rey Trueno',
        style: 'Villano Real',
        skinColor: '#ffdbac',
        shirtColor: '#ef4444',
        pantsColor: '#1e293b',
        eyeStyle: 'hero_mask',
        eyeColor: '#ffd500',
        mouthStyle: 'grin_teeth',
        hairStyle: 'corona_oro',
        hairColor: '#ff9800',
        auraEffect: 'cyber_purple',
        hasCape: true,
        capeColor: '#111827',
        weapon: 'hammer',
        iconId: 'crown',
        face: '👑',
        pose: getDefaultPose(200, 220, 0.9),
      }
    ];
  }
};
