const C = {"lana":"#efe6d8","tierra":"#8a3b24","cochinilla":"#a3243b","anil":"#2e3a66","ocre":"#c98a2b","noche":"#1d1a17","crudo":"#e2d4bd"};
const guarda = (x, y, w, col) => {
  let s = '';
  for (let i = 0; x + i * 16 + 16 <= x + w; i++) s += '<path d="M' + (x + i * 16 + 8) + ' ' + y + 'l8 8-8 8-8-8z" fill="' + col + '"/>';
  return s;
};
const rayas = (x, y, w, h, a, b) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + a + '"/>' +
  [0.12, 0.3, 0.7, 0.88].map((t) => '<rect x="' + x + '" y="' + (y + h * t) + '" width="' + w + '" height="5" fill="' + b + '"/>').join('') +
  guarda(x, y + h / 2 - 8, w, b);
const flecos = (x, y, w) => Array.from({ length: Math.floor(w / 6) }, (_, i) => '<line x1="' + (x + 3 + i * 6) + '" x2="' + (x + 3 + i * 6) + '" y1="' + y + '" y2="' + (y + 14) + '" stroke="' + C.crudo + '" stroke-width="2" stroke-linecap="round" opacity=".9"/>').join('');
const d = {
  chalina: (a, b) => '<g transform="rotate(-12 120 102)">' + rayas(86, 18, 68, 168, a, b) + flecos(86, 186, 68) + '</g>',
  poncho: (a, b) => '<path d="M40 70 L120 40 L200 70 L190 170 L50 170z" fill="' + a + '"/><path d="M104 46 h32 l-6 22 h-20z" fill="' + C.noche + '"/>' + guarda(56, 150, 128, b) + guarda(56, 76, 128, b) + flecos(50, 170, 140),
  ruana: (a, b) => '<path d="M36 52 h70 v118 h-70z" fill="' + a + '"/><path d="M134 52 h70 v118 h-70z" fill="' + a + '"/>' + guarda(36, 150, 70, b) + guarda(134, 150, 70, b) + '<rect x="36" y="52" width="168" height="10" fill="' + b + '"/>' + flecos(36, 170, 70) + flecos(134, 170, 70),
  gorro: (a, b) => '<path d="M60 130 q0 -80 60 -80 q60 0 60 80z" fill="' + a + '"/><rect x="58" y="122" width="124" height="22" fill="' + b + '"/>' + guarda(60, 100, 120, C.lana) + '<path d="M64 144 v34 M176 144 v34" stroke="' + b + '" stroke-width="5"/><circle cx="64" cy="182" r="8" fill="' + a + '"/><circle cx="176" cy="182" r="8" fill="' + a + '"/><circle cx="120" cy="48" r="12" fill="' + b + '"/>',
  camino: (a, b) => '<g transform="skewX(-18) translate(32 0)">' + rayas(70, 30, 110, 150, a, b) + '</g>',
  manta: (a, b) => '<rect x="34" y="40" width="172" height="130" fill="' + a + '"/>' + [0,1,2,3].map((i) => '<rect x="34" y="' + (52 + i * 32) + '" width="172" height="6" fill="' + b + '"/>').join('') + guarda(34, 96, 172, C.lana) + '<path d="M34 40 h172 v20 h-172z" fill="' + C.noche + '" opacity=".15"/>',
  almohadon: (a, b) => '<path d="M54 48 q66 -10 132 0 q10 54 0 108 q-66 10 -132 0 q-10 -54 0 -108z" fill="' + a + '"/>' + guarda(62, 94, 116, b) + '<path d="M120 70 l26 26 -26 26 -26 -26z" fill="' + C.lana + '" opacity=".9"/><path d="M120 86 l10 10 -10 10 -10 -10z" fill="' + b + '"/>',
  tapiz: (a, b) => '<rect x="54" y="32" width="132" height="8" rx="4" fill="#8c6b45"/>' + '<rect x="64" y="40" width="112" height="130" fill="' + a + '"/>' + [0,1,2].map((i) => '<path d="M120 ' + (56 + i * 36) + ' l22 18 -22 18 -22 -18z" fill="' + (i === 1 ? C.ocre : b) + '"/>').join('') + flecos(64, 170, 112),
};
export function arte(p) {
  const a = C[p.arte.a], b = C[p.arte.b];
  return '<svg viewBox="0 0 240 204" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="204" fill="' + C.crudo + '"/>' + d[p.arte.tipo](a, b) + '</svg>';
}
