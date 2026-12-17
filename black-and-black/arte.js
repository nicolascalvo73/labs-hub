const C = {"negro":"#0a0a0a","blanco":"#f5f5f2","gris":"#7a7a76","grafito":"#1c1c1b","carbon":"#2c2c2a","humo":"#d4d4cf"};
const contra = (c) => (c === C.blanco || c === C.humo ? '#00000030' : '#ffffff24');
const d = {
  remera: (c) => '<path d="M64 52 l34 -12 q22 12 44 0 l34 12 l22 36 l-26 14 l-10 -14 v92 h-84 v-92 l-10 14 l-26 -14z" fill="' + c + '" stroke="' + contra(c) + '"/>',
  buzo: (c) => '<path d="M68 56 l30 -14 q22 10 44 0 l30 14 l24 84 l-22 6 l-14 -54 v92 h-80 v-92 l-14 54 l-22 -6z" fill="' + c + '"/><rect x="80" y="176" width="80" height="12" fill="#000" opacity=".18"/>',
  camisa: (c) => '<path d="M70 52 l30 -12 l20 14 l20 -14 l30 12 l20 90 l-20 4 l-12 -56 v100 h-76 v-100 l-12 56 l-20 -4z" fill="' + c + '" stroke="#00000030"/><path d="M120 54 v134" stroke="#00000030" stroke-width="2"/>' + [74, 98, 122, 146, 170].map((y) => '<circle cx="124" cy="' + y + '" r="2.6" fill="#00000040"/>').join(''),
  top: (c) => '<path d="M92 44 h12 q16 30 32 0 h12 l6 60 l8 82 h-84 l8 -82z" fill="' + c + '"/>',
  wide: (c) => '<path d="M86 34 h68 l26 154 h-50 l-10 -110 l-10 110 h-50z" fill="' + c + '"/><rect x="86" y="34" width="68" height="12" fill="#000" opacity=".3"/>',
  short: (c) => '<path d="M80 60 h80 l10 84 h-44 l-6 -40 l-6 40 h-44z" fill="' + c + '"/><path d="M70 144 h44 M126 144 h44" stroke="#9a9a94" stroke-width="3" stroke-dasharray="2 3"/>',
  gorra: (c) => '<path d="M70 120 q0 -60 54 -60 q54 0 54 60z" fill="' + c + '"/><path d="M124 120 q60 -6 90 12 q-40 14 -90 0z" fill="' + c + '" stroke="' + contra(c) + '"/><circle cx="124" cy="62" r="5" fill="' + c + '" stroke="' + contra(c) + '"/>',
  tote: (c) => '<path d="M94 74 q0 -40 26 -40 q26 0 26 40" fill="none" stroke="' + C.negro + '" stroke-width="5"/><rect x="74" y="72" width="92" height="110" fill="' + c + '"/><text x="120" y="134" text-anchor="middle" font-family="Syne, sans-serif" font-weight="800" font-size="16" fill="' + C.negro + '">B&amp;B</text>',
};
export function arte(p) {
  return '<svg viewBox="0 0 240 204" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="204" fill="#ebebe7"/><rect x="120" width="120" height="204" fill="#e2e2dd"/>' + d[p.arte.tipo](C[p.arte.c]) + '</svg>';
}
