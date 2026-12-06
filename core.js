'use strict';
/* ================= utils ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pdate = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d); };
const todayKey = () => dkey(new Date());
const addDays = (k, n) => { const d = pdate(k); d.setDate(d.getDate()+n); return dkey(d); };
const daysBetween = (a, b) => Math.round((pdate(b) - pdate(a)) / 864e5);
const weekStart = k => { const d = pdate(k); const wd = (d.getDay()+6)%7; d.setDate(d.getDate()-wd); return dkey(d); };
const monthStart = k => k.slice(0,8)+'01';
const daysInMonth = k => { const d = pdate(k); return new Date(d.getFullYear(), d.getMonth()+1, 0).getDate(); };
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MON = MONTHS.map(m => m.slice(0,3));
const WD = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const fmtLong = k => { const d = pdate(k); return `${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
const fmtShort = k => { const d = pdate(k); return `${d.getDate()} ${MON[d.getMonth()]}`; };
const fmtN = (n, dec=0) => n == null || isNaN(n) ? '—' : Number(n).toLocaleString('en-US', {minimumFractionDigits:dec, maximumFractionDigits:dec});
const sgn = (n, dec=1) => n == null ? '' : (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n).toFixed(dec);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const num = v => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
function parseDuration(s){
  if (s == null || s === '') return null;
  s = String(s).trim().replace(',', '.');
  if (s.includes(':')) { const p = s.split(':').map(Number); if (p.some(isNaN)) return null;
    return p.length === 3 ? p[0]*60 + p[1] + p[2]/60 : p[0] + p[1]/60; }
  const n = parseFloat(s); return isNaN(n) ? null : n;
}
const fmtDur = m => { if (m == null) return '—'; const h = Math.floor(m/60), mm = Math.round(m%60); return h ? `${h}h${pad(mm)}` : `${mm} min`; };
const fmtPace = (min, km) => { if (!min || !km) return '—'; const p = min/km; let mm = Math.floor(p), ss = Math.round((p-mm)*60); if (ss === 60) { mm++; ss = 0; } return `${mm}:${pad(ss)} /km`; };

/* ================= definitions ================= */
const MFIELDS = [
  ['bust','Bust','cm'],['upperAbs','Upper abs','cm'],['waist','Waist','cm'],['belly','Belly','cm'],
  ['hips','Hips','cm'],['glutes','Glutes','cm'],['thigh','Thigh','cm'],['knee','Knee','cm'],
  ['calf','Calf','cm'],['arm','Arm','cm'],['weight','Weight','kg']];
const MLABEL = Object.fromEntries(MFIELDS.map(f => [f[0], f[1]]));

const MUSCLES = {shoulders:'Shoulders',chest:'Chest',biceps:'Biceps',triceps:'Triceps',forearms:'Forearms',upperAbs:'Upper abs',lowerAbs:'Lower abs',obliques:'Obliques',upperBack:'Upper back',lowerBack:'Lower back',glutes:'Glutes',abductors:'Outer hips',quads:'Quads',hamstrings:'Hamstrings',adductors:'Inner thighs',calves:'Calves'};

