// Acordeón de preguntas frecuentes sobre <details> nativo: abre y cierra con altura animada, sin rebote.
import { animate } from './anime.esm.min.js';

export function faq() {
  const quieto = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.faq__item').forEach((d) => {
    const sum = d.querySelector('summary');
    const resp = d.querySelector('.faq__resp');
    if (!sum || !resp) return;
    let anim = null;
    sum.addEventListener('click', (ev) => {
      if (quieto) return;
      ev.preventDefault();
      anim?.pause?.();
      if (!d.open) {
        d.open = true;
        const h = resp.scrollHeight;
        resp.style.overflow = 'hidden';
        anim = animate(resp, {
          height: [0, h], opacity: [0, 1], duration: 380, ease: 'outQuart',
          onComplete: () => { resp.style.height = ''; resp.style.overflow = ''; },
        });
      } else {
        resp.style.overflow = 'hidden';
        anim = animate(resp, {
          height: [resp.offsetHeight, 0], opacity: [1, 0], duration: 260, ease: 'inQuad',
          onComplete: () => { d.open = false; resp.style.height = ''; resp.style.opacity = ''; resp.style.overflow = ''; },
        });
      }
    });
  });
}
