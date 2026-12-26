/* Modal Component */
import { svgIcon, iconBadge } from './icons.js';

export function showModal({ title, message, confirmText = '¡Sí!', cancelText = 'No', onConfirm, type = 'normal' }) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modal-overlay';

  const badges = {
    normal: iconBadge('sparkle', '#4f46e5', '#eef2ff', 56, 28),
    danger: iconBadge('trash', '#dc2626', '#fee2e2', 56, 28),
    success: iconBadge('star', '#059669', '#d1fae5', 56, 28),
    info: iconBadge('chat', '#0284c7', '#e0f2fe', 56, 28),
  };
  const icon = badges[type] || badges.normal;

  overlay.innerHTML = `
    <div class="modal-box animate-bounce-in" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="text-center flex flex-col items-center gap-4" style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px">
        <div>${icon}</div>
        <h2 id="modal-title" class="text-headline" style="color:var(--on-surface);font-size:1.3rem">${title}</h2>
        ${message ? `<p class="text-body" style="color:var(--on-surface-variant)">${message}</p>` : ''}
        <div style="display:flex;gap:10px;margin-top:6px;justify-content:center">
          ${cancelText ? `<button id="modal-cancel" class="btn btn-surface squishy">${cancelText}</button>` : ''}
          <button id="modal-confirm" class="btn ${type === 'danger' ? 'btn-danger' : 'btn-primary'} squishy">${confirmText}</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const close = () => overlay.remove();

  overlay.querySelector('#modal-confirm')?.addEventListener('click', () => {
    close();
    onConfirm?.();
  });

  overlay.querySelector('#modal-cancel')?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  // Trap focus
  overlay.querySelector('#modal-confirm')?.focus();
}

export function showToast(message, type = 'success') {
  const colors = { success: '#0f172a', error: '#dc2626', info: '#4f46e5' };
  const icons  = { success: svgIcon('sparkle', 16), error: svgIcon('close', 16), info: svgIcon('chat', 16) };

  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    bottom: 90px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: ${colors[type] || colors.success};
    color: #ffffff;
    border-radius: 999px;
    padding: 11px 22px;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 8px;
    z-index: 300;
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.25);
    opacity: 0;
    transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    white-space: nowrap;
    max-width: 90vw;
  `;
  toast.innerHTML = `${icons[type]} ${message}`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 350);
  }, 2500);
}
