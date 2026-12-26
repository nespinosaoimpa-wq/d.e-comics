/* ============================================
   CHISPA CREATIVA — Modern Vector SVG Icon Kit
   Replaces dated Windows system emojis with crisp,
   colorful duotone/gradient vector icons (zero □ glyphs!)
   ============================================ */

const ICONS = {
  sparkle: `<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" fill="currentColor" opacity="0.22"/><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  hero: `<circle cx="12" cy="8" r="4" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2"/><path d="M5 20c0-3.8 3.1-6 7-6s7 2.2 7 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8.5 7.5h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  villain: `<path d="M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 11l2 1.5L9 13m6-2l-2 1.5 2 .5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  comic: `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13z" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="2"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13z" stroke="currentColor" stroke-width="2"/><path d="M7 8h2.5M7 12h2.5M14.5 8H17M14.5 12H17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
  puzzle: `<path d="M9 3h6v3a2 2 0 1 0 0 4v3h3a2 2 0 1 1 0 4h-3v4H9v-4H6a2 2 0 1 1 0-4h3V3z" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  brush: `<path d="M18.5 3.5a2.1 2.1 0 0 1 3 3L11 17l-4 1 1-4L18.5 3.5z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M4 20h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  eraser: `<path d="M16 4l5 5-9 9H6l-3-3 13-11z" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 18h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  palette: `<path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a2 2 0 0 1 0-4h4a4 4 0 0 0 4-4c0-2.8-4-5-9-5z" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="2"/><circle cx="7.5" cy="11.5" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/>`,
  cape: `<path d="M7 4l5 2 5-2 3 16H4L7 4z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 4.8L12 9l3-4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  sword: `<path d="M19 3l2 2-10 10-3 1 1-3L19 3z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 13l4 4M4 20l4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  wand: `<path d="M15 4l1 2.5L18.5 7.5 16 8.5 15 11l-1-2.5-2.5-1 2.5-1L15 4z" fill="currentColor"/><path d="M4 20L14 10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  shield: `<path d="M12 3l7 3v5c0 4.8-3 8.2-7 10-4-1.8-7-5.2-7-10V6l7-3z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  hammer: `<path d="M14 4l6 6-3 3-6-6 3-3z" fill="currentColor" opacity="0.25" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 11L4 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,
  bolt: `<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  fire: `<path d="M12 2c2.5 3.5 6 6.2 6 11a6 6 0 1 1-12 0c0-2.8 1.5-5.3 3-7 0 2 1.2 3 2.5 3C11.5 6.5 11 4.2 12 2z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  star: `<path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  crown: `<path d="M3 17l2-9 4.5 4L12 6l2.5 6L19 8l2 9H3z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  mask: `<path d="M3 11c2-3 5-4 9-4s7 1 9 4c-1 4-4 6-6.5 5.5L12 15l-2.5 1.5C7 17 4 15 3 11z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="8.5" cy="11.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="11.5" r="1.2" fill="currentColor"/>`,
  eye: `<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" fill="currentColor" opacity="0.16" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/>`,
  smile: `<circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.16" stroke="currentColor" stroke-width="2"/><path d="M8.5 14.5c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="10" r="1.1" fill="currentColor"/><circle cx="15" cy="10" r="1.1" fill="currentColor"/>`,
  chat: `<path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-5l-4.5 4v-4H7a3 3 0 0 1-3-3V6z" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  cloud: `<path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 8.5 3.8 3.8 0 0 0 7 18z" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  shout: `<path d="M12 2l2.2 4.3 4.8-1.5-1.3 4.7L22 12l-4.3 2.5 1.3 4.7-4.8-1.5L12 22l-2.2-4.3-4.8 1.5 1.3-4.7L2 12l4.3-2.5L5 4.8l4.8 1.5L12 2z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`,
  save: `<path d="M5 4h11l3 3v13H5V4z" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 4v5h7V4M8 20v-6h8v6" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  download: `<path d="M12 4v11m0 0l-4-4m4 4l4-4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  undo: `<path d="M9 7H4v5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 12a8 8 0 1 1 2.3 5.7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  trash: `<path d="M5 7h14l-1 13H6L5 7z" fill="currentColor" opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 7h18M9 7V4h6v3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  copy: `<rect x="8" y="8" width="11" height="12" rx="2.5" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="2"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  plus: `<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,
  flip: `<path d="M7 8l-4 4 4 4M17 8l4 4-4 4M3 12h18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  backpack: `<rect x="5" y="7" width="14" height="14" rx="4" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2M8 13h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  image: `<rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" opacity="0.16" stroke="currentColor" stroke-width="2"/><circle cx="8.5" cy="9.5" r="1.5" fill="currentColor"/><path d="M21 16l-5-5-4 4-2.5-2.5L3 19" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  rain: `<path d="M6 14h12a3.5 3.5 0 0 0 .5-7A5 5 0 0 0 8.5 6 3.5 3.5 0 0 0 6 14z" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="2"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  guide: `<circle cx="12" cy="7" r="3" stroke="currentColor" stroke-width="2" stroke-dasharray="2 2"/><path d="M6 20c0-3.5 2.7-6 6-6s6 2.5 6 6" stroke="currentColor" stroke-width="2" stroke-dasharray="2 2" stroke-linecap="round"/>`,
  none: `<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2"/><path d="M6.5 6.5l11 11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  arrowLeft: `<path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
  arrowRight: `<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
  close: `<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,
  play: `<path d="M7 5l12 7-12 7V5z" fill="currentColor" opacity="0.25" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
  mic: `<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  layers: `<path d="M12 3l9 5-9 5-9-5 9-5z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 13l9 5 9-5M3 17l9 5 9-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  expand: `<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
};