const SPORTS = {
  pilates:{name:'Pilates', color:'#ffb8cc'},
  home:{name:'Home workout', color:'#ffffff'},
  incline:{name:'Incline walk', color:'#ffd59e'},
  japanese:{name:'Japanese walk', color:'#fff0c9'},
  running:{name:'Running', color:'#ffcdb8'},
  rest:{name:'Rest and stretch', color:'rgba(255,255,255,.45)'},
};
const SPORT_MUSCLES = {
  running:{quads:.8,hamstrings:.7,calves:.9,glutes:.6,lowerAbs:.3,obliques:.2},
  incline:{glutes:.85,hamstrings:.6,calves:.8,quads:.5,lowerBack:.2},
  japanese:{quads:.65,calves:.75,glutes:.55,hamstrings:.45},
  rest:{},
};
const PILATES_ZONES = {
  'Abs':{upperAbs:1,lowerAbs:1,obliques:.8},
  'Glutes':{glutes:1,abductors:.8},
  'Legs':{quads:.7,hamstrings:.7,adductors:.8,calves:.4},
  'Arms':{biceps:.6,triceps:.8,shoulders:.6},
  'Back':{upperBack:.7,lowerBack:.8},
  'Full body':{upperAbs:.7,lowerAbs:.7,obliques:.5,glutes:.6,quads:.5,hamstrings:.4,shoulders:.4,upperBack:.4,lowerBack:.5,adductors:.4,abductors:.4},
};
const EXERCISES = {
  'Glute bridge':{glutes:1,hamstrings:.5,lowerAbs:.3},
  'Hip thrust':{glutes:1,hamstrings:.5,quads:.3},
  'Squat':{quads:1,glutes:.8,adductors:.4,lowerBack:.3},
  'Sumo squat':{adductors:.9,glutes:.8,quads:.7},
  'Lunge':{quads:.9,glutes:.8,hamstrings:.4},
  'Bulgarian split squat':{quads:1,glutes:.9,adductors:.3},
  'Step-up':{quads:.8,glutes:.8},
  'Wall sit':{quads:1,glutes:.3},
  'Donkey kick':{glutes:1,hamstrings:.3},
  'Fire hydrant':{abductors:1,glutes:.7},
  'Clamshell':{abductors:1,glutes:.5},
  'Band side walk':{abductors:1,glutes:.7},
  'Inner thigh lift':{adductors:1},
  'Romanian deadlift':{hamstrings:1,glutes:.8,lowerBack:.6},
  'Good morning':{hamstrings:.8,lowerBack:.8,glutes:.5},
  'Calf raise':{calves:1},
  'Push-up':{chest:1,triceps:.7,shoulders:.6,upperAbs:.3},
  'Knee push-up':{chest:.9,triceps:.6,shoulders:.5},
  'Tricep dip':{triceps:1,shoulders:.4,chest:.3},
  'Tricep kickback':{triceps:1},
  'Bicep curl':{biceps:1,forearms:.5},
  'Hammer curl':{biceps:.8,forearms:.8},
  'Shoulder press':{shoulders:1,triceps:.5},
  'Lateral raise':{shoulders:1},
  'Front raise':{shoulders:.9},
  'Bent-over row':{upperBack:1,biceps:.5,shoulders:.3},
  'Reverse fly':{upperBack:.9,shoulders:.7},
  'Superman':{lowerBack:1,glutes:.4,upperBack:.4},
  'Plank':{upperAbs:.8,lowerAbs:.8,obliques:.5,shoulders:.4},
  'Side plank':{obliques:1,abductors:.4,shoulders:.3},
  'Crunch':{upperAbs:1,lowerAbs:.4},
  'Reverse crunch':{lowerAbs:1,upperAbs:.3},
  'Leg raise':{lowerAbs:1},
  'Dead bug':{lowerAbs:.8,upperAbs:.6},
  'Russian twist':{obliques:1,upperAbs:.4},
  'Bicycle crunch':{obliques:.9,upperAbs:.6,lowerAbs:.6},
  'Mountain climber':{lowerAbs:.7,shoulders:.5,quads:.4},
  'Burpee':{quads:.6,chest:.5,shoulders:.5,upperAbs:.4,glutes:.4},
  'Jumping jacks':{calves:.6,shoulders:.3,abductors:.5},
};

