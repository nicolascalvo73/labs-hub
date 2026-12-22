// Mondi Studio · catálogo con pedido por WhatsApp (modelo Ransser).
// El cliente arma el pedido en la web y lo manda armado al WhatsApp de la marca.
// Sin backend, sin pasarela de pago. Microinteracciones con anime.js v4.
import { animate, stagger, createTimeline, utils, remove } from './anime.esm.min.js';

const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const anim = (targets, params) => (quiet ? null : animate(targets, params));

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const fmtCant = (n, unidad) => {
  const v = Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ',');
  if (unidad === 'metro') return `${v} m`;
  return v;
};

function leerDatos() {
  const el = document.getElementById('catalogo-data');
  return JSON.parse(el.textContent);
}

function claveLinea(p, sel, texto) {
  return [p.id, ...Object.entries(sel).map(([k, v]) => `${k}:${v}`), texto ? `t:${texto}` : ''].join('|');
}

export function iniciar({ arte }) {
  const data = leerDatos();
  const storeKey = `mondi-pedido-${data.slug}`;
  const productos = new Map(data.productos.map((p) => [p.id, p]));
  let pedido = [];
  try {
    pedido = JSON.parse(localStorage.getItem(storeKey) || '[]').filter((l) => productos.has(l.id));
  } catch { pedido = []; }
  let modo = 'minorista';
  // Textos por defecto (pedido). Una marca de alojamiento usa data.reserva y data.textos.
  const reserva = data.reserva || null;
  const T = {
    sumar: 'Sumar al pedido', sumado: '¡Sumado!', titulo: 'Tu pedido',
    vacio: 'Todavía no sumaste nada. Elegí productos del catálogo y armá el pedido acá.',
    enviar: 'Enviar pedido por WhatsApp', regalo: 'Es para regalar en Navidad',
    demo: `Demo de Mondi Studio: en la versión final el pedido le llega armado al WhatsApp de ${data.marca}. Sin pagos online ni comisiones.`,
    ...(data.textos || {}),
  };
  let io = null;
  const guardar = () => { try { localStorage.setItem(storeKey, JSON.stringify(pedido)); } catch {} };

  const grilla = document.getElementById('grilla');
  const filtros = document.getElementById('filtros');
  // Botón flotante abajo para celular: aparece cuando hay algo cargado.
  const btnBarra = document.querySelector('.btn-pedido');
  const rotulo = (btnBarra?.firstChild?.textContent || 'Tu pedido').trim();
  const flota = document.createElement('button');
  flota.type = 'button';
  flota.className = 'flota';
  flota.setAttribute('data-open-cart', '');
  const verbo = { consultar: 'tu consulta', cotizar: 'tu cotización', reservar: 'tu reserva', pedir: 'tu pedido' }[rotulo.toLowerCase()];
  flota.innerHTML = `<span>Ver ${esc(verbo || (rotulo.charAt(0).toLowerCase() + rotulo.slice(1)))}</span><span class="flota__n" data-cart-count hidden>0</span>`;
  document.body.appendChild(flota);
  const contadores = document.querySelectorAll('[data-cart-count]');
  const botonesCarrito = document.querySelectorAll('[data-open-cart]');

  // ---------- Filtros ----------
  if (filtros && data.categorias?.length) {
    const cats = [{ id: 'todo', nombre: 'Todo' }, ...data.categorias];
    filtros.innerHTML = cats
      .map((c, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-cat="${esc(c.id)}" aria-pressed="${i === 0}">${esc(c.nombre)}</button>`)
      .join('');
    filtros.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]');
      if (!b || b.classList.contains('is-on')) return;
      filtros.querySelectorAll('.chip').forEach((c) => { c.classList.toggle('is-on', c === b); c.setAttribute('aria-pressed', String(c === b)); });
      anim(b, { scale: [0.92, 1], duration: 420, ease: 'outQuart' });
      filtrar(b.dataset.cat);
    });
  }

  function filtrar(cat) {
    const cards = [...grilla.querySelectorAll('.prod')];
    const visibles = cards.filter((c) => cat === 'todo' || c.dataset.cat === cat);
    const ocultas = cards.filter((c) => !visibles.includes(c));
    const mostrar = () => {
      ocultas.forEach((c) => (c.hidden = true));
      visibles.forEach((c) => (c.hidden = false));
      anim(visibles, { opacity: [0, 1], y: [18, 0], duration: 520, delay: stagger(45), ease: 'outExpo' });
    };
    if (quiet) return mostrar();
    // Si las tarjetas todavía estaban entrando, se cortan esas animaciones.
    cards.forEach((c) => io?.unobserve(c));
    remove(cards);
    const salen = cards.filter((c) => !c.hidden);
    animate(salen, { opacity: 0, y: -8, duration: 160, ease: 'inQuad' });
    setTimeout(mostrar, 170);
  }

  // ---------- Grilla ----------
  grilla.innerHTML = data.productos.map((p) => tarjeta(p)).join('');

  function tarjeta(p) {
    const ops = Object.entries(p.opciones || {})
      .map(([nombre, vals]) => `
        <fieldset class="ops" data-op="${esc(nombre)}">
          <legend>${esc(nombre)}</legend>
          <div class="ops__row">${vals.map((v, i) => `<button type="button" class="op${i === 0 ? ' is-on' : ''}" data-val="${esc(v)}" aria-pressed="${i === 0}">${esc(v)}</button>`).join('')}</div>
        </fieldset>`)
      .join('');
    const pers = p.personalizar
      ? `<label class="pers"><span>${esc(p.personalizar)}</span><input type="text" maxlength="40" data-pers placeholder="Opcional"></label>`
      : '';
    const paso = p.unidad === 'metro' ? 0.5 : 1;
    const min = p.minimo || paso;
    return `
      <article class="prod" data-id="${esc(p.id)}" data-cat="${esc(p.cat)}">
        <div class="prod__arte" aria-hidden="true">${arte(p)}</div>
        <div class="prod__info">
          <p class="prod__cat">${esc(data.categorias?.find((c) => c.id === p.cat)?.nombre || '')}</p>
          <h3 class="prod__nombre">${esc(p.nombre)}</h3>
          ${p.detalle ? `<p class="prod__det">${esc(p.detalle)}</p>` : ''}
          ${ops}${pers}
          <div class="prod__accion">
            <div class="stepper" data-paso="${paso}" data-min="${min}"${p.sinCantidad ? ' hidden' : ''}>
              <button type="button" class="stepper__b" data-d="-1" aria-label="Restar">−</button>
              <span class="stepper__n"><span class="stepper__v">${fmtCant(min, p.unidad)}</span></span>
              <button type="button" class="stepper__b" data-d="1" aria-label="Sumar">+</button>
            </div>
            <button type="button" class="sumar" data-sumar><span class="sumar__t">${esc(T.sumar)}</span></button>
          </div>
          ${p.minimo && p.unidad !== 'metro' ? `<p class="prod__min">Mínimo ${p.minimo} unidades</p>` : ''}
        </div>
      </article>`;
  }

  grilla.addEventListener('click', (e) => {
    const card = e.target.closest('.prod');
    if (!card) return;
    const p = productos.get(card.dataset.id);

    const op = e.target.closest('.op');
    if (op) {
      const row = op.parentElement;
      row.querySelectorAll('.op').forEach((o) => { o.classList.toggle('is-on', o === op); o.setAttribute('aria-pressed', String(o === op)); });
      anim(op, { scale: [0.88, 1], duration: 380, ease: 'outQuart' });
      return;
    }

    const sb = e.target.closest('.stepper__b');
    if (sb) {
      const st = sb.closest('.stepper');
      const v = st.querySelector('.stepper__v');
      const paso = Number(st.dataset.paso);
      const min = Number(st.dataset.min);
      const actual = Number(st.dataset.valor || min);
      const nuevo = Math.max(min, Math.round((actual + paso * Number(sb.dataset.d)) * 10) / 10);
      if (nuevo === actual) { anim(st, { x: [0, -4, 4, -2, 0], duration: 300, ease: 'linear' }); return; }
      st.dataset.valor = String(nuevo);
      rodar(v, fmtCant(nuevo, p.unidad), Number(sb.dataset.d));
      return;
    }

    if (e.target.closest('[data-sumar]')) {
      const btn = e.target.closest('[data-sumar]');
      const st = card.querySelector('.stepper');
      const cant = p.sinCantidad ? 1 : Number(st.dataset.valor || st.dataset.min);
      const sel = {};
      card.querySelectorAll('.ops').forEach((f) => { sel[f.dataset.op] = f.querySelector('.op.is-on')?.dataset.val; });
      const texto = card.querySelector('[data-pers]')?.value.trim() || '';
      const clave = claveLinea(p, sel, texto);
      const linea = pedido.find((l) => l.clave === clave);
      if (linea) linea.cant = p.sinCantidad ? 1 : Math.round((linea.cant + cant) * 10) / 10;
      else pedido.push({ clave, id: p.id, sel, texto, cant });
      guardar();
      festejarSuma(btn, card);
      actualizarContador(true);
      renderCarrito();
    }
  });

  function rodar(el, texto, dir) {
    if (quiet) { el.textContent = texto; return; }
    const tl = createTimeline({ defaults: { duration: 140 } });
    tl.add(el, { y: [0, dir > 0 ? -14 : 14], opacity: [1, 0], ease: 'inQuad', onComplete: () => { el.textContent = texto; } })
      .add(el, { y: [dir > 0 ? 14 : -14, 0], opacity: [0, 1], ease: 'outQuart' });
  }

  function festejarSuma(btn, card) {
    const t = btn.querySelector('.sumar__t');
    const previo = t.textContent;
    t.textContent = T.sumado;
    btn.classList.add('is-ok');
    setTimeout(() => { t.textContent = previo; btn.classList.remove('is-ok'); }, 1100);
    if (quiet) return;
    animate(btn, { scale: [0.93, 1], duration: 600, ease: 'outQuart' });
    const svgArte = card.querySelector('.prod__arte > *');
    if (svgArte) animate(svgArte, { rotate: [0, -3, 2, 0], scale: [1, 1.04, 1], duration: 520, ease: 'outQuad' });
    // Un punto viaja desde el botón hasta el botón del pedido.
    const enCelu = flota.classList.contains('is-on') && getComputedStyle(flota).display !== 'none';
    const destino = enCelu ? flota : [...botonesCarrito].find((b) => b.offsetParent !== null);
    if (!destino) return;
    const a = btn.getBoundingClientRect();
    const b = destino.getBoundingClientRect();
    const dot = document.createElement('span');
    dot.className = 'vuela';
    document.body.appendChild(dot);
    utils.set(dot, { x: a.left + a.width / 2 - 7, y: a.top + a.height / 2 - 7 });
    const dx = b.left + b.width / 2 - 7;
    const dy = b.top + b.height / 2 - 7;
    animate(dot, {
      x: { to: dx, ease: 'inOutSine' },
      y: { to: dy, ease: 'inQuad' },
      scale: [{ to: 1.4, duration: 220 }, { to: 0.4, duration: 480 }],
      duration: 700,
      onComplete: () => {
        dot.remove();
        animate(destino, { scale: [1.18, 1], duration: 500, ease: 'outQuart' });
      },
    });
  }

  function totalUnidades() {
    return pedido.reduce((n, l) => n + (productos.get(l.id)?.unidad === 'metro' ? 1 : l.cant), 0);
  }

  function actualizarContador(bump) {
    const n = totalUnidades();
    const antes = flota.classList.contains('is-on');
    flota.classList.toggle('is-on', n > 0);
    document.body.classList.toggle('con-flota', n > 0);
    if (n > 0 && !antes && !quiet && matchMedia('(max-width: 47.99rem)').matches) {
      anim(flota, { y: [40, 0], opacity: [0, 1], duration: 480, ease: 'outExpo' });
    }
    contadores.forEach((c) => {
      c.textContent = String(n);
      c.hidden = n === 0;
      if (bump) anim(c, { scale: [1.6, 1], rotate: [-12, 0], duration: 560, ease: 'outQuart' });
    });
  }

  // ---------- Carrito / pedido ----------
  const cajon = document.createElement('div');
  cajon.className = 'cajon';
  cajon.hidden = true;
  const retiros = data.entrega?.retiro || [];
  cajon.innerHTML = `
    <div class="cajon__velo" data-close-cart></div>
    <aside class="cajon__panel" role="dialog" aria-modal="true" aria-labelledby="cajon-titulo">
      <header class="cajon__top">
        <h2 id="cajon-titulo">${esc(T.titulo)}</h2>
        <button type="button" class="cajon__x" data-close-cart aria-label="Cerrar">✕</button>
      </header>
      ${data.mayorista ? `
      <div class="modo" role="radiogroup" aria-label="Tipo de compra">
        <button type="button" class="modo__b is-on" data-modo="minorista" role="radio" aria-checked="true">Por menor</button>
        <button type="button" class="modo__b" data-modo="mayorista" role="radio" aria-checked="false">Por mayor</button>
        <span class="modo__pill" aria-hidden="true"></span>
      </div>` : ''}
      <ul class="cajon__lista" aria-live="polite"></ul>
      <form class="cajon__form" novalidate>
        <label class="campo"><span>Tu nombre</span><input name="nombre" autocomplete="name" required></label>
        ${reserva ? `
        <div class="fechas">
          <label class="campo"><span>Llegada</span><input type="date" name="llegada" required></label>
          <label class="campo"><span>Salida</span><input type="date" name="salida" required></label>
        </div>
        <p class="fechas__noches" data-noches hidden></p>
        <label class="campo"><span>¿Cuántas personas?</span><input type="number" name="personas" min="1" max="${Number(reserva.maxPersonas) || 12}" inputmode="numeric" value="2"></label>` : `
        <fieldset class="campo campo--entrega">
          <legend>Entrega</legend>
          ${data.entrega?.envio !== false ? `<label class="radio"><input type="radio" name="entrega" value="envio" checked> Envío a domicilio</label>` : ''}
          ${retiros.map((r, i) => `<label class="radio"><input type="radio" name="entrega" value="retiro:${esc(r)}"${data.entrega?.envio === false && i === 0 ? ' checked' : ''}> Retiro en ${esc(r)}</label>`).join('')}
        </fieldset>
        <label class="campo" data-localidad><span>Localidad y provincia</span><input name="localidad" autocomplete="address-level2" placeholder="Ej: Villa María, Córdoba"></label>`}
        <label class="campo"><span>Algo más que quieras aclarar</span><textarea name="nota" rows="2"></textarea></label>
        <label class="regalo"><input type="checkbox" name="regalo"><span>${esc(T.regalo)}</span></label>
        <p class="cajon__error" role="alert" hidden></p>
        <button type="submit" class="enviar"><span class="enviar__fill" aria-hidden="true"></span><span class="enviar__t">${esc(T.enviar)}</span></button>
        <p class="cajon__demo">${esc(T.demo)}</p>
      </form>
    </aside>`;
  document.body.appendChild(cajon);
  const lista = cajon.querySelector('.cajon__lista');
  const form = cajon.querySelector('form');
  const panel = cajon.querySelector('.cajon__panel');
  const velo = cajon.querySelector('.cajon__velo');
  const campo = (n) => form.elements.namedItem(n);
  document.addEventListener('mondi:regalo', () => { campo('regalo').checked = true; });
  let ultimoFoco = null;

  function lineaHTML(l) {
    const p = productos.get(l.id);
    const det = [...Object.entries(l.sel).map(([k, v]) => `${k} ${v}`), l.texto ? `“${l.texto}”` : ''].filter(Boolean).join(' · ');
    return `
      <li class="linea" data-clave="${esc(l.clave)}">
        <div class="linea__arte" aria-hidden="true">${arte(p)}</div>
        <div class="linea__txt"><strong>${esc(p.nombre)}</strong>${det ? `<span>${esc(det)}</span>` : ''}</div>
        ${p.sinCantidad ? `<div class="linea__cant"><button type="button" class="linea__quitar" data-l="-1" aria-label="Quitar ${esc(p.nombre)}">Quitar</button></div>` : `<div class="linea__cant">
          <button type="button" data-l="-1" aria-label="Restar">−</button>
          <span>${fmtCant(l.cant, p.unidad)}</span>
          <button type="button" data-l="1" aria-label="Sumar">+</button>
        </div>`}
      </li>`;
  }

  function renderCarrito() {
    if (!pedido.length) {
      lista.innerHTML = `<li class="vacio">${esc(T.vacio)}</li>`;
    } else {
      lista.innerHTML = pedido.map(lineaHTML).join('');
    }
    form.querySelector('.enviar').disabled = !pedido.length;
  }

  lista.addEventListener('click', (e) => {
    const b = e.target.closest('[data-l]');
    if (!b) return;
    const li = b.closest('.linea');
    const l = pedido.find((x) => x.clave === li.dataset.clave);
    const p = productos.get(l.id);
    const paso = p.unidad === 'metro' ? 0.5 : 1;
    l.cant = Math.round((l.cant + paso * Number(b.dataset.l)) * 10) / 10;
    const quitar = l.cant < (p.minimo && p.unidad === 'metro' ? p.minimo : paso);
    if (quitar) {
      pedido = pedido.filter((x) => x !== l);
      guardar();
      actualizarContador(false);
      if (quiet) return renderCarrito();
      animate(li, { opacity: 0, x: 40, height: 0, paddingTop: 0, paddingBottom: 0, duration: 320, ease: 'inQuad', onComplete: renderCarrito });
      return;
    }
    guardar();
    actualizarContador(false);
    li.querySelector('.linea__cant span').textContent = fmtCant(l.cant, p.unidad);
    anim(li.querySelector('.linea__cant span'), { scale: [1.3, 1], duration: 360, ease: 'outQuart' });
  });

  cajon.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-cart]')) cerrar();
    const m = e.target.closest('[data-modo]');
    if (m) {
      modo = m.dataset.modo;
      cajon.querySelectorAll('.modo__b').forEach((x) => { x.classList.toggle('is-on', x === m); x.setAttribute('aria-checked', String(x === m)); });
      const pill = cajon.querySelector('.modo__pill');
      const izq = modo === 'minorista';
      if (quiet) pill.style.transform = `translateX(${izq ? 0 : 100}%)`;
      else animate(pill, { translateX: izq ? '0%' : '100%', duration: 420, ease: 'outQuart' });
    }
  });

  const DIA = 86400000;
  const fecha = (v) => (v ? new Date(v + 'T12:00:00') : null);
  const noches = () => {
    const a = fecha(campo('llegada')?.value);
    const b = fecha(campo('salida')?.value);
    return a && b ? Math.round((b - a) / DIA) : 0;
  };
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const fmtFecha = (v) => { const f = fecha(v); return `${DIAS[f.getDay()]} ${f.getDate()}/${f.getMonth() + 1}/${f.getFullYear()}`; };
  if (reserva) {
    // No se puede elegir una fecha pasada, y la salida va después de la llegada.
    const hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    campo('llegada').min = hoy;
    campo('salida').min = hoy;
  }
  form.addEventListener('change', () => {
    if (reserva) {
      const ll = campo('llegada').value;
      if (ll) campo('salida').min = new Date(fecha(ll).getTime() + DIA).toISOString().slice(0, 10);
      const n = noches();
      const out = form.querySelector('[data-noches]');
      out.hidden = n < 1;
      if (n > 0) { out.textContent = n === 1 ? '1 noche' : `${n} noches`; anim(out, { opacity: [0, 1], y: [-4, 0], duration: 320, ease: 'outQuart' }); }
      return;
    }
    const envio = campo('entrega')?.value === 'envio';
    form.querySelector('[data-localidad]').hidden = !envio;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = form.querySelector('.cajon__error');
    const nombre = campo('nombre').value.trim();
    if (reserva) {
      const n = noches();
      const personas = Number(campo('personas').value);
      const max = Number(reserva.maxPersonas) || 12;
      const faltaR = !nombre ? 'Poné tu nombre así saben de quién es la consulta.'
        : !campo('llegada').value || !campo('salida').value ? 'Elegí las fechas de llegada y salida.'
        : n < 1 ? 'La salida tiene que ser después de la llegada.'
        : !(personas >= 1) ? 'Contanos cuántas personas van.'
        : personas > max ? `Entran hasta ${max} personas. Si son más, contalo en la nota.` : '';
      if (faltaR) {
        err.textContent = faltaR;
        err.hidden = false;
        anim(err, { x: [0, -6, 6, -3, 0], duration: 360, ease: 'linear' });
        return;
      }
      err.hidden = true;
      const msgR = armarConsulta({ nombre, personas, n, nota: campo('nota').value.trim(), regalo: campo('regalo').checked });
      return enviarWA(msgR);
    }
    const entrega = campo('entrega')?.value || (data.entrega?.envio !== false ? 'envio' : '');
    const localidad = campo('localidad').value.trim();
    const falta = !nombre ? 'Poné tu nombre así la marca sabe de quién es el pedido.' : entrega === 'envio' && !localidad ? 'Contanos a qué localidad hay que enviarlo.' : '';
    if (falta) {
      err.textContent = falta;
      err.hidden = false;
      anim(err, { x: [0, -6, 6, -3, 0], duration: 360, ease: 'linear' });
      return;
    }
    err.hidden = true;
    const msg = armarMensaje({ nombre, entrega, localidad, nota: campo('nota').value.trim(), regalo: campo('regalo').checked });
    enviarWA(msg);
  });

  function enviarWA(msg) {
    const url = `https://wa.me/${data.whatsapp || ''}?text=${encodeURIComponent(msg)}`;
    const fill = form.querySelector('.enviar__fill');
    const abrir = () => window.open(url, '_blank', 'noopener');
    if (quiet) return abrir();
    animate(fill, { scaleX: [0, 1], duration: 520, ease: 'inOutQuart', onComplete: () => { abrir(); animate(fill, { opacity: [1, 0], duration: 400, onComplete: () => utils.set(fill, { scaleX: 0, opacity: 1 }) }); } });
  }

  function armarConsulta({ nombre, personas, n, nota, regalo }) {
    const lineas = pedido.map((l) => {
      const p = productos.get(l.id);
      const det = [...Object.entries(l.sel).map(([k, v]) => `${k}: ${v}`), l.texto ? `${(p.personalizar || 'Nota').replace(/[¿?]/g, '')}: "${l.texto}"` : ''].filter(Boolean).join(', ');
      return `• ${p.sinCantidad ? '' : `${fmtCant(l.cant, p.unidad)} × `}${p.nombre}${det ? ` (${det})` : ''}`;
    });
    return [
      `Hola ${data.marca}! Quiero consultar disponibilidad:`,
      '',
      ...lineas,
      '',
      `Nombre: ${nombre}`,
      `Llegada: ${fmtFecha(campo('llegada').value)}`,
      `Salida: ${fmtFecha(campo('salida').value)} (${n === 1 ? '1 noche' : `${n} noches`})`,
      `Personas: ${personas}`,
      regalo ? 'Es una escapada para regalar.' : '',
      nota ? `Nota: ${nota}` : '',
      '',
      reserva.cierre || '¿Tienen lugar esas fechas? ¿Me pasan el precio y cómo se reserva?',
      '(Consulta armada desde la web)',
    ].filter((x, i, arr) => x !== '' || arr[i - 1] !== '').join('\n');
  }

  function armarMensaje({ nombre, entrega, localidad, nota, regalo }) {
    const tipo = data.mayorista && modo === 'mayorista' ? 'un pedido por mayor' : 'este pedido';
    const lineas = pedido.map((l) => {
      const p = productos.get(l.id);
      const det = [...Object.entries(l.sel).map(([k, v]) => `${k}: ${v}`), l.texto ? `${(p.personalizar || "Texto").replace(/[¿?]/g, "")}: "${l.texto}"` : ''].filter(Boolean).join(', ');
      return `• ${fmtCant(l.cant, p.unidad)}${p.unidad === 'metro' ? ' de' : ' ×'} ${p.nombre}${det ? ` (${det})` : ''}`;
    });
    const ent = entrega === 'envio' ? `Envío a ${localidad}` : `Retiro en ${entrega.replace('retiro:', '')}`;
    return [
      `Hola ${data.marca}! Quiero hacer ${tipo}:`,
      '',
      ...lineas,
      '',
      `Nombre: ${nombre}`,
      `Entrega: ${ent}`,
      regalo ? 'Es para regalar en Navidad.' : '',
      nota ? `Nota: ${nota}` : '',
      '',
      '¿Me confirman precio, stock y cómo pago?',
      '(Pedido armado desde la web)',
    ].filter((x, i, arr) => x !== '' || arr[i - 1] !== '').join('\n');
  }

  function abrir() {
    ultimoFoco = document.activeElement;
    renderCarrito();
    cajon.hidden = false;
    document.documentElement.classList.add('sin-scroll');
    panel.querySelector('.cajon__x').focus();
    if (quiet) return;
    animate(velo, { opacity: [0, 1], duration: 280, ease: 'outQuad' });
    animate(panel, { x: ['100%', '0%'], duration: 520, ease: 'outExpo' });
    animate(lista.children, { opacity: [0, 1], x: [24, 0], delay: stagger(50, { start: 160 }), duration: 420, ease: 'outQuart' });
  }
  function cerrar() {
    const fin = () => { cajon.hidden = true; document.documentElement.classList.remove('sin-scroll'); ultimoFoco?.focus(); };
    if (quiet) return fin();
    animate(velo, { opacity: 0, duration: 240 });
    animate(panel, { x: '100%', duration: 320, ease: 'inQuart', onComplete: fin });
  }
  botonesCarrito.forEach((b) => b.addEventListener('click', abrir));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !cajon.hidden) cerrar(); });

  // ---------- Entrada de la página ----------
  renderCarrito();
  actualizarContador(false);
  form.dispatchEvent(new Event('change'));

  if (!quiet) {
    const titulos = document.querySelectorAll('[data-split]');
    titulos.forEach((t) => {
      const palabras = t.textContent.trim().split(/\s+/);
      t.innerHTML = palabras.map((w) => `<span class="w"><span class="w__i">${esc(w)}</span></span>`).join(' ');
    });
    const palabras = document.querySelectorAll('[data-split] .w__i');
    const suben = document.querySelectorAll('[data-rise]');
    if (palabras.length) animate(palabras, { y: ['110%', '0%'], duration: 900, delay: stagger(60), ease: 'outExpo' });
    if (suben.length) animate(suben, { opacity: [0, 1], y: [20, 0], duration: 700, delay: stagger(90, { start: palabras.length ? 250 : 0 }), ease: 'outExpo' });
    // Las tarjetas entran cuando el catálogo aparece en pantalla.
    io = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        animate(en.target, { opacity: [0, 1], y: [28, 0], duration: 700, ease: 'outExpo', delay: (Number(en.target.dataset.i) % 3) * 70 });
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    grilla.querySelectorAll('.prod').forEach((c, i) => { c.dataset.i = String(i); c.style.opacity = '0'; io.observe(c); });
    document.querySelectorAll('[data-reveal]').forEach((el) => { el.style.opacity = '0'; io.observe(el); });

    // El arte de la tarjeta sigue suave al puntero.
    grilla.addEventListener('pointermove', (e) => {
      const arteEl = e.target.closest('.prod__arte');
      if (!arteEl || e.pointerType !== 'mouse' || document.body.classList.contains('sin-tilt')) return;
      const r = arteEl.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      animate(arteEl.firstElementChild, { rotateY: px * 10, rotateX: -py * 10, duration: 400, ease: 'outQuad' });
    });
    grilla.addEventListener('pointerout', (e) => {
      const arteEl = e.target.closest('.prod__arte');
      if (!arteEl || arteEl.contains(e.relatedTarget)) return;
      animate(arteEl.firstElementChild, { rotateY: 0, rotateX: 0, duration: 600, ease: 'outQuart' });
    });
  }
}