export function svgIcon(name, size = 20, extraClass = '') {
  const path = ICONS[name] || ICONS.sparkle;
  return `<svg class="ui-svg ${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${path}</svg>`;
}

export function iconBadge(name, color = '#4f46e5', bg = '#eef2ff', size = 40, iconSize = 22) {
  return `<span class="ui-icon-badge" style="width:${size}px;height:${size}px;background:${bg};color:${color}">${svgIcon(name, iconSize)}</span>`;
}

export function getCharAvatarIcon(char) {
  if (!char) return { icon: 'hero', color: '#4f46e5', bg: '#eef2ff' };
  const map = {
    star: { icon: 'star', color: '#db2777', bg: '#fce7f3' },
    bolt: { icon: 'bolt', color: '#0284c7', bg: '#e0f2fe' },
    mask: { icon: 'mask', color: '#7c3aed', bg: '#ede9fe' },
    crown: { icon: 'crown', color: '#d97706', bg: '#fef3c7' },
    sword: { icon: 'sword', color: '#4f46e5', bg: '#eef2ff' },
    wand: { icon: 'wand', color: '#db2777', bg: '#fce7f3' },
    shield: { icon: 'shield', color: '#0284c7', bg: '#e0f2fe' },
    hammer: { icon: 'hammer', color: '#ea580c', bg: '#ffedd5' },
    fire: { icon: 'fire', color: '#dc2626', bg: '#fee2e2' },
    brush: { icon: 'brush', color: '#059669', bg: '#d1fae5' },
  };
  if (char.iconId && map[char.iconId]) return map[char.iconId];
  if (char.weapon === 'magic_wand') return map.wand;
  if (char.weapon === 'sword' || char.weapon === 'laser_sword') return map.sword;
  if (char.weapon === 'shield') return map.shield;
  if (char.weapon === 'hammer') return map.hammer;
  if (char.weapon === 'fire_orb') return map.fire;
  if (char.weapon === 'star_power') return map.star;
  return char.role === 'villain' ? map.mask : map.hero;
}
