/* ============================================
   CHISPA CREATIVA — Character Backpack Service
   Unified storage for rigged characters with anime facial features & aura powers
   ============================================ */

import { getDefaultPose } from './skeletal-rig.js';

const STORAGE_KEY = 'chispa_character_backpack';

export const backpack = {
  getCharacters() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : this.getDefaults();
    } catch {
      return this.getDefaults();
    }
  },

  saveCharacter(char) {
    const chars = this.getCharacters();
    const newChar = {
      id: Date.now().toString(),
      name: char.name || 'Mi Personaje Anime',
      style: char.style || 'Anime 21st',
      skinColor: char.skinColor || '#ffdbac',
      shirtColor: char.shirtColor || '#3b82f6',
      pantsColor: char.pantsColor || '#1e293b',
      eyeStyle: char.eyeStyle || 'saiyan_cyan',
      eyeColor: char.eyeColor || '#00baff',
      mouthStyle: char.mouthStyle || 'grin_teeth',
      hairStyle: char.hairStyle || 'goku_saiyan',
      hairColor: char.hairColor || '#ffd500',
      auraEffect: char.auraEffect || 'ki_golden',
      pose: char.pose || getDefaultPose(300, 300),
      face: char.face || '💥',
      date: new Date().toLocaleDateString()
    };
    chars.unshift(newChar);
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
        name: 'Goku Super Saiyan',
        style: 'Dragon Ball Z',
        skinColor: '#ffdbac',
        shirtColor: '#f59e0b',
        pantsColor: '#1e3a8a',
        eyeStyle: 'saiyan_cyan',
        eyeColor: '#00e5ff',
        mouthStyle: 'grin_teeth',
        hairStyle: 'goku_saiyan',
        hairColor: '#ffd500',
        auraEffect: 'ki_golden',
        face: '💥',
        pose: getDefaultPose(300, 300),
      },
      {
        id: '2',
        name: 'Saitama One-Punch',
        style: 'One Punch Man',
        skinColor: '#ffdbac',
        shirtColor: '#ffd500',
        pantsColor: '#78350f',
        eyeStyle: 'saitama_derp',
        eyeColor: '#111111',
        mouthStyle: 'smile',
        hairStyle: 'saitama_bald',
        hairColor: '#ffffff',
        auraEffect: 'none',
        hasCape: true,
        face: '🦸‍♂️',
        pose: getDefaultPose(300, 300),
      },
      {
        id: '3',
        name: 'Yu-Gi-Oh! Héroe del Duelo',
        style: 'Yu-Gi-Oh!',
        skinColor: '#f1c27d',
        shirtColor: '#1e293b',
        pantsColor: '#000000',
        eyeStyle: 'anime',
        eyeColor: '#9c27b0',
        mouthStyle: 'smile',
        hairStyle: 'yugi_anime',
        hairColor: '#ffd500',
        auraEffect: 'ki_blue',
        face: '🎴',
        pose: getDefaultPose(300, 300),
      },
      {
        id: '4',
        name: 'Ninja Shinobi Naruto',
        style: 'Naruto',
        skinColor: '#ffdbac',
        shirtColor: '#f97316',
        pantsColor: '#1e3a8a',
        eyeStyle: 'sharingan_red',
        eyeColor: '#ff1744',
        mouthStyle: 'angry_grit',
        hairStyle: 'naruto_bandana',
        hairColor: '#ffd500',
        auraEffect: 'fire',
        face: '👁️',
        pose: getDefaultPose(300, 300),
      }
    ];
  }
};
