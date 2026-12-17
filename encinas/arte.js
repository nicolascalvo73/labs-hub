const C = {"crudo":"#f1ebe0","encina":"#2f4a3a","avellana":"#9b6b43","melange":"#8c8a84","tinta":"#1c1f1c","bordo":"#6e2a2f","manteca":"#e7d9b8","azul":"#2d3f5c"};
const cuerpo = 'M70 62 q20 -12 50 -12 q30 0 50 12 l36 28 l-14 26 l-22 -12 v80 h-100 v-80 l-22 12 l-14 -26z';
const patron = (p) => {
  if (p === 'trenzas') return [96, 120, 144].map((x) => Array.from({ length: 7 }, (_, i) => '<path d="M' + (x - 6) + ' ' + (72 + i * 17) + ' q6 8 12 0 q-6 8 -12 0z" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.4"/>').join('')).join('');
  if (p === 'morley') return Array.from({ length: 10 }, (_, i) => '<line x1="' + (76 + i * 10) + '" x2="' + (76 + i * 10) + '" y1="70" y2="186" stroke="#000" stroke-opacity=".1" stroke-width="3"/>').join('');
  if (p === 'guarda') return '<rect x="70" y="96" width="100" height="22" fill="' + C.encina + '"/>' + Array.from({ length: 6 }, (_, i) => '<path d="M' + (74 + i * 16) + ' 107 l8 -7 l8 7 l-8 7z" fill="' + C.manteca + '"/>').join('');
  return '';
};
const puños = '<rect x="164" y="112" width="18" height="8" rx="2" fill="#000" opacity=".12" transform="rotate(28 173 116)"/><rect x="58" y="112" width="18" height="8" rx="2" fill="#000" opacity=".12" transform="rotate(-28 67 116)"/><rect x="70" y="180" width="100" height="10" fill="#000" opacity=".1"/>';
const d = {
  sweater: (c, p) => '<path d="' + cuerpo + '" fill="' + c + '"/><path d="M98 52 q22 14 44 0" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="6"/>' + patron(p) + puños,
  polera: (c, p) => '<path d="' + cuerpo + '" fill="' + c + '"/><rect x="100" y="34" width="40" height="24" rx="6" fill="' + c + '"/><path d="M100 40 h40 M100 46 h40 M100 52 h40" stroke="#000" stroke-opacity=".12" stroke-width="2"/>' + patron(p) + puños,
  v: (c, p) => '<path d="' + cuerpo + '" fill="' + c + '"/><path d="M100 52 l20 28 l20 -28" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="6"/>' + patron(p) + puños,
  cardigan: (c, p) => '<path d="' + cuerpo + '" fill="' + c + '"/>' + patron(p) + '<path d="M120 52 v138" stroke="#000" stroke-opacity=".2" stroke-width="3"/>' + [80, 104, 128, 152].map((y) => '<circle cx="128" cy="' + y + '" r="4" fill="' + C.manteca + '"/>').join('') + '<rect x="84" y="150" width="24" height="22" rx="3" fill="#000" opacity=".1"/><rect x="138" y="150" width="24" height="22" rx="3" fill="#000" opacity=".1"/>' + puños,
  chaleco: (c, p) => '<path d="M84 56 q12 -6 18 -4 l18 34 l18 -34 q6 -2 18 4 l8 40 l-6 94 h-76 l-6 -94z" fill="' + c + '"/>' + patron(p) + '<rect x="78" y="180" width="84" height="10" fill="#000" opacity=".12"/>',
};
export function arte(p) {
  return '<svg viewBox="0 0 240 204" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="204" fill="#e6dfd1"/><rect x="0" y="176" width="240" height="28" fill="#ddd4c3"/>' + d[p.arte.tipo](C[p.arte.c], p.arte.p) + '</svg>';
}
