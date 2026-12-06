'use strict';
/* ================= icons ================= */
const IC = {
  home:'<path d="M4 11l8-7 8 7v9H4z"/>', plus:'<path d="M12 5v14M5 12h14"/>', chart:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
  body:'<circle cx="12" cy="5" r="2.6"/><path d="M8 21l1-8h6l1 8M6.5 10.5L12 9l5.5 1.5"/>',
  food:'<path d="M5 19c8 1 14-5 14-14C10 5 4 10 5 19zM5 19l8-8"/>', dumbbell:'<path d="M3 10v4M6 8v8M18 8v8M21 10v4M6 12h12"/>',
  steps:'<path d="M8 3c1.6 0 2 1.7 2 3.7S9.4 10 8 10 6 8.7 6 6.7 6.4 3 8 3zM16 9c1.6 0 2 1.7 2 3.7S17.4 16 16 16s-2-1.3-2-3.3.4-3.7 2-3.7zM7 13h2M15 19h2"/>',
  sleep:'<path d="M20 14A8 8 0 1110 4a6.5 6.5 0 0010 10z"/>', gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  check:'<path d="M5 12l4 4 10-10"/>', flame:'<path d="M12 3c3 4 5 6 5 10a5 5 0 01-10 0c0-2 1-4 2-5 0 2 1 3 2 3 0-3 0-5 1-8z"/>',
  crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>', star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  calendar:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>', pin:'<path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', bolt:'<path d="M13 3l-7 11h6l-1 7 7-11h-6z"/>',
  medal:'<circle cx="12" cy="14" r="6"/><path d="M8 3l4 5 4-5"/>', lotus:'<path d="M12 20c-4 0-8-2-9-6 3 0 6 1 9 6zm0 0c4 0 8-2 9-6-3 0-6 1-9 6zm0 0c-2-3-2-9 0-14 2 5 2 11 0 14z"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4c0 3 2 5 4 5M16 6h4c0 3-2 5-4 5M12 13v4M8 20h8"/>', ruler:'<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>',
  scale:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 10a3 3 0 016 0z"/>', heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',
  camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', chart2:'<path d="M4 20h16M7 20V10M12 20V4M17 20v-7"/>',
  sync:'<path d="M4 12a8 8 0 0114-5l2-2v6h-6l2-2a5 5 0 10.9 6"/>', trash:'<path d="M5 7h14M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  ring:'<circle cx="12" cy="14" r="6"/><path d="M9 4l3 4 3-4z"/>', flip:'<path d="M4 12a8 8 0 0114-5l2-2v6h-6l2-2a5 5 0 10.9 6"/>',
  chev:'<path d="M9 6l6 6-6 6"/>', back:'<path d="M15 6l-6 6 6 6"/>', share:'<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>', edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
};
const icon = (n, stroke='#fff', w=1.7) => `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${IC[n] || ''}</svg>`;

/* ================= mannequin ================= */
// Proportions from 1.80 m, legs ~47% of height. Units: 426 = 180 cm.
const M_HALF = "M100,64 L91,64 C91,72 90,78 88,83 C80,87 66,88 58,93 C52,97 50,104 50,112 C49,130 47,150 45,170 C43,190 41,212 40,232 C39,248 39,262 42,274 C44,280 48,280 49,274 C50,262 50,248 51,234 C53,214 57,192 61,172 C64,152 68,132 72,114 C71,122 70,128 70,132 C71,138 72,142 73,146 C74,156 75,164 75,171 C75,180 73,188 71,194 C67,204 62,212 61,220 C60,228 60,238 61,248 C62,275 64,300 67,318 C68,328 67,336 66,344 C64,356 66,378 72,398 C76,408 79,414 79,420 C78,430 81,437 86,437 C90,437 93,433 93,426 C93,414 94,404 94,394 C94,372 93,356 95,342 C96,332 97,324 97,316 C98,290 99,262 99,244 C99,238 99.5,235 100,234 Z";
const M_HEAD = "M100,10 C114,10 118,24 117,37 C116,53 109,64 100,64 C91,64 84,53 83,37 C82,24 86,10 100,10Z";
const M_BUST = "M70,112 C64,132 74,146 88,145 C95,144 99,138 99,131 L99,114 C90,110 80,110 70,112Z";
const M_GLUTE = "M62,200 C56,222 64,244 86,246 C95,247 100,242 100,236 L100,200 C88,196 74,196 62,200Z";
const ARM_PAIRS = [8, 31]; // pair indices of the arm inside M_HALF

