// Aviso de Navidad: se abre solo la primera vez que alguien entra a la web.
// Para volver a verlo: agregá ?navidad a la dirección.
import { animate, stagger } from './anime.esm.min.js';

export function navidad(slug) {
  const dlg = document.getElementById('navidad');
  if (!dlg) return;
  const clave = `mondi-navidad-${slug}`;
  const forzar = new URLSearchParams(window.location.search).has('navidad');
  let visto = false;
  try { visto = window.localStorage.getItem(clave) === '1'; } catch { /* sin almacenamiento */ }
  if (visto && !forzar) return;

  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const caja = dlg.querySelector('.navidad__caja');
  const deco = dlg.querySelectorAll('[data-nav-deco]');
  let cerrando = false;

  const marcarVisto = () => { try { window.localStorage.setItem(clave, '1'); } catch { /* nada */ } };

  function cerrar(despues) {
    if (cerrando) return;
    cerrando = true;
    marcarVisto();
    const fin = () => {
      if (dlg.open && typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
      document.documentElement.classList.remove('sin-scroll');
      despues?.();
    };
    if (quieto) return fin();
    animate(caja, { opacity: [1, 0], y: [0, 12], duration: 260, ease: 'inQuad' });
    animate(dlg, { '--nav-velo': [1, 0], duration: 260, ease: 'inQuad', onComplete: fin });
  }

  dlg.querySelectorAll('[data-nav-cerrar]').forEach((b) => b.addEventListener('click', () => cerrar()));
  dlg.querySelector('[data-nav-regalo]')?.addEventListener('click', () => cerrar(() => {
    document.dispatchEvent(new window.CustomEvent('mondi:regalo'));
    document.getElementById('catalogo')?.scrollIntoView?.({ behavior: quieto ? 'auto' : 'smooth' });
  }));
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); cerrar(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) cerrar(); });

  const abrir = () => {
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.documentElement.classList.add('sin-scroll');
    if (quieto) return;
    animate(dlg, { '--nav-velo': [0, 1], duration: 420, ease: 'outQuad' });
    animate(caja, { opacity: [0, 1], y: [28, 0], duration: 720, ease: 'outQuart' });
    if (deco.length) animate(deco, { opacity: [0, 1], scale: [0.6, 1], rotate: (el) => [el.dataset.navRot || 0, 0], delay: stagger(70, { start: 260 }), duration: 700, ease: 'outQuart' });
    dlg.querySelectorAll('[data-nav-trazo]').forEach((p) => {
      const largo = p.getTotalLength?.() || 300;
      p.style.strokeDasharray = largo;
      animate(p, { strokeDashoffset: [largo, 0], duration: 1100, delay: 300, ease: 'inOutQuart' });
    });
  };
  // Un respiro para que la portada se vea antes del aviso.
  window.setTimeout(abrir, forzar ? 200 : 900);
}
