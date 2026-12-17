const C = {"blanco":"#fafaf6","negro":"#111111","bermellon":"#e4412b","cobalto":"#1f3fbf","amarillo":"#f2c230","gris":"#d9d9d2","verde":"#2f7d5b","rosa":"#e9a6a1","beige":"#d8c6a6","marino":"#1c2742"};
const trama = (t) => {
  if (t === 'sarga') return Array.from({ length: 24 }, (_, i) => '<line x1="' + (i * 14 - 60) + '" y1="0" x2="' + (i * 14 + 40) + '" y2="204" stroke="#fff" stroke-opacity=".12" stroke-width="4"/>').join('');
  if (t === 'punto') { let s = ''; for (let r = 0; r < 17; r++) for (let c = 0; c < 20; c++) s += '<path d="M' + (c * 12) + ' ' + (r * 12) + ' l6 9 l6 -9" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="2"/>'; return s; }
  if (t === 'morley') return Array.from({ length: 30 }, (_, i) => '<rect x="' + (i * 8) + '" y="0" width="4" height="204" fill="#000" opacity=".12"/>').join('');
  if (t === 'polar') { let s = ''; for (let i = 0; i < 90; i++) s += '<circle cx="' + ((i * 53) % 240) + '" cy="' + ((i * 37) % 204) + '" r="2.4" fill="#fff" opacity=".14"/>'; return s; }
  return Array.from({ length: 34 }, (_, i) => '<line x1="0" y1="' + (i * 6) + '" x2="240" y2="' + (i * 6) + '" stroke="#000" stroke-opacity=".05"/>').join('') + Array.from({ length: 40 }, (_, i) => '<line y1="0" x1="' + (i * 6) + '" y2="204" x2="' + (i * 6) + '" stroke="#000" stroke-opacity=".05"/>').join('');
};
export function arte(p) {
  const c = C[p.arte.c];
  const id = 'r' + p.id;
  return '<svg viewBox="0 0 240 204" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="204" fill="#efefe9"/>' +
    '<defs><clipPath id="' + id + '"><path d="M30 24 h180 v120 q-30 30 -60 10 q-30 -20 -60 6 q-30 24 -60 0z"/></clipPath></defs>' +
    '<g clip-path="url(#' + id + ')"><rect width="240" height="204" fill="' + c + '"/>' + trama(p.arte.t) + '</g>' +
    '<path d="M30 24 h180" stroke="#111" stroke-width="4"/><path d="M30 24 v6 M60 24 v4 M90 24 v6 M120 24 v4 M150 24 v6 M180 24 v4 M210 24 v6" stroke="#111" stroke-width="2"/>' +
    '<rect x="150" y="160" width="68" height="24" fill="#111"/><text x="184" y="177" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" font-size="11" fill="#fff" letter-spacing=".5">x METRO</text></svg>';
}