const MESSAGES = [
  "Every step today is a step toward that dress.","You don't have to be extreme, just consistent.","Future you, in that dress, is already proud of you.",
  "Small steps, big day. Keep going.","Show up for yourself today. That's all it takes.","Strong, glowing, ready. One day at a time.",
  "The best project you'll ever work on is you.","Discipline is choosing what you want most over what you want now.","You're building the body you'll walk down the aisle in.",
  "Progress, not perfection.","Your only competition is who you were last Thursday.","Drink your water, hit your steps, sleep well. Magic happens.",
  "Slow progress is still progress.","Be proud of how far you've come, and excited for where you're going.","Today counts. Make it count.",
  "Glow is a habit, not a moment.","She believed she could, so she did.","One more walk, one more rep, one more day closer.",
  "Your body hears everything your mind says. Be kind.","Fall in love with taking care of yourself.","Consistency beats intensity, every single time.",
  "Picture the moment you see yourself in the mirror at the fitting.","You are doing this for you. And it shows.","Rest is part of the plan, not a break from it.",
  "Make yourself a priority today.","A little better than yesterday is enough.","You've already done the hardest part: you started.",
  "Every healthy choice is a vote for the woman you're becoming.","It's not about being perfect. It's about effort.","Breathe, move, glow.",
  "Your dress is waiting. So is the confident version of you.","Strong is beautiful.","Don't count the days, make the days count.",
  "Healthy habits, happy heart.","Take the stairs. Future you says thanks.","Tiny wins add up to big transformations.",
  "Trust the process. Thursday will show it.","You're not starting over, you're continuing.","Choose the walk. Choose you.",
  "The glow-up is happening, even when you can't see it yet.","Feel good first. The rest follows.","You are worth the effort.",
  "Nothing changes if nothing changes. Today, change something small.","Celebrate every centimetre.","Your pace, your journey, your dress.",
  "Hydrate, move, rest, repeat.","Today's effort is tomorrow's confidence.","You've got 7k steps in you. Probably 10k.",
  "Make your bridal glow a daily ritual.","Not a diet, a lifestyle you love.","When it gets hard, remember why you started.",
  "You're becoming your dream version, one habit at a time.","Good things take time. Great things take Thursdays.","Move because you love your body, not because you don't.",
  "Every sunrise is a new start.","Sweat now, sparkle later.","Commit to yourself like you committed to forever.",
  "Your future self is cheering for you right now.","Keep the promise you made to yourself.","Walk tall. You've earned it."
];

/* ================= state ================= */
const KEY = 'bridemode_v1';
function defaultState(){
  return { v:1,
    settings:{ name:'', startDate:'2026-12-03', fittingDate:'2027-05-01', weddingDate:'2028-06-15', weddingApprox:true, goalWeight:63, height:180 },
    days:{}, sessions:[],
    measurements:[],
    photos:[], badges:{}, lastBackup:null };
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || defaultState(); } catch(e) { S = defaultState(); }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) { toast('Storage is full. Export a backup.'); } }
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{});

function day(k){ return S.days[k] || (S.days[k] = {}); }
const peekDay = k => S.days[k] || {};

/* ================= photos (IndexedDB) ================= */
const PDB = { db:null,
  open(){ return this.db ? Promise.resolve(this.db) : new Promise((res, rej) => { const r = indexedDB.open('bridemode', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('photos');
    r.onsuccess = () => { this.db = r.result; res(this.db); }; r.onerror = () => rej(r.error); }); },
  async put(id, blob){ const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('photos','readwrite'); t.objectStore('photos').put(blob, id); t.oncomplete = res; t.onerror = () => rej(t.error); }); },
  async get(id){ const db = await this.open(); return new Promise(res => { const r = db.transaction('photos').objectStore('photos').get(id); r.onsuccess = () => res(r.result); r.onerror = () => res(null); }); },
  async del(id){ const db = await this.open(); return new Promise(res => { const t = db.transaction('photos','readwrite'); t.objectStore('photos').delete(id); t.oncomplete = res; }); },
};
const urlCache = {};
async function photoURL(id){ if (urlCache[id]) return urlCache[id]; const b = await PDB.get(id); if (!b) return ''; return urlCache[id] = URL.createObjectURL(b); }

