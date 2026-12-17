const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export function arte(p) {
  const a = p.arte || {};
  if (!a.src) return '<span class="foto r-sinfoto"><span>' + e(p.nombre) + '</span><small>Foto a cargar con la marca</small></span>';
  const st = a.pos ? ' style="object-position:' + a.pos + '"' : '';
  return '<span class="foto"><img src="./fotos/' + e(a.src) + '.webp" alt="" loading="lazy" decoding="async"' + (a.contain ? ' class="is-contain"' : '') + st + '></span>';
}