function torsoFactor(F, y){
  const hg = (F.hips + F.glutes) / 2;
  const A = [[96,1],[112,F.bust],[134,F.bust],[148,F.upperAbs],[171,F.waist],[192,F.belly],[214,hg],[234,hg],[262,F.thigh],[318,F.knee],[356,F.calf],[398,F.calf],[422,1]];
  if (y <= A[0][0]) return 1; if (y >= A[A.length-1][0]) return 1;
  for (let i = 1; i < A.length; i++) if (y <= A[i][0]) { const [y0,f0] = A[i-1], [y1,f1] = A[i]; return f0 + (f1-f0) * (y-y0)/(y1-y0); }
  return 1;
}
function armCenter(y){ const A = [[100,61],[172,53],[232,46],[282,45]]; if (y <= 100) return 61; if (y >= 282) return 45;
  for (let i = 1; i < A.length; i++) if (y <= A[i][0]) { const [y0,x0] = A[i-1], [y1,x1] = A[i]; return x0 + (x1-x0)*(y-y0)/(y1-y0); } return 45; }
function tfPoint(x, y, F, arm){ if (arm) { const c = armCenter(y); return [c + (x-c)*F.arm, y]; } return [100 - (100-x)*torsoFactor(F, y), y]; }
function tfPath(d, F, armRange){
  let pi = 0; const toks = d.match(/[MLCZ]|-?\d*\.?\d+/g); const out = []; let i = 0;
  while (i < toks.length) {
    const t = toks[i];
    if (/[MLCZ]/.test(t)) { out.push(t); i++; continue; }
    const x = +toks[i], y = +toks[i+1]; i += 2;
    const arm = armRange && pi >= armRange[0] && pi <= armRange[1]; pi++;
    const [nx, ny] = tfPoint(x, y, F, arm); out.push(nx.toFixed(1) + ',' + ny.toFixed(1));
  }
  return out.join(' ').replace(/([MLC]) /g, '$1');
}
const ONE = {bust:1,upperAbs:1,waist:1,belly:1,hips:1,glutes:1,thigh:1,knee:1,calf:1,arm:1};

const MZ_FRONT = {shoulders:[55,104,8,10],chest:[84,124,12,9],biceps:[51,140,6,16],forearms:[44,205,5,18],upperAbs:[100,152,16,10,1],lowerAbs:[100,188,14,12,1],obliques:[78,176,5,14],abductors:[63,222,6,12],quads:[80,276,11,34],adductors:[93,262,4,22],calves:[72,365,6,22]};
const MZ_BACK = {shoulders:[55,104,8,10],upperBack:[82,128,15,18],triceps:[50,145,6,16],forearms:[44,205,5,18],lowerBack:[92,180,7,14],glutes:[82,222,17,19],abductors:[63,214,6,12],hamstrings:[82,284,10,30],adductors:[94,270,4,18],calves:[74,362,8,24]};
const MEAS_ZONES = {bust:[84,126,12,10],upperAbs:[100,148,22,7,1],waist:[100,171,24,7,1],belly:[100,192,28,9,1],hips:[64,214,6,12],glutes:[66,228,8,10],thigh:[79,262,12,22],knee:[82,320,8,8],calf:[72,360,6,18],arm:[52,140,6,16]};