/* ================= measurements ================= */
const measSorted = () => S.measurements.slice().sort((a,b) => a.date < b.date ? -1 : 1);
const latestMeas = () => { const m = measSorted(); return m[m.length-1]; };
const hasVal = (m, f) => m[f] != null && m[f] !== 0 && !isNaN(m[f]);
function valOnOrBefore(field, k){ const m = measSorted(); for (let i = m.length-1; i >= 0; i--) if (m[i].date <= k && hasVal(m[i], field)) return m[i]; return null; }
function firstWith(field){ return measSorted().find(m => hasVal(m, field)) || null; }
function latestWith(field){ const m = measSorted(); for (let i = m.length-1; i >= 0; i--) if (hasVal(m[i], field)) return m[i]; return null; }
/* reference entry for comparison modes */
function refEntry(field, mode){
  const cur = latestWith(field); if (!cur) return null;
  if (mode === 'start') { const f = firstWith(field); return f && f.date !== cur.date ? f : null; }
  if (mode === 'week') return valOnOrBefore(field, addDays(cur.date, -1));
  if (mode === 'month') { const r = valOnOrBefore(field, addDays(cur.date, -28)); return r; }
  return null;
}
function deltaFor(field, mode){ const cur = latestWith(field), ref = refEntry(field, mode); if (!cur || !ref) return null; return +(cur[field] - ref[field]).toFixed(1); }
function factors(atEntryResolver){
  // ratio of value (resolved) to baseline per field for the mannequin
  const F = {};
  for (const [f] of MFIELDS) { if (f === 'weight') continue;
    const base = firstWith(f), cur = atEntryResolver(f);
    F[f] = base && cur ? clamp(cur[f] / base[f], .7, 1.3) : 1; }
  return F;
}
const currentFactors = () => factors(f => latestWith(f));
const refFactors = mode => factors(f => refEntry(f, mode) || latestWith(f));

/* ================= weight & pace ================= */
function startWeight(){ const f = firstWith('weight'); return f ? f.weight : null; }
function currentWeight(){ const l = latestWith('weight'); return l ? l.weight : null; }
function expectedWeight(k){
  const s = S.settings, w0 = startWeight(); if (w0 == null) return null;
  const total = daysBetween(s.startDate, s.fittingDate); const t = clamp(daysBetween(s.startDate, k) / total, 0, 1);
  return w0 - (w0 - s.goalWeight) * t;
}
function weeklyPace(){ const s = S.settings, w0 = startWeight(); if (w0 == null) return null; const wks = daysBetween(s.startDate, s.fittingDate) / 7; return (w0 - s.goalWeight) / wks; }
function paceStatus(){
  const l = latestWith('weight'); if (!l) return {label:'Log your weight', cls:''};
  const exp = expectedWeight(l.date), d = l.weight - exp;
  if (l.weight <= S.settings.goalWeight) return {label:'Goal reached', cls:'ahead'};
  if (d < -0.3) return {label:'Ahead of pace', cls:'ahead'};
  if (d <= 0.4) return {label:'On pace', cls:'on'};
  return {label:'A bit behind, no stress', cls:'behind'};
}
function milestones(){
  const s = S.settings, w0 = startWeight(); if (w0 == null) return [];
  const out = [{date:s.startDate, label:'Start', w:w0, kind:'start'}];
  let d = pdate(s.startDate); d = new Date(d.getFullYear(), d.getMonth()+2, 0);
  while (dkey(d) < s.fittingDate) {
    const k = dkey(d); out.push({date:k, label:`End of ${MONTHS[d.getMonth()]}`, w:+expectedWeight(k).toFixed(1), kind:'m'});
    d = new Date(d.getFullYear(), d.getMonth()+2, 0);
  }
  out.push({date:s.fittingDate, label:'First fitting', w:s.goalWeight, kind:'goal'});
  if (s.weddingDate) out.push({date:s.weddingDate, label:'Wedding day', w:null, kind:'wedding'});
  return out;
}

