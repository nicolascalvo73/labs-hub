const C = {"negro":"#0c0b0b","sangre":"#d7261e","hueso":"#f2efe9","gris":"#2a2726","ceniza":"#8f8984","crema":"#e9dfcf","verde":"#3e5a46","jean":"#3d5679"};
const d = {
  remera: (c) => '<path d="M70 50 l30 -10 q20 14 40 0 l30 10 l26 34 l-24 16 l-12 -12 v96 h-80 v-96 l-12 12 l-24 -16z" fill="' + c + '"/><path d="M100 40 q20 18 40 0" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="5"/>',
  musculosa: (c) => '<path d="M88 40 q10 30 32 30 q22 0 32 -30 l10 4 q-8 30 4 50 v90 h-92 v-90 q12 -20 4 -50z" fill="' + c + '"/>',
  buzo: (c) => '<path d="M66 60 l32 -14 h44 l32 14 l26 72 l-22 8 l-16 -48 v90 h-84 v-90 l-16 48 l-22 -8z" fill="' + c + '"/><path d="M98 46 q22 -34 44 0 q-4 18 -22 18 q-18 0 -22 -18z" fill="' + c + '" stroke="#000" stroke-opacity=".2" stroke-width="3"/><rect x="94" y="130" width="52" height="28" rx="4" fill="#000" opacity=".15"/><path d="M112 64 v22 M128 64 v22" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>',
  jean: (c) => '<path d="M84 36 h72 l10 150 h-34 l-12 -110 l-12 110 h-34z" fill="' + c + '"/><rect x="84" y="36" width="72" height="12" fill="#000" opacity=".18"/><path d="M120 48 v22" stroke="#e3b35a" stroke-width="2" stroke-dasharray="3 3"/><path d="M92 50 q8 16 22 14 M148 50 q-8 16 -22 14" stroke="#e3b35a" stroke-width="2" fill="none" stroke-dasharray="3 3"/>',
  jogger: (c) => '<path d="M86 36 h68 l8 140 h-30 l-12 -100 l-12 100 h-30z" fill="' + c + '"/><rect x="86" y="36" width="68" height="14" fill="#000" opacity=".2"/><rect x="78" y="168" width="30" height="12" fill="#000" opacity=".2"/><rect x="132" y="168" width="30" height="12" fill="#000" opacity=".2"/><path d="M114 50 l-4 16 M126 50 l4 16" stroke="#fff" stroke-width="2"/>',
  campera: (c) => '<path d="M66 54 l34 -14 h40 l34 14 l22 90 l-24 6 l-12 -60 v84 h-80 v-84 l-12 60 l-24 -6z" fill="' + c + '"/>' + [70, 96, 122, 148].map((y) => '<path d="M86 ' + y + ' h68" stroke="#000" stroke-opacity=".18" stroke-width="3"/>').join('') + '<path d="M120 42 v132" stroke="#000" stroke-opacity=".35" stroke-width="3"/>',
};
export function arte(p) {
  return '<svg viewBox="0 0 240 204" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="204" fill="#1d1a19"/><text x="226" y="196" text-anchor="end" font-family="Anton, sans-serif" font-size="58" fill="#fff" opacity=".04">T</text>' + d[p.arte.tipo](C[p.arte.c]) + '</svg>';
}