let MQ = 0;
/* opts: back, muscles {k:0..1}, F factors, refF (compare outline), tags [{field,x,y,side,n,v,d}], zoneColors {field:'loss'|'gain'}, h, vb, ghost */
function mannequin(o = {}){
  const u = 'mq' + (MQ++), F = o.F || ONE, back = !!o.back;
  const half = tfPath(M_HALF, F, ARM_PAIRS);
  const mir = d => `<path d="${d}" transform="translate(200,0) scale(-1,1)"`;
  const bust = tfPath(M_BUST, F), glute = tfPath(M_GLUTE, F);
  if (o.ghost) return `<svg viewBox="${o.vb || '32 0 136 450'}" height="${o.h || 300}" style="overflow:visible"><g fill="rgba(255,210,190,.08)" stroke="rgba(255,230,220,.9)" stroke-width="1.2" stroke-dasharray="4 4"><path d="${half}"/>${mir(half)}/><path d="${M_HEAD}"/></g></svg>`;
  const zp = (z, col, op) => { const [x,y,rx,ry,c] = z; const p = tfPoint(x, y, F, false); const e = (cx) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${u}${col})" filter="url(#${u}b)" opacity="${op}"/>`; return c ? e(100) : e(p[0]) + e(200 - p[0]); };
  let zones = '';
  if (o.muscles) { const Z = back ? MZ_BACK : MZ_FRONT; for (const k in o.muscles) if (Z[k] && o.muscles[k] > .05) zones += zp(Z[k], 'g', clamp(.35 + o.muscles[k]*.65, 0, 1)); }
  if (o.zoneColors) for (const k in o.zoneColors) if (MEAS_ZONES[k]) zones += zp(MEAS_ZONES[k], o.zoneColors[k] === 'gain' ? 'y' : 'g', .9);
  const vol = back
    ? `<path d="${glute}" fill="url(#${u}r)"/>${mir(glute)} fill="url(#${u}r)"/>
       <path d="M100,90 C99,130 99,170 100,200" stroke="rgba(120,40,25,.28)" fill="none" stroke-width="1.6" filter="url(#${u}sb)"/>
       <path d="M100,214 L100,246" stroke="rgba(120,40,25,.35)" stroke-width="1.4" filter="url(#${u}sb)"/>`
    : `<path d="${bust}" fill="url(#${u}r)"/>${mir(bust)} fill="url(#${u}r)"/>
       <ellipse cx="100" cy="182" rx="1.5" ry="2.4" fill="rgba(120,40,25,.45)"/>
       <path d="M62,214 C78,222 92,230 100,234 C108,230 122,222 138,214" stroke="rgba(120,40,25,.22)" fill="none" stroke-width="1.4" filter="url(#${u}sb)"/>`;
  const shine = `<g fill="none" stroke="#fff" stroke-linecap="round" filter="url(#${u}hb)">
   <path d="M90,18 C86,26 85,36 86,46" stroke-width="3.4" opacity=".95"/>
   <path d="M55,114 C52,140 49,170 46,200" stroke-width="2.6" opacity=".85"/>
   <path d="M145,114 C148,140 151,170 154,200" stroke-width="1.6" opacity=".4"/>
   ${back ? '' : '<path d="M79,122 C76,127 76,132 79,137" stroke-width="3.2" opacity=".95"/><path d="M121,124 C123,128 123,132 121,136" stroke-width="2" opacity=".55"/><path d="M95,158 C93,168 93,176 95,186" stroke-width="1.6" opacity=".5"/>'}
   <path d="M77,150 C79,165 77,182 72,196" stroke-width="2.4" opacity=".8"/>
   <path d="M78,250 C77,280 78,300 80,316" stroke-width="3.4" opacity=".9"/>
   <path d="M122,250 C123,280 122,300 120,316" stroke-width="1.8" opacity=".5"/>
   <path d="M80,350 C80,372 82,392 84,410" stroke-width="2.6" opacity=".85"/>
   <path d="M120,350 C120,372 118,392 116,410" stroke-width="1.5" opacity=".45"/></g>`;
  let outline = '';
  if (o.refF) { const rh = tfPath(M_HALF, o.refF, ARM_PAIRS); outline = `<g fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1" stroke-dasharray="3 3"><path d="${rh}"/>${mir(rh)}/></g>`; }
  const tags = (o.tags || []).map(t => {
    const p = tfPoint(t.x, t.y, F, !!t.arm); const x = t.mirror ? 200 - p[0] : p[0];
    const L = t.side < 0, lx = L ? 26 : 174, tx = L ? 22 : 178, anc = L ? 'end' : 'start';
    const dcol = t.dc === 'loss' ? '#ffe1d4' : t.dc === 'gain' ? '#ffe9b0' : 'rgba(255,255,255,.75)';
    return `<g><circle cx="${x}" cy="${t.y}" r="2.6" fill="#fff"/><circle cx="${x}" cy="${t.y}" r="6" fill="#fff" opacity=".25"/>
      <path d="M${x},${t.y} L${lx},${t.y}" stroke="rgba(255,255,255,.55)" stroke-width=".8" stroke-dasharray="2 2"/>
      <text x="${tx}" y="${t.y-3}" text-anchor="${anc}" fill="#fff" font-size="14" font-weight="300">${t.n}</text>
      <text x="${tx}" y="${t.y+11}" text-anchor="${anc}" fill="${dcol}" font-size="12.5" font-weight="600">${t.v}</text></g>`; }).join('');
  return `<svg viewBox="${o.vb || '30 0 140 450'}" height="${o.h || 240}" style="overflow:visible;max-width:100%;filter:drop-shadow(0 0 12px rgba(255,140,95,.5)) drop-shadow(0 16px 16px rgba(40,10,5,.45))">
 <defs>
  <linearGradient id="${u}c" gradientUnits="userSpaceOnUse" x1="36" y1="0" x2="100" y2="0"><stop offset="0" stop-color="${back?'#5e2117':'#7a2e20'}"/><stop offset=".18" stop-color="${back?'#b4553b':'#c8664a'}"/><stop offset=".45" stop-color="${back?'#eb9e82':'#f6b499'}"/><stop offset=".75" stop-color="${back?'#f8c8b4':'#ffd9c9'}"/><stop offset="1" stop-color="${back?'#f2b59d':'#f7c2ad'}"/></linearGradient>
  <linearGradient id="${u}hd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b85a40"/><stop offset=".4" stop-color="#ffdccd"/><stop offset=".8" stop-color="#f0a98e"/><stop offset="1" stop-color="#9e4430"/></linearGradient>
  <linearGradient id="${u}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#4a170f" stop-opacity=".3"/></linearGradient>
  <radialGradient id="${u}r" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#ffe0d2" stop-opacity=".45"/><stop offset="1" stop-color="#a8462e" stop-opacity="0"/></radialGradient>
  <linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#ffb08c" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient>
  <radialGradient id="${u}g"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffb18e"/><stop offset=".75" stop-color="#ff5a2e" stop-opacity=".7"/><stop offset="1" stop-color="#ff3d1a" stop-opacity="0"/></radialGradient>
  <radialGradient id="${u}y"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ffe7a8"/><stop offset="1" stop-color="#f5c060" stop-opacity="0"/></radialGradient>
  <radialGradient id="${u}f"><stop offset="0" stop-color="#ffe0d0" stop-opacity=".95"/><stop offset="1" stop-color="#ff7a50" stop-opacity="0"/></radialGradient>
  <linearGradient id="${u}d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a3a28"/><stop offset=".35" stop-color="#ffe2d4"/><stop offset=".6" stop-color="#e79c80"/><stop offset="1" stop-color="#7a2e20"/></linearGradient>
  <filter id="${u}b"><feGaussianBlur stdDeviation="3.5"/></filter><filter id="${u}hb"><feGaussianBlur stdDeviation="1.1"/></filter><filter id="${u}sb"><feGaussianBlur stdDeviation="1.4"/></filter>
  <clipPath id="${u}k"><path d="${half}"/><path d="${half}" transform="translate(200,0) scale(-1,1)"/><path d="${M_HEAD}"/></clipPath>
 </defs>
 <ellipse cx="100" cy="442" rx="60" ry="12" fill="url(#${u}f)" opacity=".8"/>
 <ellipse cx="100" cy="439" rx="40" ry="6" fill="url(#${u}d)"/>
 <ellipse cx="100" cy="437.5" rx="40" ry="5.5" fill="none" stroke="rgba(255,255,255,.8)" stroke-width=".7"/>
 <g class="ring-spin" style="transform-origin:100px 440px"><ellipse cx="100" cy="440" rx="52" ry="9" fill="none" stroke="rgba(255,255,255,.45)" stroke-width=".7" stroke-dasharray="6 5"/></g>
 <path d="${half}" fill="url(#${u}c)" stroke="url(#${u}c)" stroke-width=".9"/>${mir(half)} fill="url(#${u}c)" stroke="url(#${u}c)" stroke-width=".9"/>
 <path d="${M_HEAD}" fill="url(#${u}hd)"/>
 <g clip-path="url(#${u}k)">
  <rect width="200" height="440" fill="url(#${u}v)"/>${vol}
  <g class="glow" style="mix-blend-mode:screen">${zones}</g>
  ${shine}
  <rect class="scan" x="0" y="-20" width="200" height="22" fill="url(#${u}s)"/>
 </g>
 ${outline}${tags}
</svg>`;
}
function bodyPair(muscles, h = 230){
  return `<div style="display:flex;justify-content:center;gap:4px">
    <div class="center">${mannequin({muscles, h})}<div class="lbl">Front</div></div>
    <div class="center">${mannequin({muscles, back:true, h})}<div class="lbl">Back</div></div></div>`;
}

/* ================= charts ================= */
function ring(pct, size = 80, label){
  const r = size*.4, c = 2*Math.PI*r, off = c*(1-clamp(pct,0,1)), h = size/2, id = 'rg'+(MQ++);
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ffd0b8"/></linearGradient><filter id="${id}f"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
   <circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="${size*.085}"/>
   <circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="#fff" stroke-width="${size*.085}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${h} ${h})" filter="url(#${id}f)" opacity=".8"/>
   <circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="url(#${id})" stroke-width="${size*.085}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${h} ${h})"/>
   <text x="${h}" y="${h+5}" text-anchor="middle" fill="#fff" font-size="${size*.19}" font-weight="300">${label ?? Math.round(pct*100)+'%'}</text></svg>`;
}
/* bars: [{v, label, goal, hi}] */
function bars(items, h = 90){
  const mx = Math.max(1, ...items.map(i => Math.max(i.v || 0, i.goal || 0)));
  return `<div style="display:flex;align-items:flex-end;gap:6px;height:${h+16}px">${items.map(i => {
    const bh = Math.max(3, (i.v || 0) / mx * h), gh = i.goal ? i.goal / mx * h : null, met = i.goal && i.v >= i.goal;
    return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;position:relative;height:100%;justify-content:flex-end">
      ${gh ? `<div style="position:absolute;left:-2px;right:-2px;bottom:${gh+16}px;border-top:1px dashed rgba(255,255,255,.55)"></div>` : ''}
      <div style="width:100%;height:${bh}px;border-radius:7px;background:linear-gradient(180deg,${met||i.hi?'#fff':'rgba(255,255,255,.85)'},rgba(255,255,255,${met||i.hi?.35:.18}));${met||i.hi?'box-shadow:0 0 12px rgba(255,255,255,.7)':''}"></div>
      <span style="font-size:10px;opacity:.75;height:12px">${i.label}</span></div>`; }).join('')}</div>`;
}
/* stacked: [{label, parts:{sport:min}}] */
function stacked(groups, h = 100){
  const tot = g => Object.values(g.parts).reduce((a,b) => a+b, 0);
  const mx = Math.max(1, ...groups.map(tot));
  return `<div style="display:flex;align-items:flex-end;gap:${groups.length > 14 ? 2 : 6}px;height:${h+16}px">${groups.map(g => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0">
    <div style="width:100%;display:flex;flex-direction:column-reverse;gap:2px">${Object.entries(g.parts).filter(([,v]) => v > 0).map(([s,v]) => `<div style="height:${Math.max(2, v/mx*h)}px;border-radius:5px;background:linear-gradient(180deg,${SPORTS[s].color},${SPORTS[s].color.startsWith('#') ? SPORTS[s].color+'88' : 'rgba(255,255,255,.2)'})"></div>`).join('')}</div>
    <span style="font-size:10px;opacity:.75;height:12px;white-space:nowrap">${g.label}</span></div>`).join('')}</div>`;
}
function legend(sports){ return `<div class="chips" style="gap:10px;margin-top:8px;font-size:11px">${sports.map(s => `<span style="display:inline-flex;align-items:center;gap:5px"><i style="width:8px;height:8px;border-radius:3px;background:${SPORTS[s].color}"></i>${SPORTS[s].name}</span>`).join('')}</div>`; }
/* line chart: series [{x:dateKey, y:number|null}]. Missing values (null or 0) leave a gap: the curve stops and restarts at the next value.
   Touch or drag on it to show a cursor with the exact value of each point. */
const CHARTS = {};
function line(series, {h = 200, goal = null, fmt = v => v.toFixed(1), unit = ''} = {}){
  const pts = series.filter(p => p.y != null && p.y !== 0 && !isNaN(p.y));
  if (pts.length < 2) return `<div class="empty small">${pts.length ? 'One entry so far. Your curve appears after the second one.' : 'No values yet for this one.'}</div>`;
  const W = 340, L = 34, R = 10, T = 14, B = 22, id = 'ch' + (MQ++);
  const xs = series.map(p => pdate(p.x).getTime()), ys = pts.map(p => p.y).concat(goal != null ? [goal] : []);
  const x0 = Math.min(...xs), x1 = Math.max(...xs); let y0 = Math.min(...ys), y1 = Math.max(...ys);
  const padY = Math.max((y1 - y0) * .12, .3); y0 -= padY; y1 += padY;
  const X = t => L + (t - x0) / ((x1 - x0) || 1) * (W - L - R), Y = v => T + (1 - (v - y0) / (y1 - y0)) * (h - T - B);
  // split into segments at missing values
  const segs = []; let cur = [];
  series.forEach((p, i) => { if (p.y == null || p.y === 0 || isNaN(p.y)) { if (cur.length) segs.push(cur); cur = []; } else cur.push([X(xs[i]), Y(p.y)]); });
  if (cur.length) segs.push(cur);
  const path = s => { let d = `M${s[0][0]},${s[0][1]}`; for (let i = 1; i < s.length; i++) { const [ax,ay] = s[i-1], [bx,by] = s[i], mx = (ax+bx)/2; d += ` C${mx},${ay} ${mx},${by} ${bx},${by}`; } return d; };
  const grid = [0, .5, 1].map(f => { const v = y0 + padY + (y1 - y0 - 2*padY) * f; return `<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(255,255,255,.14)"/><text x="${L-6}" y="${Y(v)+3.5}" text-anchor="end" fill="#fff" font-size="10" opacity=".7">${fmt(v)}</text>`; }).join('');
  const P = pts.map(p => ({X: X(pdate(p.x).getTime()), Y: Y(p.y), x: p.x, y: p.y}));
  CHARTS[id] = {P, fmt, unit, W, h};
  const last = P[P.length-1];
  return `<div class="chart hscroll" data-chart="${id}" style="position:relative;touch-action:pan-y;user-select:none;-webkit-user-select:none">
  <svg viewBox="0 0 ${W} ${h}" width="100%" style="display:block;overflow:visible"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="${id}f"><feGaussianBlur stdDeviation="2.5"/></filter></defs>
   ${grid}
   ${goal != null ? `<line x1="${L}" x2="${W-R}" y1="${Y(goal)}" y2="${Y(goal)}" stroke="rgba(255,255,255,.7)" stroke-dasharray="4 4"/><text x="${W-R}" y="${Y(goal)-5}" text-anchor="end" fill="#fff" font-size="10" opacity=".9">goal ${fmt(goal)}</text>` : ''}
   ${segs.map(s => s.length > 1 ? `<path d="${path(s)} L${s[s.length-1][0]},${h-B} L${s[0][0]},${h-B}Z" fill="url(#${id}g)"/><path d="${path(s)}" fill="none" stroke="#fff" stroke-width="3" filter="url(#${id}f)" opacity=".8"/><path d="${path(s)}" fill="none" stroke="#fff" stroke-width="2"/>` : '').join('')}
   ${P.map(p => `<circle cx="${p.X}" cy="${p.Y}" r="3" fill="#fff"/>`).join('')}
   <circle cx="${last.X}" cy="${last.Y}" r="9" fill="#fff" opacity=".28"/>
   <text x="${L}" y="${h-5}" fill="#fff" font-size="10" opacity=".75">${fmtShort(series[0].x)}</text><text x="${W-R}" y="${h-5}" text-anchor="end" fill="#fff" font-size="10" opacity=".75">${fmtShort(series[series.length-1].x)}</text>
   <g class="cur" style="display:none"><line x1="0" x2="0" y1="${T-6}" y2="${h-B}" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 3"/><circle r="6.5" fill="#fff" stroke="rgba(196,83,47,.9)" stroke-width="2.5"/></g>
  </svg>
  <div class="tip glass" style="position:absolute;top:-6px;left:0;padding:6px 10px;border-radius:12px;font-size:12px;white-space:nowrap;pointer-events:none;display:none;transform:translateX(-50%)"></div>
  <div class="small muted center" style="margin-top:4px">Touch the curve to see each value</div></div>`;
}
function chartScrub(el, clientX){
  const c = CHARTS[el.dataset.chart]; if (!c) return;
  const r = el.getBoundingClientRect(), sx = (clientX - r.left) / r.width * c.W;
  let best = c.P[0]; c.P.forEach(p => { if (Math.abs(p.X - sx) < Math.abs(best.X - sx)) best = p; });
  const g = el.querySelector('.cur'); g.style.display = '';
  g.querySelector('line').setAttribute('x1', best.X); g.querySelector('line').setAttribute('x2', best.X);
  g.querySelector('circle').setAttribute('cx', best.X); g.querySelector('circle').setAttribute('cy', best.Y);
  const tip = el.querySelector('.tip'); tip.style.display = '';
  tip.innerHTML = `<b style="font-weight:600">${c.fmt(best.y)}${c.unit ? ' ' + c.unit : ''}</b> · ${fmtShort(best.x)} ${best.x.slice(0,4)}`;
  const px = best.X / c.W * r.width; tip.style.left = Math.min(r.width - tip.offsetWidth/2, Math.max(tip.offsetWidth/2, px)) + 'px';
  if (navigator.vibrate) try { navigator.vibrate(5); } catch(e) {}
}
