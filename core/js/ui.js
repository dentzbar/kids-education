/** Small shared UI helpers. */

export function confetti(n = 80) {
  const box = document.createElement('div');
  box.className = 'confetti';
  const colors = ['#ffb703', '#2bb673', '#2f80ed', '#e63946', '#9b5de5', '#ffffff'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = `${1.6 + Math.random() * 1.6}s`;
    p.style.animationDelay = `${Math.random() * 0.5}s`;
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.append(p);
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 4000);
}

export function qs(name) { return new URLSearchParams(location.search).get(name); }

export function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
