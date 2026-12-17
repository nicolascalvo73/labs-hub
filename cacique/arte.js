const C = {"carbon":"#141312","carbon2":"#1d1b19","acero":"#c9ccd1","aceroOsc":"#8d9198","brasa":"#e0632a","cuero":"#8b5a3c","madera":"#6b4128","asta":"#d8cbb3","hueso":"#efe8da"};
const caboCol = { madera: C.madera, asta: C.asta, negro: '#2b2b2b' };
const hoja = (d) => '<path d="' + d + '" fill="#cfd2d7"/><path d="' + d + '" fill="url(#g)" opacity=".55"/>';
const defs = '<defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#6f737a"/></linearGradient></defs>';
const cabo = (x, y, w, h, col) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h / 2.6 + '" fill="' + col + '"/>' +
  '<circle cx="' + (x + w * 0.28) + '" cy="' + (y + h / 2) + '" r="3.5" fill="#d9dce0"/><circle cx="' + (x + w * 0.72) + '" cy="' + (y + h / 2) + '" r="3.5" fill="#d9dce0"/>';
const d = {
  criollo: (k) => cabo(28, 92, 78, 22, k) + hoja('M104 94 L196 98 Q214 102 206 110 Q170 116 104 114z'),
  asador: (k) => cabo(18, 92, 66, 20, k) + hoja('M82 92 L210 98 Q228 104 214 110 Q160 116 82 112z'),
  verijero: (k) => cabo(50, 92, 64, 22, k) + hoja('M112 95 L170 99 Q184 103 176 109 Q150 114 112 113z') + '<rect x="46" y="128" width="136" height="12" rx="6" fill="' + C.cuero + '" opacity=".8"/>',
  carnicero: (k) => cabo(22, 92, 66, 22, k) + hoja('M86 82 L206 86 Q220 92 214 104 Q196 124 86 116z'),
  deshuesador: (k) => cabo(30, 94, 70, 20, k) + hoja('M98 98 L196 96 Q210 98 200 104 Q160 112 98 112z'),
  chaira: (k) => cabo(26, 92, 64, 22, k) + '<rect x="86" y="88" width="10" height="30" rx="3" fill="#9a9ea5"/><rect x="94" y="99" width="118" height="8" rx="4" fill="#b9bdc3"/>' + Array.from({ length: 18 }, (_, i) => '<line x1="' + (100 + i * 6) + '" x2="' + (100 + i * 6) + '" y1="99" y2="107" stroke="#8d9198" stroke-width="1"/>').join(''),
  set: (k) => '<rect x="30" y="54" width="180" height="104" rx="10" fill="' + C.cuero + '"/><path d="M36 60 h168" stroke="#b37d58" stroke-dasharray="4 4" stroke-width="2"/>' + cabo(42, 76, 58, 18, k) + hoja('M98 78 L184 82 Q198 86 190 92 Q160 96 98 94z') + cabo(42, 120, 58, 18, k) + '<path d="M98 126 h60 M158 122 h34 M158 130 h34 M158 126 v0" stroke="#cfd2d7" stroke-width="5" stroke-linecap="round"/>',
  tabla: (k) => '<rect x="24" y="48" width="192" height="116" rx="14" fill="#a77a4f"/><rect x="36" y="60" width="168" height="92" rx="8" fill="none" stroke="#7d5634" stroke-width="4"/><path d="M50 80 q60 -10 120 6 M56 126 q70 10 130 -6" stroke="#8f6640" stroke-width="2" fill="none"/>' + cabo(46, 134, 52, 14, k) + hoja('M96 135 L176 138 Q188 141 182 146 Q150 150 96 149z'),
};
export function arte(p) {
  return '<svg viewBox="0 0 240 204" xmlns="http://www.w3.org/2000/svg">' + defs + '<rect width="240" height="204" fill="#1f1c19"/><ellipse cx="120" cy="170" rx="90" ry="10" fill="#000" opacity=".35"/>' + d[p.arte.tipo](caboCol[p.arte.cabo]) + '</svg>';
}
