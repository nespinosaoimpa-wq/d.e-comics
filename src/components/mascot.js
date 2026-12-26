/* ============================================
   CHISPA CREATIVA — Mascot Assistant ("Chispi")
   Minimizable & Non-Blocking Floating Assistant
   ============================================ */

import { sounds } from '../services/audio.js';
import { svgIcon } from './icons.js';

let isMinimized = true; // Minimized by default so it never blocks UI elements!

export function renderMascot(containerEl, defaultMessage = "¡Hola! Soy Chispi ✨ ¿Necesitas ayuda?") {
  if (!containerEl) return;

  const mascotWrapper = document.createElement('div');
  mascotWrapper.className = 'mascot-widget animate-bounce-in';
  mascotWrapper.id = 'chispi-mascot';

  mascotWrapper.innerHTML = `
    <div class="mascot-speech-bubble ${isMinimized ? 'minimized' : ''}" id="chispi-bubble" style="display:${isMinimized ? 'none' : 'flex'}">
      <span id="chispi-text">${defaultMessage}</span>
      
      <div style="display:flex;align-items:center;gap:4px;margin-left:auto">
        <button class="mascot-speak-btn squishy" id="chispi-speak-btn" title="Escuchar en voz alta" aria-label="Escuchar en voz alta">
          <span class="material-symbols-outlined icon-filled" style="font-size:1rem">volume_up</span>
        </button>
        <button class="mascot-close-btn squishy" id="chispi-close-btn" title="Minimizar Chispi" aria-label="Minimizar">
          ×
        </button>
      </div>
    </div>

    <div class="mascot-avatar squishy" id="chispi-avatar" title="¡Tocá a Chispi para recibir un consejo!" role="button" tabindex="0">
      <div class="mascot-face" style="color:#fff;display:flex;align-items:center;justify-content:center">${svgIcon('sparkle', 24)}</div>
      <div class="mascot-badge">?</div>
    </div>
  `;

  containerEl.appendChild(mascotWrapper);

  const bubble = mascotWrapper.querySelector('#chispi-bubble');
  const bubbleText = mascotWrapper.querySelector('#chispi-text');
  const speakBtn = mascotWrapper.querySelector('#chispi-speak-btn');
  const closeBtn = mascotWrapper.querySelector('#chispi-close-btn');
  const avatar = mascotWrapper.querySelector('#chispi-avatar');

  let autoHideTimer = null;

  function hideBubble() {
    isMinimized = true;
    bubble.style.display = 'none';
    if (autoHideTimer) clearTimeout(autoHideTimer);
  }

  function showBubble() {
    isMinimized = false;
    bubble.style.display = 'flex';
    if (autoHideTimer) clearTimeout(autoHideTimer);
    // Auto hide after 7 seconds so it doesn't block the screen
    autoHideTimer = setTimeout(() => {
      hideBubble();
    }, 7000);
  }

  // Speak button
  speakBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sounds.playPop();
    sounds.speak(bubbleText.textContent);
  });

  // Close / minimize button
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sounds.playPop();
    hideBubble();
  });

  // Tap mascot avatar to toggle tip
  const TIPS = [
    "¡Tu imaginación no tiene límites! 🚀",
    "¡Selecciona una viñeta para cambiar los personajes de la historia! 📖",
    "¡Puedes posar el esqueleto directamente sobre el cómic! 🦴",
    "¡Agrega espadas, autos y dragones en la pestaña Objetos! 🗡️🐉",
    "¡Recuerda que puedes grabar tu propia voz para tus historias! 🎙️",
  ];

  avatar.addEventListener('click', () => {
    sounds.playSparkle();
    if (isMinimized) {
      const randomTip = TIPS[Math.floor(Math.random() * TIPS.length)];
      bubbleText.textContent = randomTip;
      showBubble();
    } else {
      hideBubble();
    }

    avatar.classList.add('animate-wiggle');
    setTimeout(() => avatar.classList.remove('animate-wiggle'), 600);
  });

  return {
    setMessage(msg, autoSpeak = false) {
      if (bubbleText) {
        bubbleText.textContent = msg;
        if (autoSpeak) sounds.speak(msg);
      }
    }
  };
}
