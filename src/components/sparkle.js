/* Sparkle Effect Component */
export function triggerSparkle(x, y) {
  const container = document.getElementById('sparkle-container');
  if (!container) return;

  const colors = ['#ffd500', '#ff9de2', '#00baff', '#7BC67E', '#FF8C42', '#fff'];
  const count = 8;

  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'sparkle-star';
    const angle = (i / count) * 360;
    const dist = 40 + Math.random() * 40;
    const rad = (angle * Math.PI) / 180;
    const dx = Math.cos(rad) * dist;
    const dy = Math.sin(rad) * dist;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 8 + Math.random() * 10;

    star.style.cssText = `
      left: ${x}px;
      top: ${y}px;
      color: ${color};
      width: ${size}px;
      height: ${size}px;
      --dx: ${dx}px;
      --dy: ${dy}px;
      animation-duration: ${0.5 + Math.random() * 0.4}s;
      animation-delay: ${Math.random() * 0.1}s;
    `;
    container.appendChild(star);
    star.addEventListener('animationend', () => star.remove());
  }
}

export function triggerSparkleOnElement(el) {
  const rect = el.getBoundingClientRect();
  triggerSparkle(
    rect.left + rect.width / 2,
    rect.top + rect.height / 2
  );
}
