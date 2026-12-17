const C = {"mdf":"#c8a77e","mdfOsc":"#a9875c","quemado":"#5a3b22","papel":"#f4efe6","tinta":"#1e1e1c","laser":"#e5402a","plano":"#d9d2c4"};
const pl = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + C.mdf + '" stroke="' + C.mdfOsc + '"/>';
const linea = (d) => '<path d="' + d + '" fill="none" stroke="' + C.quemado + '" stroke-width="1.6"/>';
const d = {
  cajaTe: () => pl(50, 70, 140, 90) + '<path d="M50 70 l20 -22 h140 l-20 22z" fill="' + C.mdfOsc + '"/>' + '<path d="M190 70 l20 -22 v90 l-20 22z" fill="#b8956a"/>' + linea('M96 70 v90 M144 70 v90 M50 115 h140') + '<rect x="92" y="54" width="56" height="10" fill="#fff" opacity=".45"/>',
  bandeja: () => '<path d="M40 100 h160 l-12 50 h-136z" fill="' + C.mdf + '" stroke="' + C.mdfOsc + '"/>' + '<rect x="56" y="104" width="22" height="8" rx="4" fill="#ece4d5"/><rect x="162" y="104" width="22" height="8" rx="4" fill="#ece4d5"/>' + linea('M60 130 h120'),
  organizador: () => pl(60, 80, 54, 86) + pl(114, 110, 70, 56) + pl(150, 60, 40, 106) + linea('M60 100 h54 M150 80 h40') + '<line x1="78" y1="80" x2="70" y2="40" stroke="' + C.laser + '" stroke-width="5" stroke-linecap="round"/><line x1="92" y1="80" x2="98" y2="46" stroke="' + C.tinta + '" stroke-width="4" stroke-linecap="round"/>',
  letras: () => '<text x="120" y="140" text-anchor="middle" font-family="IBM Plex Sans Condensed, sans-serif" font-weight="700" font-size="92" fill="' + C.mdf + '" stroke="' + C.mdfOsc + '" stroke-width="2">ABC</text>',
  cartel: () => pl(28, 76, 184, 56) + '<text x="120" y="114" text-anchor="middle" font-family="IBM Plex Sans Condensed, sans-serif" font-weight="700" font-size="30" fill="' + C.quemado + '">SOFÍA</text><circle cx="40" cy="88" r="3" fill="' + C.quemado + '"/><circle cx="200" cy="88" r="3" fill="' + C.quemado + '"/>',
  marco: () => pl(60, 36, 120, 140) + '<rect x="78" y="54" width="84" height="80" fill="#ece4d5"/>' + Array.from({ length: 5 }, (_, i) => '<circle cx="' + (84 + i * 18) + '" cy="156" r="4" fill="#ece4d5"/>').join(''),
  llavero: () => [0, 1, 2].map((i) => '<g transform="translate(' + (44 + i * 56) + ' ' + (60 + (i % 2) * 20) + ') rotate(' + (i * 8 - 8) + ')"><rect width="44" height="70" rx="10" fill="' + C.mdf + '" stroke="' + C.mdfOsc + '"/><circle cx="22" cy="12" r="5" fill="#ece4d5"/>' + linea('M10 40 h24 M10 50 h18') + '</g>').join(''),
  iman: () => '<path d="M120 160 C60 120 60 70 96 64 C110 62 120 74 120 82 C120 74 130 62 144 64 C180 70 180 120 120 160z" fill="' + C.mdf + '" stroke="' + C.mdfOsc + '"/>' + linea('M100 104 h40'),
};
export function arte(p) {
  return '<svg viewBox="0 0 240 204" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="204" fill="#ece4d5"/><path d="M0 28 H240 M0 56 H240 M0 84 H240 M0 112 H240 M0 140 H240 M0 168 H240 M0 196 H240 M28 0 V204 M56 0 V204 M84 0 V204 M112 0 V204 M140 0 V204 M168 0 V204 M196 0 V204 M224 0 V204" stroke="#ddd3c1" stroke-width="1"/>' + d[p.arte.tipo]() + '</svg>';
}
