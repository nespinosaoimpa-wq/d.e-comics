/* Modal Component */
export function showModal({ title, message, confirmText = '¡Sí!', cancelText = 'No', onConfirm, type = 'normal' }) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modal-overlay';

  const icons = { normal: '🤔', danger: '⚠️', success: '🎉', info: 'ℹ️' };
  const icon = icons[type] || icons.normal;

  overlay.innerHTML = `
    <div class="modal-box animate-bounce-in" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="text-center flex flex-col items-center gap-4">
        <div style="font-size:3rem;line-height:1">${icon}</div>
        <h2 id="modal-title" class="text-headline" style="color:var(--on-surface)">${title}</h2>
        ${message ? `<p class="text-body" style="color:var(--on-surface-variant)">${message}</p>` : ''}
        <div class="flex gap-3" style="margin-top:8px">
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
  const colors = { success: 'var(--primary-container)', error: 'var(--error-container)', info: 'var(--secondary-container)' };
  const icons  = { success: '✨', error: '❌', info: 'ℹ️' };

  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    bottom: 90px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: ${colors[type] || colors.success};
    border-radius: 999px;
    padding: 12px 24px;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 8px;
    z-index: 300;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    border: 2px solid rgba(0,0,0,0.08);
    opacity: 0;
    transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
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
