const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export function arte(p) {
  const a = p.arte;
  const st = [];
  if (a.pos) st.push('object-position:' + a.pos);
  if (a.zoom) st.push('transform:scale(' + a.zoom + ')', 'transform-origin:' + (a.pos || 'center'));
  return '<span class="foto">'
    + '<img src="./fotos/' + e(a.src) + '.webp" alt="" loading="lazy" decoding="async"' + (a.contain ? ' class="is-contain"' : '') + (st.length ? ' style="' + st.join(';') + '"' : '') + '>'
    + (a.badge ? '<b class="foto__badge">' + e(a.badge) + '</b>' : '')
    + '</span>';
}
