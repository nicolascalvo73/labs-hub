const C = {"crema":"#f6efe3","tinta":"#2b2118","madera":"#d9b98a","vena":"#c59f6b","mostaza":"#e2a42f","salvia":"#6f8f6a","ladrillo":"#c4553a","azul":"#3d6a8f"};
const pal = [C.ladrillo, C.mostaza, C.salvia, C.azul];
const fondo = '<rect width="240" height="204" fill="#efe2cc"/><ellipse cx="120" cy="182" rx="88" ry="9" fill="#e2d1b4"/>';
const dibujos = {
  aros: (p) => {
    const nat = false;
    return '<rect x="114" y="44" width="12" height="136" rx="6" fill="' + C.madera + '"/>' +
      [0,1,2,3].map((i) => '<rect x="' + (52 + i * 12) + '" y="' + (150 - i * 28) + '" width="' + (136 - i * 24) + '" height="28" rx="14" fill="' + pal[i] + '"/>').join('') +
      '<circle cx="120" cy="52" r="16" fill="' + C.madera + '"/>';
  },
  sonajero: () => '<circle cx="120" cy="96" r="58" fill="none" stroke="' + C.madera + '" stroke-width="12"/>' +
    [0,1,2,3,4].map((i) => { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; return '<circle cx="' + (120 + Math.cos(a) * 58) + '" cy="' + (96 + Math.sin(a) * 58) + '" r="15" fill="' + pal[i % 4] + '"/>'; }).join(''),
  formas: () => '<rect x="36" y="50" width="168" height="112" rx="14" fill="' + C.madera + '"/>' +
    '<circle cx="80" cy="88" r="20" fill="' + C.ladrillo + '"/><rect x="138" y="68" width="40" height="40" rx="4" fill="' + C.azul + '"/>' +
    '<path d="M80 116 l22 36 h-44z" fill="' + C.mostaza + '"/><path d="M158 118 l7 14 15 2 -11 10 3 15 -14 -7 -14 7 3 -15 -11 -10 15 -2z" fill="' + C.salvia + '"/>',
  rompe: (p) => '<rect x="40" y="40" width="160" height="128" rx="12" fill="' + C.madera + '"/>' +
    '<path d="M60 140 q0 -50 40 -56 q8 -24 30 -20 q26 4 22 30 q30 6 28 46z" fill="' + C.salvia + '"/>' +
    '<circle cx="128" cy="72" r="6" fill="' + C.tinta + '"/><circle cx="98" cy="120" r="7" fill="' + C.tinta + '" opacity=".25"/>',
  bloques: () => '<rect x="48" y="122" width="44" height="44" rx="4" fill="' + C.ladrillo + '"/><rect x="96" y="122" width="44" height="44" rx="4" fill="' + C.madera + '"/>' +
    '<rect x="144" y="122" width="44" height="44" rx="4" fill="' + C.azul + '"/><path d="M70 120 v-26 a48 48 0 0 1 96 0 v26 h-22 v-26 a26 26 0 0 0 -52 0 v26z" fill="' + C.mostaza + '"/>' +
    '<path d="M118 40 l30 34 h-60z" fill="' + C.salvia + '"/>',
  tren: () => '<rect x="30" y="98" width="64" height="52" rx="8" fill="' + C.ladrillo + '"/><rect x="52" y="70" width="30" height="30" rx="4" fill="' + C.ladrillo + '"/>' +
    '<rect x="102" y="108" width="50" height="42" rx="6" fill="' + C.mostaza + '"/><rect x="160" y="108" width="50" height="42" rx="6" fill="' + C.azul + '"/>' +
    [52, 78, 116, 140, 174, 198].map((x) => '<circle cx="' + x + '" cy="156" r="10" fill="' + C.tinta + '"/><circle cx="' + x + '" cy="156" r="4" fill="' + C.madera + '"/>').join(''),
  abaco: () => '<rect x="40" y="40" width="10" height="132" rx="5" fill="' + C.madera + '"/><rect x="190" y="40" width="10" height="132" rx="5" fill="' + C.madera + '"/>' +
    [0,1,2,3,4].map((r) => '<line x1="45" x2="195" y1="' + (58 + r * 24) + '" y2="' + (58 + r * 24) + '" stroke="' + C.vena + '" stroke-width="3"/>' +
      [0,1,2,3,4].map((i) => '<circle cx="' + (62 + i * 15 + (r % 2) * 40) + '" cy="' + (58 + r * 24) + '" r="8" fill="' + pal[r % 4] + '"/>').join('')).join(''),
  memo: () => [0,1,2].map((r) => [0,1,2,3].map((c) => {
      const x = 46 + c * 38, y = 44 + r * 42, flip = (r * 4 + c) % 5 === 1;
      return '<rect x="' + x + '" y="' + y + '" width="32" height="36" rx="5" fill="' + (flip ? '#fffaf2' : C.madera) + '"/>' +
        (flip ? '<circle cx="' + (x + 16) + '" cy="' + (y + 18) + '" r="8" fill="' + pal[(r + c) % 4] + '"/>' : '<path d="M' + (x + 8) + ' ' + (y + 18) + ' q8 -6 16 0" stroke="' + C.vena + '" stroke-width="2" fill="none"/>');
    }).join('')).join(''),
};
export function arte(p) {
  const d = dibujos[p.arte.tipo] || dibujos.bloques;
  return '<svg viewBox="0 0 240 204" xmlns="http://www.w3.org/2000/svg">' + fondo + d(p) + '</svg>';
}