/* ================= sessions & muscles ================= */
function sessionMuscles(se){
  const out = {}; const add = (map, k) => { for (const m in map) out[m] = (out[m] || 0) + map[m] * k; };
  const durK = clamp((se.duration || 30) / 45, .3, 1.4);
  if (se.sport === 'home') {
    (se.exercises || []).forEach(e => { const map = EXERCISES[e.name] || Object.fromEntries((e.muscles || []).map(m => [m, 1])); add(map, clamp((e.sets || 3) / 3.5, .3, 1.3)); });
  } else if (se.sport === 'pilates') {
    (se.zones && se.zones.length ? se.zones : ['Full body']).forEach(z => add(PILATES_ZONES[z] || {}, durK));
  } else add(SPORT_MUSCLES[se.sport] || {}, durK);
  for (const m in out) out[m] = clamp(out[m], 0, 1.6);
  return out;
}
const sessionsOn = k => S.sessions.filter(s => s.date === k);
const sessionsIn = (a, b) => S.sessions.filter(s => s.date >= a && s.date <= b);
function musclesIn(list){ const out = {}; list.forEach(s => { const m = s.muscles || sessionMuscles(s); for (const k in m) out[k] = (out[k] || 0) + m[k]; }); return out; }
function normalize(m){ const mx = Math.max(0, ...Object.values(m)); if (!mx) return {}; const o = {}; for (const k in m) o[k] = m[k] / mx; return o; }

