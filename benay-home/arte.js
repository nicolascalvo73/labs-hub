const C = {"arena":"#efe9df","salvia":"#8a9a7b","terracota":"#c27b5c","grafito":"#2f2f2c","hueso":"#f8f4ec","avena":"#d9cbb3","bruma":"#b9c1c4","mostaza":"#c9a24a"};
const textura = (t, x, y, w, h) => {
  if (t === 'rayas') return Array.from({ length: Math.floor(w / 18) }, (_, i) => '<rect x="' + (x + 8 + i * 18) + '" y="' + y + '" width="7" height="' + h + '" fill="#fff" opacity=".22"/>').join('');
  if (t === 'boucle') { let s = ''; for (let r = 0; r < h / 12; r++) for (let c = 0; c < w / 12; c++) s += '<circle cx="' + (x + 6 + c * 12 + (r % 2) * 6) + '" cy="' + (y + 6 + r * 12) + '" r="3.4" fill="#000" opacity=".06"/>'; return s; }
  if (t === 'pana') return Array.from({ length: Math.floor(h / 8) }, (_, i) => '<rect x="' + x + '" y="' + (y + i * 8) + '" width="' + w + '" height="3" fill="#000" opacity=".08"/>').join('');
  if (t === 'waffle') { let s = ''; for (let r = 0; r < h / 14; r++) for (let c = 0; c < w / 14; c++) s += '<rect x="' + (x + 3 + c * 14) + '" y="' + (y + 3 + r * 14) + '" width="9" height="9" rx="2" fill="#000" opacity=".07"/>'; return s; }
  if (t === 'trama') return Array.from({ length: Math.floor(w / 10) }, (_, i) => '<line x1="' + (x + i * 10) + '" y1="' + y + '" x2="' + (x + i * 10 + 20) + '" y2="' + (y + h) + '" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>').join('');
  return '';
};
const d = {
  alm: (c, t) => '<defs><clipPath id="ca' + t + '"><path d="M62 44 q58 -12 116 0 q12 58 0 116 q-58 12 -116 0 q-12 -58 0 -116z"/></clipPath></defs><path d="M62 44 q58 -12 116 0 q12 58 0 116 q-58 12 -116 0 q-12 -58 0 -116z" fill="' + c + '"/><g clip-path="url(#ca' + t + ')">' + textura(t, 50, 30, 140, 144) + '</g>',
  manta: (c, t) => '<path d="M46 60 h148 v86 h-148z" fill="' + c + '"/>' + textura(t, 46, 60, 148, 86) + '<path d="M46 116 h148 v40 q-74 10 -148 0z" fill="#000" opacity=".08"/>' + Array.from({ length: 15 }, (_, i) => '<line x1="' + (50 + i * 10) + '" x2="' + (50 + i * 10) + '" y1="156" y2="170" stroke="' + c + '" stroke-width="3"/>').join(''),
  camino: (c) => '<path d="M28 96 l184 -22 l6 34 l-184 22z" fill="' + c + '"/><path d="M36 102 l170 -20" stroke="#fff" stroke-opacity=".5" stroke-dasharray="4 4" stroke-width="2"/><path d="M40 120 l170 -20" stroke="#fff" stroke-opacity=".5" stroke-dasharray="4 4" stroke-width="2"/>',
  individuales: (c) => [0,1,2,3].map((i) => '<rect x="' + (50 + i * 10) + '" y="' + (50 + i * 14) + '" width="120" height="80" rx="6" fill="' + c + '" stroke="#00000020"/>').join(''),
  cortina: (c) => '<rect x="40" y="30" width="160" height="6" rx="3" fill="' + C.grafito + '"/>' + Array.from({ length: 8 }, (_, i) => '<path d="M' + (48 + i * 19) + ' 36 q8 70 0 140" stroke="#000" stroke-opacity=".08" stroke-width="8" fill="none"/>').join('') + '<path d="M44 36 h152 v140 h-152z" fill="' + c + '" opacity=".75"/>',
};
export function arte(p) {
  return '<svg viewBox="0 0 240 204" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="204" fill="#e6ddcd"/>' + d[p.arte.tipo](C[p.arte.c], p.arte.t) + '</svg>';
}