/* ================= steps & habits ================= */
const stepGoal = k => peekDay(k).goal || (S.settings.defaultGoal || 10000);
const kmFromSteps = st => st * 0.00075;
function dayKm(k){ const d = peekDay(k); return d.km != null ? d.km : d.steps ? kmFromSteps(d.steps) : 0; }
function habits(k){
  const d = peekDay(k);
  return { food: !!d.food, workout: sessionsOn(k).length > 0, steps: (d.steps || 0) >= 7000, sleep: !!d.sleep };
}
const habitCount = k => Object.values(habits(k)).filter(Boolean).length;
function streak(){
  let n = 0, k = todayKey();
  if (habitCount(k) < 4) k = addDays(k, -1);
  while (habitCount(k) === 4) { n++; k = addDays(k, -1); }
  return n;
}
function stepStreak(){ let n = 0, k = todayKey(); if ((peekDay(k).steps || 0) < 7000) k = addDays(k, -1); while ((peekDay(k).steps || 0) >= 7000) { n++; k = addDays(k, -1); } return n; }
function parseCount(s){
  s = String(s || '').replace(/[\s\u00a0\u202f']/g, '');
  if (/^\d{1,3}([.,]\d{3})+$/.test(s)) return +s.replace(/[.,]/g, '');
  const n = parseFloat(s.replace(',', '.')); return isNaN(n) ? null : n;
}
function parseAnyDate(s){
  s = String(s || '').trim(); let m;
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return `${m[1]}-${pad(m[2])}-${pad(m[3])}`;
  if ((m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})/))) return `${m[3]}-${pad(m[2])}-${pad(m[1])}`;
  return null;
}
function importSteps(text){
  // accepts "BM|8421", "BM | 05/12/2026 | 8 421 | 6,2 | 310", "BM|2026-12-05|8421", "2026-12-05:8421", or a plain number (= today)
  let n = 0; const t = String(text || '').trim(); if (!t) return 0;
  const lines = t.split(/\n+/);
  for (const raw of lines) {
    const l = raw.trim(); if (!l) continue;
    if (/^BM\b/i.test(l)) {
      const parts = l.split('|').map(x => x.trim()).slice(1).filter(x => x !== '');
      let date = todayKey(); if (parts.length && parseAnyDate(parts[0])) date = parseAnyDate(parts.shift());
      const st = parseCount(parts[0]); if (st == null) continue;
      const d = day(date); d.steps = Math.round(st);
      const km = parseCount(parts[1]); if (km != null) d.km = +km.toFixed(2);
      const kc = parseCount(parts[2]); if (kc != null) d.kcal = Math.round(kc);
      n++; continue;
    }
    let m = l.match(/^(\d{4}-\d{2}-\d{2})[:=]([\d.,\s]+)/);
    if (m) { day(m[1]).steps = Math.round(parseCount(m[2])); n++; continue; }
    if (lines.length === 1) { // any text holding one number, e.g. "6420", "6 420", "6,420 steps", "6420.0 pas"
      const mm = l.match(/\d{1,3}(?:[\s\u00a0\u202f.,']\d{3})+(?![\d])|\d+(?:[.,]\d+)?/);
      const v = mm ? parseCount(mm[0]) : null; if (v != null && v < 200000) { day(todayKey()).steps = Math.round(v); n++; } }
  }
  if (n) save();
  return n;
}

/* ================= badges ================= */
function totals(){
  const ks = Object.keys(S.days); let km = 0; ks.forEach(k => km += dayKm(k));
  return { km, sessions: S.sessions.filter(s => s.sport !== 'rest').length,
    runs: S.sessions.filter(s => s.sport === 'running'), pilates: S.sessions.filter(s => s.sport === 'pilates').length };
}
function maxRun(pred){ let best = 0, cur = 0; const ks = Object.keys(S.days).sort(); let prev = null;
  ks.forEach(k => { if (prev && daysBetween(prev, k) !== 1) cur = 0; cur = pred(k) ? cur + 1 : 0; best = Math.max(best, cur); prev = k; }); return best; }
function perfectWeek(){ const ks = Object.keys(S.days).sort(); return ks.some(k => { const ws = weekStart(k); for (let i = 0; i < 7; i++) if (habitCount(addDays(ws, i)) < 4) return false; return true; }); }
function thursdaysInRow(){ const ds = new Set(S.measurements.map(m => m.date)); let best = 0; ds.forEach(d => { let n = 0, k = d; while (ds.has(k)) { n++; k = addDays(k, 7); } best = Math.max(best, n); }); return best; }
const BADGES = [
  ['first-log','First log','check', () => S.sessions.length + Object.keys(S.days).length > 0],
  ['baseline','Baseline set','chart', () => S.measurements.length > 0],
  ['first-session','First workout','dumbbell', () => totals().sessions >= 1],
  ['streak7','7 day habit streak','flame', () => maxRun(k => habitCount(k) === 4) >= 7],
  ['streak30','30 day habit streak','crown', () => maxRun(k => habitCount(k) === 4) >= 30],
  ['perfect-week','Perfect week','star', perfectWeek],
  ['10k','First 10k day','steps', () => Object.values(S.days).some(d => (d.steps || 0) >= 10000)],
  ['7k-7','7 days of 7k','steps', () => maxRun(k => (peekDay(k).steps || 0) >= 7000) >= 7],
  ['7k-30','30 days of 7k','calendar', () => maxRun(k => (peekDay(k).steps || 0) >= 7000) >= 30],
  ['km100','100 km walked','pin', () => totals().km >= 100],
  ['km250','250 km walked','globe', () => totals().km >= 250],
  ['first-run','First run','bolt', () => totals().runs.length >= 1],
  ['run5k','First 5k run','bolt', () => totals().runs.some(r => (r.distance || 0) >= 5)],
  ['runs10','10 runs','medal', () => totals().runs.length >= 10],
  ['pilates10','10 Pilates sessions','lotus', () => totals().pilates >= 10],
  ['s25','25 workouts','dumbbell', () => totals().sessions >= 25],
  ['s100','100 workouts','trophy', () => totals().sessions >= 100],
  ['cm1','First −1 cm','ruler', () => MFIELDS.some(([f]) => f !== 'weight' && (deltaFor(f, 'start') || 0) <= -1)],
  ['waist2','−2 cm waist','ruler', () => (deltaFor('waist','start') || 0) <= -2],
  ['kg2','−2 kg','scale', () => (deltaFor('weight','start') || 0) <= -2],
  ['kg4','−4 kg','scale', () => (deltaFor('weight','start') || 0) <= -4],
  ['goal','Goal weight','heart', () => { const w = currentWeight(); return w != null && w <= S.settings.goalWeight; }],
  ['thu4','4 Thursdays in a row','calendar', () => thursdaysInRow() >= 4],
  ['photos10','10 progress photos','camera', () => S.photos.length >= 10],
];
function checkBadges(){
  const fresh = [];
  BADGES.forEach(([id, name, , fn]) => { let ok = false; try { ok = fn(); } catch(e) {} if (ok && !S.badges[id]) { S.badges[id] = todayKey(); fresh.push(name); } });
  if (fresh.length) { save(); setTimeout(() => toast(`Badge unlocked · ${fresh[0]}`), 400); }
}
