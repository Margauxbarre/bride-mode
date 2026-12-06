'use strict';
/* ================= UI state ================= */
const ui = { hist:[], nohist:false, tab:'home', sport:null, form:{}, rows:[], logDate:todayKey(), period:'week', poff:0, bmode:'week', outline:false, bfield:'weight', brange:'all', storyMonth:null, cam:null };

function toast(msg){ const t = document.createElement('div'); t.className = 'toast glass'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
const sheetStack = [];
function showSheet(s){ $('#sheetRoot').innerHTML = `<div class="sheetwrap" data-a="closeBg"><div class="sheet ${s.cls}"><div class="grab"></div>${s.html}</div></div>`; }
function openSheet(html, cls = ''){
  // re-rendering the same kind of sheet replaces it instead of stacking
  const top = sheetStack[sheetStack.length-1], kind = (html.match(/class="h1[^"]*">([^<]*)/) || [])[1] || '';
  const s = {html, cls, kind};
  if ($('#sheetRoot').innerHTML && top && top.kind === kind) sheetStack[sheetStack.length-1] = s;
  else { if (!$('#sheetRoot').innerHTML) sheetStack.length = 0; sheetStack.push(s); }
  showSheet(s);
}
function closeSheet(){ stopCam(); sheetStack.length = 0; $('#sheetRoot').innerHTML = ''; }
function backSheet(){ stopCam(); sheetStack.pop(); const p = sheetStack[sheetStack.length-1]; if (p) { showSheet(p); if (ui.tab === 'body') hydratePhotos(); } else $('#sheetRoot').innerHTML = ''; }
function animateClose(el, dir, done){ el.style.transition = 'transform .22s ease-in'; el.style.transform = dir === 'down' ? 'translateY(110%)' : 'translateX(110%)'; const w = el.closest('.sheetwrap'); if (w) { w.style.transition = 'opacity .22s'; w.style.opacity = '0'; } setTimeout(done, 200); }
function goBack(){
  const sh = $('.sheet');
  if (sh) { animateClose(sh, 'right', () => sheetStack.length > 1 ? backSheet() : closeSheet()); return true; }
  if (ui.hist.length) { ui.tab = ui.hist.pop(); ui.nohist = true; render(); ui.nohist = false; scrollTo(0, 0); return true; }
  return false;
}
const sheetHead = (title, sub = '') => `<div class="row mb"><div>${sub ? `<div class="lbl">${sub}</div>` : ''}<div class="h1">${title}</div></div><button class="x glass dark" data-a="close" aria-label="Close">✕</button></div>`;

const BLOBS = {
  home:[['-80px','-60px','260px','#fff2ea',.55],['auto','300px','220px','#ff5f3c',.5,'-90px'],['-60px','auto','240px','#f39ab0',.55,null,'-60px']],
  log:[['20%','140px','260px','#ff6a3d',.32],['auto','-40px','200px','#a8436a',.45,'-70px'],['-60px','auto','200px','#ff8a5c',.3,null,'80px']],
  progress:[['auto','-50px','240px','#ffe6da',.5,'-80px'],['-90px','330px','220px','#ff6a45',.45],['30%','auto','200px','#ff9fc0',.4,null,'40px']],
  body:[['15%','120px','240px','#ff7448',.28],['auto','-40px','200px','#a8436a',.35,'-60px'],['-40px','auto','220px','#ffb08c',.35,null,'0px']],
};
function paintBg(){
  document.body.dataset.tab = ui.tab;
  BLOBS[ui.tab].forEach((b, i) => { const el = $('#b'+(i+1)); const [l,t,s,c,o,r,bt] = b;
    Object.assign(el.style, {left:l, top:t, width:s, height:s, background:c, opacity:o, right:r||'auto', bottom:bt||'auto'}); });
}
function renderTabs(){
  const T = [['home','Home','home'],['log','Log','plus'],['progress','Progress','chart'],['body','Body','body']];
  $('#tabbar').className = 'tabbar glass' + (ui.tab === 'log' || ui.tab === 'body' ? ' dark' : '');
  $('#tabbar').innerHTML = T.map(([k,n,i]) => `<button class="tab ${ui.tab===k?'on':''}" data-a="tab" data-t="${k}">${icon(i)}${n}<span class="dot"></span></button>`).join('');
}
function render(){
  paintBg(); renderTabs();
  const v = {home:renderHome, log:renderLog, progress:renderProgress, body:renderBody}[ui.tab]();
  $('#app').innerHTML = v;
  $('#app').classList.toggle('dk', ui.tab === 'log' || ui.tab === 'body');
  if (ui.tab === 'body') hydratePhotos();
}

/* ================= HOME ================= */
function renderHome(){
  const k = todayKey(), d = peekDay(k), s = S.settings, hr = new Date().getHours();
  const hello = (hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening') + (s.name ? ', ' + esc(s.name) : '');
  const doy = daysBetween(k.slice(0,4)+'-01-01', k), msg = MESSAGES[doy % MESSAGES.length];
  const toFit = daysBetween(k, s.fittingDate), goal = stepGoal(k), steps = d.steps || 0;
  const h = habits(k), hc = habitCount(k), st = streak(), pace = paceStatus();
  const ws = weekStart(k);
  const isThu = pdate(k).getDay() === 4, measuredToday = S.measurements.some(m => m.date === k);
  const weekSess = sessionsIn(ws, addDays(ws, 6)), weekMin = weekSess.reduce((a, x) => a + (x.duration || 0), 0);
  const top = Object.entries(musclesIn(weekSess)).sort((a,b) => b[1]-a[1]).slice(0,3).map(([m]) => MUSCLES[m]);
  const last7 = [...Array(7)].map((_, i) => { const kk = addDays(k, i-6); return {v: peekDay(kk).steps || 0, goal: stepGoal(kk), label: WD[(pdate(kk).getDay()+6)%7][0], hi: kk === k}; });
  const wedDays = s.weddingDate ? daysBetween(k, s.weddingDate) : null;
  const needBackup = (S.sessions.length + S.photos.length > 3) && (!S.lastBackup || daysBetween(S.lastBackup, k) > 30);
  const HB = [['food','Food','food',h.food],['workout','Workout','dumbbell',h.workout],['steps','7k steps','steps',h.steps],['sleep','7h sleep','sleep',h.sleep]];
  return `
  <div class="row" style="margin-top:4px">
    <div><div class="lbl">${fmtLong(k)}</div><div style="font-size:20px;font-weight:500;margin-top:2px">${hello}</div></div>
    <div style="display:flex;gap:8px"><button class="glass x" style="width:40px;height:40px" data-a="road" aria-label="Road to the dress">${icon('ring')}</button><button class="glass x" style="width:40px;height:40px" data-a="settings" aria-label="Settings">${icon('gear')}</button></div>
  </div>
  <p style="font-size:21px;font-weight:300;line-height:1.28;margin:14px 0 16px;letter-spacing:-.3px">${toFit > 0 ? `${toFit} days until your first fitting. ` : ''}<span style="opacity:.78">${esc(msg)}</span></p>
  ${isThu && !measuredToday ? `<button class="glass card" style="width:100%;text-align:left;display:flex;align-items:center;gap:12px" data-a="measure"><div class="medal" style="width:44px;height:44px;flex:none">${icon('ruler','#7a2a18')}</div><div style="flex:1"><div class="lbl">It's Thursday</div><div style="font-size:16px;margin-top:2px">Measurement day. Log your numbers and photos.</div></div>${icon('chev')}</button>` : ''}
  <div class="glass card" data-a="steps" style="cursor:pointer">
    <div class="row" style="align-items:flex-start">
      <div><div class="lbl">Steps today</div>
        <div style="margin-top:6px;white-space:nowrap"><span class="big" style="font-size:44px">${fmtN(steps)}</span><span style="font-size:13px;opacity:.75"> / ${fmtN(goal)}</span></div>
        <div class="small muted" style="margin-top:5px">${fmtN(dayKm(k),1)} km${d.kcal ? ` · ${fmtN(d.kcal)} kcal` : ''}${d.steps == null ? ' · tap to sync' : ''}</div>
        <div style="margin-top:9px;display:flex;gap:6px"><button class="chip ${goal===7000?'on':''}" data-a="goal" data-g="7000">7k</button><button class="chip ${goal===10000?'on':''}" data-a="goal" data-g="10000">10k</button></div>
      </div>${ring(steps/goal, 86)}
    </div>
    <div class="mt">${bars(last7, 46)}</div>
  </div>
  <div class="glass card">
    <div class="row" style="margin-bottom:12px"><span class="lbl">Today's habits</span><span class="lbl">${hc} / 4${st ? ` · ${st} day streak` : ''}</span></div>
    <div class="row">${HB.map(([id,n,ic,on]) => `<button class="hab" data-a="habit" data-h="${id}"><div class="horb ${on?'done':''}">${icon(ic, on?'#7a2a18':'#fff')}</div>${n}</button>`).join('')}</div>
  </div>
  <div class="grid2" style="margin-bottom:12px">
    <button class="glass card" style="margin:0;text-align:left" data-a="road"><div class="lbl">Dress fittings</div><div class="big" style="font-size:34px;margin-top:6px">${Math.max(0,toFit)}<span style="font-size:12px;letter-spacing:0;opacity:.7"> days</span></div><div class="small" style="margin-top:7px">● ${pace.label}</div></button>
    <button class="glass card" style="margin:0;text-align:left" data-a="road"><div class="lbl">Wedding day</div>
      <div class="big" style="font-size:34px;margin-top:6px">${s.weddingApprox ? '~' + Math.round(wedDays/30.4) + '<span style="font-size:12px;letter-spacing:0;opacity:.7"> months</span>' : Math.max(0,wedDays) + '<span style="font-size:12px;letter-spacing:0;opacity:.7"> days</span>'}</div>
      <div class="small" style="margin-top:7px;opacity:.85">${s.weddingApprox ? MONTHS[pdate(s.weddingDate).getMonth()] + ' ' + s.weddingDate.slice(0,4) + ' · date to set' : fmtShort(s.weddingDate) + ' ' + s.weddingDate.slice(0,4)}</div></button>
  </div>
  <div class="glass card">
    <div class="row" style="margin-bottom:10px"><span class="lbl">This week</span><span class="lbl">${weekSess.length} sessions · ${fmtDur(weekMin)}</span></div>
    <div class="row">${[...Array(7)].map((_, i) => { const kk = addDays(ws, i); const lv = kk > k ? 0 : habitCount(kk); return `<div class="day"><div class="orb ${lv?'l'+lv:''} ${kk===k?'today':''}"></div>${WD[i][0]}</div>`; }).join('')}</div>
    ${top.length ? `<div class="small" style="margin-top:12px;opacity:.9">Most trained: ${top.join(', ')}</div>` : ''}
  </div>
  ${needBackup ? `<button class="glass dark card row" style="width:100%" data-a="export"><span class="small">Backup due${S.lastBackup ? ' · last ' + fmtShort(S.lastBackup) : ''}</span><span class="chip on">Export</span></button>` : ''}`;
}

/* ================= LOG ================= */
const SPORT_ORDER = ['pilates','home','incline','japanese','running','rest'];
function fld(key, label, unit = '', type = 'number', ph = ''){
  const v = ui.form[key] ?? '';
  return `<label class="field"><span>${label}${unit ? ' (' + unit + ')' : ''}</span><input class="inp" data-f="${key}" type="text" inputmode="${type === 'text' ? 'text' : 'decimal'}" autocomplete="off" value="${esc(v)}" placeholder="${ph}"></label>`;
}
const pair = (a, b) => `<div class="grid2" style="gap:10px">${a}${b}</div>`;
function chipsPick(key, opts, multi){
  const cur = ui.form[key] || (multi ? [] : null);
  return `<div class="chips mb">${opts.map(o => `<button class="chip ${(multi ? cur.includes(o) : cur === o) ? 'on' : ''}" data-a="pick" data-k="${key}" data-v="${esc(o)}" data-m="${multi?1:0}">${o}</button>`).join('')}</div>`;
}
function exRows(){
  const names = Object.keys(EXERCISES).sort();
  return ui.rows.map((r, i) => `
    <div class="exrow">
      <select class="inp" data-r="${i}" data-rf="name"><option value="__custom" ${r.name==='__custom'||(!EXERCISES[r.name]&&r.name)?'selected':''}>Custom…</option>${names.map(n => `<option ${r.name===n?'selected':''}>${n}</option>`).join('')}</select>
      <input class="inp" data-r="${i}" data-rf="sets" type="number" inputmode="numeric" placeholder="sets" value="${esc(r.sets ?? '')}">
      <input class="inp" data-r="${i}" data-rf="reps" type="number" inputmode="numeric" placeholder="reps" value="${esc(r.reps ?? '')}">
      <input class="inp" data-r="${i}" data-rf="kg" type="text" inputmode="decimal" autocomplete="off" placeholder="kg" value="${esc(r.kg ?? '')}">
      <button class="x" data-a="rowdel" data-i="${i}" aria-label="Remove">✕</button>
    </div>
    ${r.name === '__custom' || (r.name && !EXERCISES[r.name]) ? `<div style="margin:-2px 0 12px"><input class="inp mb" data-r="${i}" data-rf="custom" placeholder="Exercise name" value="${esc(r.custom ?? '')}" style="height:40px"><div class="chips">${Object.entries(MUSCLES).map(([m,n]) => `<button class="chip ${(r.muscles||[]).includes(m)?'on':''}" style="padding:5px 9px;font-size:11px" data-a="rowmus" data-i="${i}" data-m="${m}">${n}</button>`).join('')}</div></div>` : ''}`).join('');
}
function sportForm(sp){
  const f = ui.form, notes = `<label class="field"><span>Notes</span><textarea class="inp" data-f="notes" placeholder="How did it feel?">${esc(f.notes || '')}</textarea></label>`;
  if (sp === 'running') {
    const dur = parseDuration(f.duration), km = num(f.distance);
    return pair(fld('distance','Distance','km'), fld('duration','Duration','mm:ss','text','32:15'))
      + `<div class="glass dark" style="padding:10px 14px;border-radius:16px;margin-bottom:10px" id="paceBox"><span class="lbl">Pace</span> <b style="font-weight:500;margin-left:6px">${fmtPace(dur, km)}</b></div>`
      + pair(fld('avgHr','Avg heart rate','bpm'), fld('maxHr','Max heart rate','bpm')) + pair(fld('elevation','Elevation gain','m'), fld('kcal','Calories','kcal'))
      + `<label class="field"><span>Effort · <b id="rpeOut">${f.rpe || 6}</b> / 10</span><input type="range" min="1" max="10" step="1" data-f="rpe" value="${f.rpe || 6}" style="width:100%;accent-color:#fff"></label>` + notes;
  }
  if (sp === 'incline' || sp === 'japanese') {
    return pair(fld('duration','Duration','min'), fld('speed','Speed','km/h')) + pair(fld('incline','Incline' + (sp==='japanese'?' (optional)':''),'%'), fld('distance','Distance','km'))
      + (sp === 'japanese' ? fld('intervals','Intervals (optional)','3 min fast + 3 min slow') : '')
      + pair(fld('kcal','Calories','kcal'), fld('avgHr','Avg heart rate','bpm')) + fld('maxHr','Max heart rate','bpm') + notes;
  }
  if (sp === 'pilates') return `<div class="lbl mb">Type</div>${chipsPick('ptype',['Mat','Reformer','Online'],false)}` + fld('duration','Duration','min')
      + `<div class="lbl mb">Target zones</div>${chipsPick('zones',Object.keys(PILATES_ZONES),true)}` + notes;
  if (sp === 'home') return fld('duration','Duration','min') + `<div class="row mb"><span class="lbl">Exercises</span><span class="small muted">sets · reps · kg</span></div>${exRows()}<button class="btn ghost sm mb" data-a="rowadd">+ Add exercise</button>` + notes;
  if (sp === 'rest') return `<div class="lbl mb">Type</div>${chipsPick('rtype',['Rest day','Stretching','Mobility','Yoga'],false)}` + fld('duration','Duration (optional)','min') + notes;
  return '';
}
function renderLog(){
  const k = ui.logDate, list = sessionsOn(k), mus = normalize(musclesIn(list));
  const recent = S.sessions.filter(s => s.date !== k).sort((a,b) => a.date < b.date ? 1 : -1).slice(0, 8);
  return `
  <div class="lbl" style="margin-top:4px">New session</div>
  <div class="h1" style="margin:3px 0 10px">What did you train?</div>
  <div class="row mb" style="justify-content:flex-start;gap:8px"><span class="lbl">Date</span><input type="date" class="inp" id="logDate" value="${k}" max="${todayKey()}" style="width:auto;height:36px;font-size:14px;padding:0 10px"></div>
  <div class="chips mb">${SPORT_ORDER.map(s => `<button class="chip ${ui.sport===s?'on':''}" data-a="sport" data-s="${s}">${SPORTS[s].name}</button>`).join('')}<span class="chip off">Gym · soon</span></div>
  ${ui.sport ? `<div class="glass card">${sportForm(ui.sport)}<button class="btn mt" data-a="saveSession">Save session</button></div>` : ''}
  <div class="glass card">
    <div class="row mb"><span class="lbl">${k === todayKey() ? 'Today' : fmtLong(k)} · muscles worked</span><span class="lbl">${list.length} session${list.length===1?'':'s'}</span></div>
    ${bodyPair(mus, 230)}
    ${Object.keys(mus).length ? `<div class="chips center" style="justify-content:center;margin-top:10px">${Object.entries(mus).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([m]) => `<span class="chip" style="background:rgba(255,120,80,.25)">● ${MUSCLES[m]}</span>`).join('')}</div>` : '<div class="empty small">Log a session and the muscles you worked light up here.</div>'}
    ${list.map(sessRow).join('')}
  </div>
  ${recent.length ? `<div class="glass card"><div class="lbl mb">Recent sessions</div>${recent.map(sessRow).join('')}</div>` : ''}`;
}
function sessDetail(s){
  if (s.sport === 'running') return `${fmtN(s.distance,2)} km · ${fmtDur(s.duration)} · ${fmtPace(s.duration, s.distance)}`;
  if (s.sport === 'home') return `${(s.exercises||[]).length} exercises${s.duration ? ' · ' + fmtDur(s.duration) : ''}`;
  if (s.sport === 'pilates') return [s.ptype, s.duration && fmtDur(s.duration), (s.zones||[]).join(', ')].filter(Boolean).join(' · ');
  if (s.sport === 'rest') return [s.rtype, s.duration && fmtDur(s.duration)].filter(Boolean).join(' · ');
  return [s.duration && fmtDur(s.duration), s.distance && fmtN(s.distance,2)+' km', s.incline && s.incline+'%'].filter(Boolean).join(' · ');
}
const sessRow = s => `<button class="mrow" style="width:100%;text-align:left" data-a="sess" data-id="${s.id}"><span><span style="display:inline-block;width:8px;height:8px;border-radius:3px;background:${SPORTS[s.sport].color};margin-right:8px"></span>${SPORTS[s.sport].name}<span class="small muted" style="display:block;margin:3px 0 0 16px">${esc(sessDetail(s))}</span></span><span class="small muted">${fmtShort(s.date)}</span></button>`;

function collectForm(){
  document.querySelectorAll('[data-f]').forEach(el => { ui.form[el.dataset.f] = el.value; });
  document.querySelectorAll('[data-r]').forEach(el => { const r = ui.rows[+el.dataset.r]; if (r) r[el.dataset.rf] = el.value; });
}
function saveSession(){
  collectForm();
  const f = ui.form, sp = ui.sport, s = {id:uid(), date:ui.logDate, sport:sp, created:Date.now()};
  if (sp === 'running') { s.duration = parseDuration(f.duration); s.distance = num(f.distance); if (!s.duration || !s.distance) return toast('Add distance and duration'); }
  else s.duration = num(f.duration);
  ['speed','incline','kcal','avgHr','maxHr','elevation'].forEach(x => { const v = num(f[x]); if (v != null) s[x] = v; });
  if (sp !== 'running') { const dv = num(f.distance); if (dv != null) s.distance = dv; }
  if (f.rpe && sp === 'running') s.rpe = +f.rpe;
  if (f.intervals) s.intervals = f.intervals;
  if (f.notes) s.notes = f.notes.trim();
  if (sp === 'pilates') { s.ptype = f.ptype || null; s.zones = f.zones || []; }
  if (sp === 'rest') s.rtype = f.rtype || 'Rest day';
  if (sp === 'home') {
    s.exercises = ui.rows.filter(r => r.name).map(r => ({ name: r.name === '__custom' ? (r.custom || 'Custom exercise') : r.name, sets:num(r.sets), reps:num(r.reps), kg:num(r.kg), muscles:r.muscles || [] }));
    if (!s.exercises.length) return toast('Add at least one exercise');
  }
  if (sp !== 'rest' && sp !== 'home' && !s.duration) return toast('Add a duration');
  s.muscles = sessionMuscles(s);
  S.sessions.push(s); save();
  const mus = normalize(s.muscles); ui.sport = null; ui.form = {}; ui.rows = [];
  render(); checkBadges();
  openSheet(`${sheetHead('Session saved', SPORTS[sp].name + ' · ' + fmtShort(s.date))}
    <div class="glass dark card">${bodyPair(mus, 260)}</div>
    ${Object.keys(mus).length ? `<div class="lbl mb">Muscles worked</div><div class="chips mb">${Object.entries(mus).sort((a,b)=>b[1]-a[1]).map(([m,v]) => `<span class="chip" style="background:rgba(255,120,80,${(.15+v*.35).toFixed(2)})">● ${MUSCLES[m]}</span>`).join('')}</div>` : '<div class="empty">Recovery is part of the plan. Well done for listening to your body.</div>'}
    <button class="btn mt" data-a="close">Done</button>`);
}
function sessionSheet(id){
  const s = S.sessions.find(x => x.id === id); if (!s) return;
  const kv = [['Duration', s.duration && fmtDur(s.duration)],['Distance', s.distance && fmtN(s.distance,2)+' km'],['Pace', s.sport==='running' && fmtPace(s.duration,s.distance)],['Speed', s.speed && s.speed+' km/h'],['Incline', s.incline != null && s.incline+'%'],['Intervals', s.intervals],['Avg heart rate', s.avgHr && s.avgHr+' bpm'],['Max heart rate', s.maxHr && s.maxHr+' bpm'],['Elevation', s.elevation && s.elevation+' m'],['Calories', s.kcal && s.kcal+' kcal'],['Effort', s.rpe && s.rpe+' / 10'],['Type', s.ptype || s.rtype],['Zones', (s.zones||[]).join(', ')]].filter(x => x[1]);
  openSheet(`${sheetHead(SPORTS[s.sport].name, fmtLong(s.date))}
   <div class="glass dark card">${bodyPair(normalize(s.muscles || sessionMuscles(s)), 230)}</div>
   ${kv.length ? `<div class="glass dark card">${kv.map(([a,b]) => `<div class="mrow"><span class="muted">${a}</span><span>${esc(b)}</span></div>`).join('')}</div>` : ''}
   ${(s.exercises||[]).length ? `<div class="glass dark card">${s.exercises.map(e => `<div class="mrow"><span>${esc(e.name)}</span><span class="muted">${[e.sets && e.sets+' × '+(e.reps||'—'), e.kg && e.kg+' kg'].filter(Boolean).join(' · ')}</span></div>`).join('')}</div>` : ''}
   ${s.notes ? `<div class="glass dark card small">${esc(s.notes)}</div>` : ''}
   <button class="btn ghost" data-a="delSess" data-id="${s.id}">Delete session</button>`);
}

/* ================= PROGRESS ================= */
function periodRange(){
  const t = todayKey();
  if (ui.period === 'week') { const a = addDays(weekStart(t), 7*ui.poff); return {a, b:addDays(a,6), label: ui.poff === 0 ? 'This week' : `${fmtShort(a)} – ${fmtShort(addDays(a,6))}`}; }
  if (ui.period === 'month') { const d = pdate(t); const m = new Date(d.getFullYear(), d.getMonth()+ui.poff, 1); const a = dkey(m); return {a, b:dkey(new Date(m.getFullYear(), m.getMonth()+1, 0)), label:`${MONTHS[m.getMonth()]} ${m.getFullYear()}`}; }
  const y = pdate(t).getFullYear() + ui.poff; return {a:`${y}-01-01`, b:`${y}-12-31`, label:String(y)};
}
function prevRange(r){
  if (ui.period === 'week') return {a:addDays(r.a,-7), b:addDays(r.b,-7)};
  if (ui.period === 'month') { const d = pdate(r.a); return {a:dkey(new Date(d.getFullYear(), d.getMonth()-1, 1)), b:addDays(r.a,-1)}; }
  const y = +r.a.slice(0,4)-1; return {a:`${y}-01-01`, b:`${y}-12-31`};
}
function buckets(r){
  const out = [];
  if (ui.period === 'week') for (let i = 0; i < 7; i++) { const k = addDays(r.a, i); out.push({a:k, b:k, label:WD[i][0]}); }
  else if (ui.period === 'month') { let k = r.a, n = 1; while (k <= r.b) { const e = addDays(weekStart(k), 6); out.push({a:k, b:e < r.b ? e : r.b, label:'W'+n++}); k = addDays(e < r.b ? e : r.b, 1); } }
  else for (let m = 0; m < 12; m++) { const y = +r.a.slice(0,4); const a = dkey(new Date(y, m, 1)); out.push({a, b:dkey(new Date(y, m+1, 0)), label:MON[m][0]}); }
  return out;
}
const eachDay = (a, b, fn) => { for (let k = a; k <= b; k = addDays(k, 1)) fn(k); };
function renderProgress(){
  const r = periodRange(), pr = prevRange(r), t = todayKey(), end = r.b < t ? r.b : t;
  const list = sessionsIn(r.a, r.b), prev = sessionsIn(pr.a, pr.b), work = list.filter(s => s.sport !== 'rest');
  const mins = list.reduce((a,s) => a + (s.duration||0), 0), pw = prev.filter(s => s.sport !== 'rest').length;
  const chg = pw ? Math.round((work.length - pw) / pw * 100) : null;
  const B = buckets(r);
  const used = SPORT_ORDER.filter(sp => list.some(s => s.sport === sp));
  const groups = B.map(b => { const parts = {}; sessionsIn(b.a, b.b).forEach(s => parts[s.sport] = (parts[s.sport]||0) + (s.duration || 20)); return {label:b.label, parts}; });
  let stepDays = 0, stepSum = 0, goalDays = 0, km = 0;
  if (r.a <= t) eachDay(r.a, end, k => { const d = peekDay(k); if (d.steps != null) { stepDays++; stepSum += d.steps; if (d.steps >= stepGoal(k)) goalDays++; } km += dayKm(k); });
  const stepBars = B.map(b => { let s = 0, n = 0; eachDay(b.a, b.b < t ? b.b : t, k => { const d = peekDay(k); if (d.steps != null) { s += d.steps; n++; } }); return {v: n ? s/n : 0, label:b.label, goal: ui.period === 'week' ? stepGoal(b.a) : null}; });
  const H = [['food','Food'],['workout','Workout'],['steps','7k steps'],['sleep','7h sleep']];
  const hp = {}; let nd = 0; if (r.a <= t) eachDay(r.a, end, k => { nd++; const h = habits(k); H.forEach(([id]) => hp[id] = (hp[id]||0) + (h[id]?1:0)); });
  const mus = musclesIn(list), mn = normalize(mus), ranked = Object.keys(MUSCLES).sort((a,b) => (mus[b]||0) - (mus[a]||0));
  const less = ranked.filter(m => (mn[m]||0) < .15).slice(0, 5);
  const runs = list.filter(s => s.sport === 'running').sort((a,b) => a.date < b.date ? -1 : 1);
  const runKm = runs.reduce((a,s) => a + (s.distance||0), 0), runMin = runs.reduce((a,s) => a + (s.duration||0), 0);
  const hgrid = ui.period !== 'year' && r.a <= t ? (() => { const days = []; eachDay(r.a, r.b, k => days.push(k)); return `<div class="hgrid" style="grid-template-columns:58px repeat(${days.length},1fr)">${H.map(([id,n]) => `<span>${n}</span>${days.map(k => k > t ? '<b class="n"></b>' : `<b class="${habits(k)[id]?'y':''}"></b>`).join('')}`).join('')}</div>`; })() : '';
  return `
  <div class="glass seg" style="margin-top:4px">${['week','month','year'].map(p => `<button class="${ui.period===p?'on':''}" data-a="period" data-p="${p}">${p[0].toUpperCase()+p.slice(1)}</button>`).join('')}</div>
  <div class="row" style="margin:12px 2px 4px"><button class="x glass" data-a="poff" data-d="-1" aria-label="Previous">${icon('back')}</button><span style="font-size:15px">${r.label}</span><button class="x glass" data-a="poff" data-d="1" ${ui.poff>=0?'style="opacity:.3" disabled':''} aria-label="Next">${icon('chev')}</button></div>
  <div class="row" style="align-items:flex-end;margin:6px 2px 14px">
    <div><div class="big" style="font-size:56px">${work.length}<span style="font-size:14px;letter-spacing:0;opacity:.8"> sessions</span></div><div class="small" style="margin-top:6px;opacity:.85">${fmtDur(mins)} of training</div></div>
    ${chg != null ? `<span class="chip">${chg >= 0 ? '▲' : '▼'} ${Math.abs(chg)}% vs last ${ui.period}</span>` : ''}</div>
  <div class="glass card"><div class="row"><span class="lbl">Minutes by sport</span><span class="lbl">${fmtN(mins)} min</span></div><div class="mt">${stacked(groups, 100)}</div>${used.length ? legend(used) : '<div class="small muted mt">No sessions in this period yet.</div>'}</div>
  <div class="glass card"><div class="row"><span class="lbl">Steps · daily average</span><span class="lbl">${goalDays} / ${stepDays} days at goal</span></div>
    <div class="big" style="font-size:36px;margin:8px 0 10px">${fmtN(stepDays ? stepSum/stepDays : 0)}</div>${bars(stepBars, 70)}</div>
  <div class="glass card"><div class="row mb"><span class="lbl">Habits</span><span class="lbl">${nd ? Math.round(Object.values(hp).reduce((a,b)=>a+b,0)/(nd*4)*100) : 0}%</span></div>
    ${H.map(([id,n]) => { const p = nd ? hp[id]/nd : 0; return `<div class="row small" style="margin-bottom:8px"><span style="width:70px">${n}</span><div style="flex:1;height:8px;border-radius:8px;background:rgba(255,255,255,.18)"><div style="width:${p*100}%;height:100%;border-radius:8px;background:#fff;box-shadow:0 0 8px rgba(255,255,255,.8)"></div></div><span style="width:36px;text-align:right">${Math.round(p*100)}%</span></div>`; }).join('')}
    ${hgrid ? `<div class="mt">${hgrid}</div>` : ''}</div>
  <div class="glass card"><div class="lbl mb">Muscles trained</div>${bodyPair(mn, 240)}
    ${Object.keys(mn).length ? `<div class="small mt"><b style="font-weight:500">Most:</b> ${ranked.slice(0,4).filter(m=>mus[m]).map(m=>MUSCLES[m]).join(', ')}</div><div class="small" style="margin-top:6px;opacity:.85"><b style="font-weight:500">Less trained:</b> ${less.map(m=>MUSCLES[m]).join(', ') || 'well balanced'}</div>` : ''}</div>
  ${runs.length ? `<div class="glass card"><div class="row"><span class="lbl">Running</span><span class="lbl">${runs.length} runs · ${fmtN(runKm,1)} km</span></div>
    <div class="grid2 mt"><div><div class="lbl">Avg pace</div><div style="font-size:22px;font-weight:300;margin-top:4px">${fmtPace(runMin, runKm)}</div></div><div><div class="lbl">Longest</div><div style="font-size:22px;font-weight:300;margin-top:4px">${fmtN(Math.max(...runs.map(x=>x.distance||0)),1)} km</div></div></div>
    <div class="lbl mt">Pace per run (min/km, lower is faster)</div>${line(runs.map(x => ({x:x.date, y:x.duration/x.distance})), {h:170, fmt:v => fmtPace(v,1).replace(' /km',''), unit:'/km'})}</div>` : ''}
  <div class="glass card" style="display:flex;align-items:center;gap:14px"><div class="medal" style="flex:none">${icon('steps','#7a2a18')}</div><div><div class="lbl">Walking corner</div><div style="font-size:17px;font-weight:300;margin-top:3px"><b style="font-weight:500">${fmtN(km,1)} km</b> ${kmFun(km)}</div></div></div>
  ${yearPixels(ui.period === 'year' ? r.a.slice(0,4) : t.slice(0,4))}`;
}
function kmFun(km){ if (km < 1) return 'so far. Every step counts.'; if (km < 42.2) return `· ${Math.round(km/42.195*100)}% of a marathon`; return `· ${fmtN(km/42.195,1)} marathons`; }
function yearPixels(y){
  const a = `${y}-01-01`, t = todayKey(); let cells = ''; const off = (pdate(a).getDay()+6)%7;
  for (let i = 0; i < off; i++) cells += '<b class="f"></b>';
  eachDay(a, `${y}-12-31`, k => { cells += k > t ? '<b class="f"></b>' : `<b class="${habitCount(k) ? 'l'+habitCount(k) : ''}"></b>`; });
  return `<div class="glass card"><div class="row mb"><span class="lbl">Year in pixels · habits per day</span><span class="lbl">${y}</span></div><div class="ypx">${cells}</div></div>`;
}

/* ================= BODY ================= */
function renderBody(){
  const lw = latestWith('weight'), mode = ui.bmode, wd = deltaFor('weight', mode), s = S.settings;
  const toGo = lw ? lw.weight - s.goalWeight : null, pace = paceStatus(), lm = latestMeas();
  const F = currentFactors(), zc = {};
  const TAGS = [['bust',71,128,-1],['waist',75,171,-1],['hips',62,212,-1],['thigh',62,262,-1],['calf',66,358,-1],['arm',50,120,1,1],['upperAbs',73,150,1,0,1],['belly',72,188,1,0,1],['glutes',61,226,1,0,1],['knee',67,318,1,0,1]];
  const tags = TAGS.map(([f,x,y,side,arm,mirror]) => { const cur = latestWith(f), d = deltaFor(f, mode); if (d != null && d !== 0) zc[f] = d < 0 ? 'loss' : 'gain';
    return {x, y, side, arm:!!arm, mirror:!!mirror || (side > 0 && !!arm), n:MLABEL[f], v: cur ? `${fmtN(cur[f],1)}${d != null ? ' · ' + sgn(d) : ''}` : '—', dc: d == null ? null : d < 0 ? 'loss' : d > 0 ? 'gain' : null}; });
  const isThu = pdate(todayKey()).getDay() === 4;
  const field = ui.bfield, pts = measSorted().map(m => ({x:m.date, y: m[field] != null && m[field] !== 0 ? m[field] : null}));
  const cut = {'3m':addDays(todayKey(),-92), '6m':addDays(todayKey(),-183), '1y':addDays(todayKey(),-366), all:'0000'}[ui.brange];
  const shown = pts.filter(p => p.x >= cut);
  const photoDates = [...new Set(S.photos.map(p => p.date))].sort().reverse();
  const cm = monthCompare();
  return `
  <div class="row" style="align-items:flex-end;margin-top:4px">
    <div><div class="lbl">${lw ? (lw === firstWith('weight') ? 'Baseline · ' : 'Latest · ') + fmtLong(lw.date) : 'No weight yet'}</div><div class="big" style="font-size:48px;margin-top:6px">${lw ? fmtN(lw.weight,1) : '—'}<span style="font-size:14px;letter-spacing:0;opacity:.8"> kg</span></div></div>
    <div style="text-align:right">${wd != null ? `<span class="delta ${wd>0?'up':''}">${sgn(wd)} kg</span>` : toGo != null ? `<span class="delta">${fmtN(Math.max(0,toGo),1)} kg to go</span>` : ''}<div class="lbl" style="margin-top:7px">goal ${s.goalWeight} kg · ${pace.label.toLowerCase()}</div></div>
  </div>
  <button class="btn mt" data-a="measure" ${isThu ? '' : 'style="background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.35);box-shadow:none"'}>${isThu ? 'Log Thursday measurements' : '+ Add measurements'}</button>
  <div class="glass seg mt">${[['week','vs last week'],['month','vs last month'],['start','vs start']].map(([m,n]) => `<button class="${mode===m?'on':''}" data-a="bmode" data-m="${m}">${n}</button>`).join('')}</div>
  <div style="position:relative;margin:6px -16px 0;display:flex;justify-content:center">${mannequin({F, tags, zoneColors:zc, refF: ui.outline ? refFactors(mode) : null, vb:'-48 0 296 450', h:Math.min(470, innerWidth*1.45)})}</div>
  <div class="row" style="justify-content:center;gap:8px;margin:-4px 0 14px"><button class="chip ${ui.outline?'on':''}" data-a="outline">${ui.outline ? 'Hide' : 'Show'} ${mode === 'start' ? 'start' : 'previous'} silhouette</button><span class="chip" style="background:none;border-color:transparent">● <span style="color:#ffd3c2;margin-left:3px">smaller</span>&nbsp;● <span style="color:#ffe9b0;margin-left:3px">bigger</span></span></div>
  <div class="glass card">${MFIELDS.map(([f,n,u]) => { const c = latestWith(f), d = deltaFor(f, mode); return `<div class="mrow"><span>${n}</span><span style="display:flex;gap:8px;align-items:center">${c ? fmtN(c[f],1)+' '+u : '<span class="muted">add on Thursday</span>'}${d != null ? `<span class="delta ${d>0?'up':''}">${sgn(d)}</span>` : ''}</span></div>`; }).join('')}</div>
  <div class="glass card"><div class="row mb"><span class="lbl">Evolution</span><span class="chips">${['3m','6m','1y','all'].map(r => `<button class="chip ${ui.brange===r?'on':''}" style="padding:4px 9px;font-size:11px" data-a="brange" data-r="${r}">${r.toUpperCase()}</button>`).join('')}</span></div>
    <div class="hscroll" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px">${[MFIELDS[10],...MFIELDS.slice(0,10)].map(([f,n]) => `<button class="chip ${field===f?'on':''}" data-a="bfield" data-f="${f}">${n}</button>`).join('')}</div>
    ${line(trimSeries(shown), {h:230, goal: field === 'weight' ? s.goalWeight : null, fmt: v => v.toFixed(1), unit: field === 'weight' ? 'kg' : 'cm'})}</div>
  ${cm ? `<div class="glass card"><div class="row mb"><span class="lbl">Month comparison</span><span class="lbl">${cm.label}</span></div>${cm.rows.map(([n,a,b,u]) => `<div class="mrow"><span>${n}</span><span class="small" style="display:flex;gap:8px;align-items:center"><span class="muted">${fmtN(a,1)}</span>→<span>${fmtN(b,1)} ${u}</span><span class="delta ${b-a>0?'up':''}">${sgn(b-a)}</span></span></div>`).join('')}</div>` : ''}
  <div class="glass card"><div class="row mb"><span class="lbl">All entries</span><span class="lbl">tap to edit</span></div>
    ${measSorted().reverse().map(m => `<button class="mrow" style="width:100%;text-align:left" data-a="editMeas" data-d="${m.date}"><span>${fmtLong(m.date)}<span class="small muted" style="display:block;margin-top:3px">${MFIELDS.filter(([f]) => m[f] != null).length} values${m.weight != null ? ' · ' + fmtN(m.weight,1) + ' kg' : ''}${m.waist != null ? ' · waist ' + fmtN(m.waist,1) : ''}</span></span>${icon('edit')}</button>`).join('') || '<div class="empty small">No measurements yet.</div>'}
  </div>
  <div class="glass card"><div class="row mb"><span class="lbl">Thursday photos</span><span class="lbl">${S.photos.length} photos</span></div>
    <div class="grid2" style="grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px"><button class="btn sm" style="width:100%" data-a="camera">${''}Take photos</button><button class="btn ghost sm" style="width:100%" data-a="compare" ${photoDates.length < 2 ? 'disabled style="width:100%;opacity:.5"' : ''}>Compare</button></div>
    ${photoDates.length ? photoDates.slice(0, 12).map(d => `<div class="lbl" style="margin:8px 0 6px">${fmtLong(d)}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${['Front','Side','Back'].map(p => { const ph = S.photos.find(x => x.date === d && x.pose === p); return ph ? `<button class="thumb" data-a="photo" data-id="${ph.id}" data-ph="${ph.id}"><span>${p}</span></button>` : `<div class="thumb" style="opacity:.35"><span>${p}</span></div>`; }).join('')}</div>`).join('') : '<div class="empty small">Take front, side and back photos each Thursday. The ghost of your last photo helps you match the pose.</div>'}
  </div>`;
}
function trimSeries(s){ let a = 0, b = s.length - 1; while (a <= b && s[a].y == null) a++; while (b >= a && s[b].y == null) b--; return s.slice(a, b + 1); }
function monthCompare(){
  const m = measSorted(); if (m.length < 2) return null;
  const last = m[m.length-1], ms = monthStart(last.date);
  const prev = m.filter(x => x.date < ms); if (!prev.length) return null;
  const rows = []; MFIELDS.forEach(([f,n,u]) => { const a = valOnOrBefore(f, addDays(ms,-1)), b = latestWith(f); if (a && b && b.date >= ms) rows.push([n, a[f], b[f], u]); });
  const d = pdate(last.date), p = pdate(prev[prev.length-1].date);
  return rows.length ? {label:`${MON[p.getMonth()]} → ${MON[d.getMonth()]}`, rows} : null;
}
async function hydratePhotos(){ for (const el of document.querySelectorAll('[data-ph]')) { const u = await photoURL(el.dataset.ph); if (u) el.style.backgroundImage = `url(${u})`; } }
function measureSheet(welcome, editDate){
  const k = todayKey(), dv = editDate || (welcome ? S.settings.startDate : k), ed = editDate ? S.measurements.find(m => m.date === editDate) : null;
  openSheet(`${welcome ? `<div class="lbl">Welcome to Bride Mode</div><div class="h1 mb">Let's set your starting point</div><label class="field"><span>Your first name</span><input class="inp" id="wName" placeholder="For your greeting"></label><div class="small muted mb">Enter the measurements you took on your start day. Everything stays on this phone.</div>` : sheetHead(ed ? 'Edit measurements' : 'Measurements', ed ? fmtLong(ed.date) : 'Thursday morning, before breakfast')}
   <label class="field"><span>Date</span><input type="date" class="inp" id="mDate" value="${dv}" max="${k}"></label>
   <div class="grid2" style="gap:10px">${MFIELDS.map(([f,n,u]) => { const last = latestWith(f); return `<label class="field"><span>${n} (${u})</span><input class="inp" data-mf="${f}" type="text" inputmode="decimal" autocomplete="off" value="${ed && ed[f] != null ? String(ed[f]).replace('.', ',') : ''}" placeholder="${last ? 'last ' + fmtN(last[f],1) : '—'}"></label>`; }).join('')}</div>
   <div class="small muted mb">${ed ? 'Change any value. Empty a field to remove that value.' : 'Leave a field empty to skip it. Measure at the same spot each week.'}</div>
   <input type="hidden" id="mEdit" value="${ed ? ed.date : ''}">
   <button class="btn" data-a="saveMeas">${ed ? 'Save changes' : 'Save'}</button>
   ${ed ? `<button class="btn ghost mt" data-a="delMeas" data-d="${ed.date}">Delete this entry</button>` : ''}`);
}
function saveMeas(){
  const date = $('#mDate').value || todayKey(); const e = {date}; let n = 0;
  document.querySelectorAll('[data-mf]').forEach(el => { const v = num(el.value); if (v != null) { e[el.dataset.mf] = v; n++; } });
  if (!n) return toast('Enter at least one value, or delete the entry');
  const wn = $('#wName'); if (wn && wn.value.trim()) S.settings.name = wn.value.trim();
  const editing = $('#mEdit') && $('#mEdit').value;
  if (editing) S.measurements = S.measurements.filter(m => m.date !== editing && m.date !== date);
  const ex = S.measurements.find(m => m.date === date); if (ex) Object.assign(ex, e); else S.measurements.push(e);
  save(); closeSheet(); ui.tab = 'body'; render(); checkBadges(); toast('Measurements saved');
}

/* ================= STEPS ================= */
function stepsSheet(){
  const k = todayKey(), d = peekDay(k);
  openSheet(`${sheetHead('Steps', 'From Apple Health')}
   <button class="btn mb" data-a="paste">${icon('sync','#c4532f')} Sync from Shortcut</button>
   <div class="small muted mb">Runs your "Bride Mode steps" Shortcut first, then tap this button. <button class="small" style="text-decoration:underline" data-a="guide">How to set it up</button></div>
   <div class="glass dark card">
    <div class="lbl mb">Or enter manually</div>
    <label class="field"><span>Date</span><input type="date" class="inp" id="sDate" value="${k}" max="${k}"></label>
    <label class="field"><span>Steps</span><input class="inp" id="sSteps" type="number" inputmode="numeric" value="${d.steps ?? ''}"></label>
    <div class="grid2" style="gap:10px"><label class="field"><span>Distance (km)</span><input class="inp" id="sKm" type="text" inputmode="decimal" autocomplete="off" value="${d.km ?? ''}"></label><label class="field"><span>Active energy (kcal)</span><input class="inp" id="sKcal" type="number" inputmode="numeric" value="${d.kcal ?? ''}"></label></div>
    <button class="btn" data-a="saveSteps">Save</button>
   </div>`);
}
async function pasteSteps(){
  let txt = '';
  try { txt = await navigator.clipboard.readText(); } catch(e) {}
  if (txt && applySteps(txt)) return;
  // clipboard not readable here (or empty): let her paste by hand
  openSheet(`${sheetHead('Paste your steps', 'From the Shortcut')}
   <div class="small muted mb">${txt ? 'The copied text was not understood: <b>' + esc(txt.slice(0,60)) + '</b>.<br>' : ''}Run the Shortcut, then press and hold in the box below → <b>Paste</b>.</div>
   <textarea class="inp" id="stepsPaste" style="height:90px;font-size:16px" placeholder="6420"></textarea>
   <button class="btn mt" data-a="stepsPasteGo">Import steps</button>`);
}
function applySteps(txt){
  const n = importSteps(txt);
  if (!n) return false;
  closeSheet(); render(); checkBadges();
  toast(n === 1 ? `Steps synced · ${fmtN(peekDay(todayKey()).steps || 0)} today` : `Steps synced · ${n} days`);
  return true;
}
function guideSheet(){
  const url = location.href.split('#')[0];
  openSheet(`${sheetHead('Steps Shortcut', 'One-time setup · 3 minutes')}
  <div class="glass dark card small" style="line-height:1.6">
   <b style="font-weight:600">1.</b> Open <b>Shortcuts</b> → <b>+</b> → name it <b>Bride Mode steps</b>.<br>
   <b style="font-weight:600">2.</b> Add <b>Find Health Samples</b>: Type <b>is Steps</b>, Start Date <b>is today</b>.<br>
   <b style="font-weight:600">3.</b> Add <b>Calculate Statistics</b> and tap the blue word to choose <b>Sum</b>.<br>
   <b style="font-weight:600">4.</b> Add <b>Text</b>, type <span style="font-family:ui-monospace,monospace;background:rgba(0,0,0,.25);padding:2px 6px;border-radius:6px">BM|</span> then insert the <b>Statistics</b> variable from the bar above the keyboard.<br>
   <b style="font-weight:600">5.</b> Add <b>Copy to Clipboard</b>.<br>
   <b style="font-weight:600">6.</b> Run it once and allow Health access.<br><br>
   Then each evening: run the Shortcut, open Bride Mode, tap the steps card → <b>Sync from Shortcut</b>.<br><br>
   Example text: <span style="font-family:ui-monospace,monospace;background:rgba(0,0,0,.25);padding:2px 6px;border-radius:6px">BM|8421</span>
  </div>
  <div class="glass dark card small" style="line-height:1.6"><b style="font-weight:600">Reminders</b><br>Web apps can't schedule notifications on their own. In Shortcuts → <b>Automation</b>, create: <b>Time of Day, Thursday 7:30</b> → <b>Show Notification</b> "Measurement day ✨", and <b>Daily 20:30</b> → run <b>Bride Mode steps</b> + a notification "Sync your steps".</div>
  <div class="small muted">App address: ${esc(url)}</div>`);
}

/* ================= ROAD / BADGES / STORY ================= */
function roadSheet(){
  const ms = milestones(), t = todayKey(), cur = currentWeight();
  const actualAt = k => { const e = valOnOrBefore('weight', k); return e && (k <= t) ? e.weight : null; };
  const unlocked = BADGES.filter(([id]) => S.badges[id]).length;
  openSheet(`${sheetHead('Your milestones', 'Road to the dress')}
   <div class="glass dark card"><div class="row"><div><div class="lbl">Weekly pace needed</div><div class="big" style="font-size:30px;margin-top:5px">${fmtN(weeklyPace(),2)}<span style="font-size:12px;letter-spacing:0;opacity:.75"> kg / week</span></div></div>${ring(cur != null && startWeight() != null ? clamp((startWeight()-cur)/(startWeight()-S.settings.goalWeight),0,1) : 0, 76)}</div></div>
   <div class="glass dark card"><div class="tl">${ms.map(m => { const done = m.date <= t; const a = m.kind === 'wedding' ? null : actualAt(m.date);
     return `<div class="tli ${m.kind==='goal'||m.kind==='wedding'?'goal':done?'done':''}"><div class="row" style="font-size:14px;${m.kind==='goal'?'font-weight:500':''}"><span>${m.label}</span><span>${m.w != null ? m.w + ' kg' : ''}</span></div><div class="lbl">${fmtShort(m.date)} ${m.date.slice(0,4)}${a != null && m.kind !== 'start' ? ` · you: ${fmtN(a,1)} kg` : ''}</div></div>`; }).join('')}</div></div>
   <div class="glass dark card"><div class="row mb"><span class="lbl">Badges</span><span class="lbl">${unlocked} / ${BADGES.length}</span></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px 6px">${BADGES.map(([id,n,ic]) => `<div class="badge"><div class="medal ${S.badges[id]?'':'lock'}">${icon(ic, S.badges[id]?'#7a2a18':'#fff')}</div>${n}</div>`).join('')}</div></div>
   <button class="btn" data-a="story">Monthly story</button>`);
}
function storySheet(){
  const t = todayKey(); if (!ui.storyMonth) ui.storyMonth = monthStart(t);
  const a = ui.storyMonth, d = pdate(a), b = dkey(new Date(d.getFullYear(), d.getMonth()+1, 0)), end = b < t ? b : t;
  const list = sessionsIn(a, b), work = list.filter(s => s.sport !== 'rest');
  let km = 0, st = 0, sd = 0, hab = 0, n = 0; if (a <= t) eachDay(a, end, k => { km += dayKm(k); const dd = peekDay(k); if (dd.steps != null) { st += dd.steps; sd++; } hab += habitCount(k); n++; });
  const w0 = valOnOrBefore('weight', addDays(a,-1)) || firstWith('weight'), w1 = valOnOrBefore('weight', end);
  const wa0 = valOnOrBefore('waist', addDays(a,-1)) || firstWith('waist'), wa1 = valOnOrBefore('waist', end);
  const top = Object.entries(musclesIn(list)).sort((x,y) => y[1]-x[1]).slice(0,3).map(([m]) => MUSCLES[m]);
  const badges = Object.entries(S.badges).filter(([,dt]) => dt >= a && dt <= b).length;
  const prevM = dkey(new Date(d.getFullYear(), d.getMonth()-1, 1)), nextM = dkey(new Date(d.getFullYear(), d.getMonth()+1, 1));
  const tile = (l, v) => `<div class="glass" style="padding:12px;border-radius:18px"><div class="lbl">${l}</div><div style="font-size:24px;font-weight:200;margin-top:4px">${v}</div></div>`;
  openSheet(`${sheetHead('Monthly story', 'Your recap')}
   <div class="row mb"><button class="x glass dark" data-a="storyNav" data-m="${prevM}">${icon('back')}</button><span>${MONTHS[d.getMonth()]} ${d.getFullYear()}</span><button class="x glass dark" data-a="storyNav" data-m="${nextM}" ${nextM > t ? 'disabled style="opacity:.3"' : ''}>${icon('chev')}</button></div>
   <div style="border-radius:28px;padding:22px 18px;background:linear-gradient(165deg,#f6a283,#ef7a57 45%,#d9708a);box-shadow:0 30px 50px -20px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.5);position:relative;overflow:hidden">
    <div style="position:absolute;width:220px;height:220px;border-radius:50%;background:#fff2ea;filter:blur(60px);opacity:.5;left:-80px;top:-80px"></div>
    <div class="lbl" style="position:relative">Bride Mode · ${MONTHS[d.getMonth()]}</div>
    <div style="font-size:30px;font-weight:300;line-height:1.15;margin:8px 0 18px;position:relative;letter-spacing:-.5px">${work.length ? `${work.length} workouts.<br>${fmtN(km,0)} km walked.<br>You showed up.` : 'A fresh page.<br>Let\'s fill it.'}</div>
    <div class="grid2" style="gap:10px;position:relative">${tile('Training', fmtDur(list.reduce((x,s)=>x+(s.duration||0),0)))}${tile('Avg steps', fmtN(sd ? st/sd : 0))}${tile('Habits', (n ? Math.round(hab/(n*4)*100) : 0) + '%')}${tile('Badges', badges)}${tile('Weight', w0 && w1 && w1.date >= a && w1.date !== w0.date ? sgn(w1.weight - w0.weight) + ' kg' : '—')}${tile('Waist', wa0 && wa1 && wa1.date >= a && wa1.date !== wa0.date ? sgn(wa1.waist - wa0.waist) + ' cm' : '—')}</div>
    ${top.length ? `<div class="small" style="margin-top:14px;position:relative">Most trained: ${top.join(', ')}</div>` : ''}
   </div>
   <div class="small muted mt center">Take a screenshot to keep or share it.</div>`);
}

/* ================= SETTINGS / BACKUP ================= */
function settingsSheet(){
  const s = S.settings;
  openSheet(`${sheetHead('Settings')}
   <label class="field"><span>Your first name</span><input class="inp" id="stName" value="${esc(s.name)}" placeholder="For your greeting"></label>
   <div class="grid2" style="gap:10px"><label class="field"><span>Start date</span><input type="date" class="inp" id="stStart" value="${s.startDate}"></label><label class="field"><span>Goal weight (kg)</span><input class="inp" id="stGoal" type="text" inputmode="decimal" autocomplete="off" value="${s.goalWeight}"></label></div>
   <label class="field"><span>First dress fitting</span><input type="date" class="inp" id="stFit" value="${s.fittingDate}"></label>
   <label class="field"><span>Wedding day</span><input type="date" class="inp" id="stWed" value="${s.weddingDate}"></label>
   <label class="row small mb" style="justify-content:flex-start;gap:10px"><input type="checkbox" id="stApprox" ${s.weddingApprox?'checked':''} style="width:20px;height:20px;accent-color:#fff"> Exact date not set yet (show months)</label>
   <button class="btn mb" data-a="saveSettings">Save</button>
   <div class="glass dark card">
    <button class="mrow" style="width:100%" data-a="guide"><span>Steps Shortcut and reminders</span>${icon('chev')}</button>
    <button class="mrow" style="width:100%" data-a="export"><span>Export backup${S.lastBackup ? `<span class="small muted" style="display:block">last ${fmtShort(S.lastBackup)}</span>` : ''}</span>${icon('share')}</button>
    <button class="mrow" style="width:100%" data-a="copyData"><span>Copy all my data<span class="small muted" style="display:block">to move it to another copy of the app</span></span>${icon('share')}</button>
    <button class="mrow" style="width:100%" data-a="pasteData"><span>Paste data from another copy</span>${icon('sync')}</button>
    <label class="mrow" style="width:100%"><span>Import backup</span><input type="file" accept="application/json,.json" id="importFile" style="display:none">${icon('sync')}</label>
    <button class="mrow" style="width:100%;color:#ffd3c2" data-a="reset"><span>Erase all data</span>${icon('trash','#ffd3c2')}</button>
   </div>
   <div class="small muted center">Everything is stored only on this phone.</div>`);
}
function saveSettings(){
  const s = S.settings; s.name = $('#stName').value.trim(); s.startDate = $('#stStart').value || s.startDate; s.goalWeight = num($('#stGoal').value) || s.goalWeight;
  s.fittingDate = $('#stFit').value || s.fittingDate; s.weddingDate = $('#stWed').value || s.weddingDate; s.weddingApprox = $('#stApprox').checked;
  save(); closeSheet(); render(); toast('Settings saved');
}
const blobToData = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });

async function backupJSON(){
  const photos = []; for (const p of S.photos) { const b = await PDB.get(p.id); if (b) photos.push({...p, data: await blobToData(b)}); }
  return JSON.stringify({app:'bride-mode', v:1, exported:new Date().toISOString(), state:S, photos});
}
function copyData(){
  const p = backupJSON().then(t => new Blob([t], {type:'text/plain'}));
  const done = () => { S.lastBackup = todayKey(); save(); toast('All your data is copied'); };
  try {
    if (window.ClipboardItem && navigator.clipboard.write) { navigator.clipboard.write([new ClipboardItem({'text/plain': p})]).then(done, fallback); return; }
  } catch(e) {}
  fallback();
  async function fallback(){ const t = await backupJSON(); try { await navigator.clipboard.writeText(t); done(); }
    catch(e) { openSheet(`${sheetHead('Copy your data')}<div class="small muted mb">Select all the text below and copy it.</div><textarea class="inp" style="height:220px;font-size:12px" readonly>${esc(t)}</textarea>`); } }
}
function pasteDataSheet(){
  openSheet(`${sheetHead('Paste your data', 'Transfer from another copy')}
   <div class="small muted mb">In the other copy of Bride Mode: Settings → <b>Copy all my data</b>. Then come back here, press and hold in the box below → <b>Paste</b>.</div>
   <textarea class="inp" id="pasteBox" style="height:200px;font-size:12px" placeholder="Paste here"></textarea>
   <button class="btn mt" data-a="restorePaste">Restore my data</button>`);
}
async function exportBackup(){
  toast('Preparing backup…');
  const photos = []; for (const p of S.photos) { const b = await PDB.get(p.id); if (b) photos.push({...p, data: await blobToData(b)}); }
  S.lastBackup = todayKey(); save();
  const blob = new Blob([JSON.stringify({app:'bride-mode', v:1, exported:new Date().toISOString(), state:S, photos})], {type:'application/json'});
  const name = `bride-mode-backup-${todayKey()}.json`, file = new File([blob], name, {type:'application/json'});
  if (navigator.canShare && navigator.canShare({files:[file]})) { try { await navigator.share({files:[file], title:'Bride Mode backup'}); render(); return; } catch(e) {} }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); render();
}
async function importBackup(file){ return importText(await file.text()); }
async function importText(txt){
  try {
    const j = JSON.parse(String(txt).trim()); if (j.app !== 'bride-mode' || !j.state) throw 0;
    if (!confirm(`Restore this backup? It has ${j.state.measurements.length} measurement entries, ${j.state.sessions.length} sessions and ${(j.photos||[]).length} photos. It replaces what is in this copy of the app.`)) return;
    for (const p of j.photos || []) { const b = await (await fetch(p.data)).blob(); await PDB.put(p.id, b); }
    S = j.state; save(); closeSheet(); render(); toast('Backup restored');
  } catch(e) { toast('This is not a Bride Mode backup'); }
}

/* ================= PHOTOS / CAMERA ================= */
function cameraSheet(){
  ui.cam = {pose:'Front', facing:'user', timer:3, stream:null, ghost:true};
  openSheet(`<div class="row mb"><button class="x glass dark" data-a="close">✕</button><div style="font-size:16px;font-weight:500">Thursday photo</div><button class="chip on" data-a="ghost" id="ghostBtn">Ghost on</button></div>
   <div class="cam" id="camBox"><video id="camVideo" playsinline autoplay muted class="mirror"></video><img class="ghostimg" id="ghostImg" alt=""><div id="ghostSil" style="position:absolute;inset:6% 0 4%;display:flex;justify-content:center;pointer-events:none">${mannequin({ghost:true, h:'100%', vb:'32 0 136 450'})}</div><div class="countdown" id="cd"></div></div>
   <div class="chips" style="justify-content:center;margin:12px 0">${['Front','Side','Back'].map(p => `<button class="chip ${p==='Front'?'on':''}" data-a="pose" data-p="${p}">${p}</button>`).join('')}</div>
   <div class="row" style="padding:0 12px"><button class="chip" data-a="timer" id="timerBtn">Timer 3s</button>
     <button data-a="shoot" aria-label="Take photo" style="width:74px;height:74px;border-radius:50%;border:3px solid #fff;padding:5px;box-shadow:0 0 22px rgba(255,160,120,.6)"><div style="width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffd2be 60%,#f29372)"></div></button>
     <button class="x glass dark" data-a="flip" aria-label="Switch camera">${icon('flip')}</button></div>
   <label class="btn ghost sm mt" style="display:block;text-align:center">Upload from library instead<input type="file" accept="image/*" id="photoFile" style="display:none"></label>`, 'full');
  startCam(); setGhost();
}
async function startCam(){
  stopCam(true); const v = $('#camVideo'); if (!v) return;
  try { const st = await navigator.mediaDevices.getUserMedia({video:{facingMode:ui.cam.facing, width:{ideal:1440}, height:{ideal:1920}}, audio:false});
    ui.cam.stream = st; v.srcObject = st; v.classList.toggle('mirror', ui.cam.facing === 'user');
  } catch(e) { $('#cd').innerHTML = '<div class="small center" style="padding:30px;font-weight:400">Camera not available here.<br>Use "Upload from library".</div>'; }
}
function stopCam(keep){ if (ui.cam && ui.cam.stream) { ui.cam.stream.getTracks().forEach(t => t.stop()); ui.cam.stream = null; } if (!keep && ui.cam) ui.cam = null; }
async function setGhost(){
  const img = $('#ghostImg'); if (!img || !ui.cam) return;
  const last = S.photos.filter(p => p.pose === ui.cam.pose).sort((a,b) => a.date < b.date ? 1 : -1)[0];
  img.src = last && ui.cam.ghost ? await photoURL(last.id) : ''; img.style.display = img.src ? '' : 'none';
  $('#ghostSil').style.display = ui.cam.ghost && !img.src ? 'flex' : 'none';
}
async function shoot(){
  const v = $('#camVideo'); if (!v || !v.videoWidth) return toast('Camera not ready');
  for (let i = ui.cam.timer; i > 0; i--) { $('#cd').textContent = i; await new Promise(r => setTimeout(r, 1000)); }
  $('#cd').textContent = '';
  const c = document.createElement('canvas'), W = v.videoWidth, H = v.videoHeight, tw = Math.min(W, H*3/4), th = tw*4/3, sc = Math.min(1, 1500/th);
  c.width = tw*sc; c.height = th*sc; const g = c.getContext('2d');
  if (ui.cam.facing === 'user') { g.translate(c.width, 0); g.scale(-1, 1); }
  g.drawImage(v, (W-tw)/2, (H-th)/2, tw, th, 0, 0, c.width, c.height);
  c.toBlob(b => storePhoto(b), 'image/jpeg', .86);
}
async function storePhoto(blob, date){
  const p = {id:uid(), date: date || todayKey(), pose: ui.cam ? ui.cam.pose : 'Front'};
  const old = S.photos.find(x => x.date === p.date && x.pose === p.pose);
  if (old) { await PDB.del(old.id); S.photos = S.photos.filter(x => x !== old); }
  await PDB.put(p.id, blob); S.photos.push(p); save(); checkBadges();
  toast(`${p.pose} photo saved`);
  const order = ['Front','Side','Back'], nx = order[order.indexOf(p.pose)+1];
  if (nx && ui.cam) { ui.cam.pose = nx; document.querySelectorAll('[data-a=pose]').forEach(b => b.classList.toggle('on', b.dataset.p === nx)); setGhost(); }
  else { closeSheet(); ui.tab = 'body'; render(); }
}
async function fileToBlob(file){
  const url = URL.createObjectURL(file), img = new Image(); img.src = url; await img.decode();
  const sc = Math.min(1, 1500 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = img.width*sc; c.height = img.height*sc;
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
  return new Promise(r => c.toBlob(r, 'image/jpeg', .86));
}
async function photoViewer(id){
  const p = S.photos.find(x => x.id === id); if (!p) return; const u = await photoURL(id);
  openSheet(`${sheetHead(p.pose, fmtLong(p.date))}<img src="${u}" alt="" style="width:100%;border-radius:20px;display:block;margin-bottom:14px"><button class="btn ghost" data-a="delPhoto" data-id="${id}">Delete photo</button>`);
}
async function compareSheet(pose){
  pose = pose || 'Front'; const ds = S.photos.filter(p => p.pose === pose).sort((a,b) => a.date < b.date ? -1 : 1);
  const A = ds[0], B = ds[ds.length-1];
  const opts = sel => ds.map(p => `<option value="${p.id}" ${p===sel?'selected':''}>${fmtShort(p.date)} ${p.date.slice(0,4)}</option>`).join('');
  openSheet(`${sheetHead('Compare', 'Slide to see the change')}
   <div class="chips mb">${['Front','Side','Back'].map(p => `<button class="chip ${p===pose?'on':''}" data-a="cmpPose" data-p="${p}">${p}</button>`).join('')}</div>
   ${ds.length < 2 ? '<div class="empty">You need at least two photos of this pose.</div>' : `
   <div class="grid2" style="gap:10px"><select class="inp" id="cmpA">${opts(A)}</select><select class="inp" id="cmpB">${opts(B)}</select></div>
   <div class="cmp mt" id="cmpBox"><img id="cmpImgA" alt=""><img id="cmpImgB" alt="" style="clip-path:inset(0 0 0 50%)"><div id="cmpLine" style="position:absolute;top:0;bottom:0;left:50%;width:2px;background:#fff;box-shadow:0 0 10px #fff"></div></div>
   <input type="range" id="cmpRange" min="0" max="100" value="50" style="width:100%;margin-top:12px;accent-color:#fff">`}`);
  if (ds.length >= 2) { $('#cmpImgA').src = await photoURL(A.id); $('#cmpImgB').src = await photoURL(B.id); }
}

/* ================= events ================= */
const A = {
  tab: t => { if (t.dataset.t !== ui.tab) { ui.hist.push(ui.tab); if (ui.hist.length > 20) ui.hist.shift(); } ui.tab = t.dataset.t; render(); scrollTo(0, 0); },
  close: () => sheetStack.length > 1 ? backSheet() : closeSheet(), closeBg: (t, e) => { if (e.target === t) closeSheet(); },
  steps: (t, e) => { if (e.target.closest('[data-a=goal]')) return; stepsSheet(); },
  goal: t => { day(todayKey()).goal = +t.dataset.g; save(); render(); },
  habit: t => { const h = t.dataset.h, k = todayKey();
    if (h === 'workout') { ui.tab = 'log'; render(); return; } if (h === 'steps') { stepsSheet(); return; }
    day(k)[h] = !peekDay(k)[h]; save(); render(); checkBadges(); },
  copyData: () => copyData(), pasteData: () => pasteDataSheet(), restorePaste: () => importText($('#pasteBox').value),
  road: () => roadSheet(), settings: () => settingsSheet(), saveSettings, guide: () => guideSheet(), export: () => exportBackup(),
  reset: () => { if (confirm('Erase all your data on this phone? This cannot be undone.') && confirm('Are you sure?')) { localStorage.removeItem(KEY); indexedDB.deleteDatabase('bridemode'); location.reload(); } },
  story: () => { ui.storyMonth = null; storySheet(); }, storyNav: t => { ui.storyMonth = t.dataset.m; storySheet(); },
  sport: t => { collectForm(); const s = t.dataset.s; if (ui.sport !== s) { ui.form = {}; ui.rows = s === 'home' ? [{name:'Glute bridge', sets:3, reps:15}] : []; } ui.sport = ui.sport === s ? null : s; render(); },
  pick: t => { collectForm(); const k = t.dataset.k, v = t.dataset.v; if (t.dataset.m === '1') { const a = ui.form[k] || []; ui.form[k] = a.includes(v) ? a.filter(x => x !== v) : a.concat(v); } else ui.form[k] = ui.form[k] === v ? null : v; render(); },
  rowadd: () => { collectForm(); ui.rows.push({name:'Squat', sets:3, reps:12}); render(); },
  rowdel: t => { collectForm(); ui.rows.splice(+t.dataset.i, 1); render(); },
  rowmus: t => { collectForm(); const r = ui.rows[+t.dataset.i]; r.muscles = r.muscles || []; const m = t.dataset.m; r.muscles = r.muscles.includes(m) ? r.muscles.filter(x => x !== m) : r.muscles.concat(m); render(); },
  saveSession, sess: t => sessionSheet(t.dataset.id),
  delSess: t => { if (!confirm('Delete this session?')) return; S.sessions = S.sessions.filter(s => s.id !== t.dataset.id); save(); closeSheet(); render(); },
  period: t => { ui.period = t.dataset.p; ui.poff = 0; render(); }, poff: t => { ui.poff = Math.min(0, ui.poff + +t.dataset.d); render(); },
  measure: () => measureSheet(false), saveMeas,
  editMeas: t => measureSheet(false, t.dataset.d),
  delMeas: t => { if (!confirm('Delete the measurements of ' + fmtLong(t.dataset.d) + '?')) return; S.measurements = S.measurements.filter(m => m.date !== t.dataset.d); save(); closeSheet(); render(); toast('Entry deleted'); },
  bmode: t => { ui.bmode = t.dataset.m; render(); }, outline: () => { ui.outline = !ui.outline; render(); },
  bfield: t => { ui.bfield = t.dataset.f; render(); }, brange: t => { ui.brange = t.dataset.r; render(); },
  paste: () => pasteSteps(),
  stepsPasteGo: () => { const v = $('#stepsPaste').value; if (!applySteps(v)) toast('No number found. Check the Shortcut result.'); },
  saveSteps: () => { const k = $('#sDate').value || todayKey(), d = day(k); const st = num($('#sSteps').value), km = num($('#sKm').value), kc = num($('#sKcal').value);
    if (st != null) d.steps = Math.round(st); if (km != null) d.km = km; else delete d.km; if (kc != null) d.kcal = Math.round(kc); save(); closeSheet(); render(); checkBadges(); toast('Steps saved'); },
  camera: () => cameraSheet(),
  pose: t => { ui.cam.pose = t.dataset.p; document.querySelectorAll('[data-a=pose]').forEach(b => b.classList.toggle('on', b === t)); setGhost(); },
  ghost: t => { ui.cam.ghost = !ui.cam.ghost; t.textContent = ui.cam.ghost ? 'Ghost on' : 'Ghost off'; t.classList.toggle('on', ui.cam.ghost); setGhost(); },
  timer: t => { const n = {0:3, 3:10, 10:0}[ui.cam.timer]; ui.cam.timer = n; t.textContent = n ? `Timer ${n}s` : 'No timer'; },
  flip: () => { ui.cam.facing = ui.cam.facing === 'user' ? 'environment' : 'user'; startCam(); },
  shoot: () => shoot(),
  photo: t => photoViewer(t.dataset.id),
  delPhoto: async t => { if (!confirm('Delete this photo?')) return; await PDB.del(t.dataset.id); S.photos = S.photos.filter(p => p.id !== t.dataset.id); save(); closeSheet(); render(); },
  compare: () => compareSheet('Front'), cmpPose: t => compareSheet(t.dataset.p),
};
document.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (!t || t.disabled) return; const f = A[t.dataset.a]; if (f) f(t, e); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'cmpRange') { $('#cmpImgB').style.clipPath = `inset(0 0 0 ${t.value}%)`; $('#cmpLine').style.left = t.value + '%'; }
  if (t.dataset.f === 'rpe') $('#rpeOut').textContent = t.value;
  if (ui.sport === 'running' && (t.dataset.f === 'duration' || t.dataset.f === 'distance')) { collectForm(); const b = $('#paceBox b'); if (b) b.textContent = fmtPace(parseDuration(ui.form.duration), num(ui.form.distance)); }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'mDate' && !$('#wName') && S.measurements.some(m => m.date === t.value)) { measureSheet(false, t.value); return; }
  if (t.id === 'logDate') { collectForm(); ui.logDate = t.value || todayKey(); render(); }
  if (t.dataset.rf === 'name') { collectForm(); render(); }
  if (t.id === 'importFile' && t.files[0]) importBackup(t.files[0]);
  if (t.id === 'photoFile' && t.files[0]) { const b = await fileToBlob(t.files[0]); storePhoto(b); }
  if (t.id === 'cmpA' || t.id === 'cmpB') { const img = t.id === 'cmpA' ? '#cmpImgA' : '#cmpImgB'; $(img).src = await photoURL(t.value); }
});


/* ================= chart cursor ================= */
document.addEventListener('pointerdown', e => { const c = e.target.closest('[data-chart]'); if (c) { ui.scrub = c; chartScrub(c, e.clientX); } });
document.addEventListener('pointermove', e => { if (ui.scrub) chartScrub(ui.scrub, e.clientX); });
document.addEventListener('touchmove', e => { if (ui.scrub && e.touches[0]) chartScrub(ui.scrub, e.touches[0].clientX); }, {passive:true});
['pointerup','pointercancel','touchend'].forEach(t => document.addEventListener(t, () => { ui.scrub = null; }));

/* ================= gestures: swipe down closes a sheet, fast swipe right goes back ================= */
function ptr(p, spin){
  let el = $('#ptr'); if (!el) { el = document.createElement('div'); el.id = 'ptr'; el.className = 'glass'; el.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 8px);z-index:40;padding:8px 14px;border-radius:99px;font-size:13px;display:flex;align-items:center;gap:8px;transform:translate(-50%,-80px);transition:transform .25s,opacity .25s;white-space:nowrap'; document.body.appendChild(el); }
  const ready = p > 75 * .55 * 1.8 || spin;
  el.innerHTML = `<span style="display:inline-flex;width:18px;height:18px;${spin ? 'animation:spin 1s linear infinite' : `transform:rotate(${p*3}deg)`}">${icon('sync')}</span>${spin ? 'Syncing steps…' : ready ? 'Release to sync steps' : 'Pull to sync steps'}`;
  el.style.opacity = p ? 1 : 0; el.style.transform = `translate(-50%, ${p ? Math.min(p, 70) - 30 : -80}px)`;
}
(function gestures(){
  let g = null;
  const noSwipe = el => el.closest('input[type=range], .hscroll, .cmp, video, textarea, select');
  document.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) { g = null; return; }
    const t = e.touches[0], sh = e.target.closest('.sheet');
    g = {x:t.clientX, y:t.clientY, t:Date.now(), sh, dx:0, dy:0, mode:null, blocked: !!noSwipe(e.target), top: sh ? sh.scrollTop <= 0 : false};
  }, {passive:true});
  document.addEventListener('touchmove', e => {
    if (!g || g.blocked) return;
    const t = e.touches[0]; g.dx = t.clientX - g.x; g.dy = t.clientY - g.y;
    if (!g.mode) {
      if (Math.abs(g.dx) < 8 && Math.abs(g.dy) < 8) return;
      g.mode = Math.abs(g.dx) > Math.abs(g.dy) ? (g.dx > 0 ? 'right' : 'none') : (g.dy > 0 && g.sh && g.top ? 'down' : g.dy > 0 && !g.sh && window.scrollY <= 0 ? 'pull' : 'none');
    }
    if (g.mode === 'down' && g.sh) { if (g.sh.scrollTop > 0) { g.mode = 'none'; return; } e.preventDefault(); g.sh.style.transition = 'none'; g.sh.style.transform = `translateY(${Math.max(0, g.dy)}px)`; }
    if (g.mode === 'pull') { e.preventDefault(); const p = Math.min(140, g.dy * .55); ptr(p); $('#app').style.transition = 'none'; $('#app').style.transform = `translateY(${p}px)`; }
    if (g.mode === 'right') { const el = g.sh || $('#app'); el.style.transition = 'none'; el.style.transform = `translateX(${Math.max(0, g.dx)*.6}px)`; }
  }, {passive:false});
  document.addEventListener('touchend', () => {
    if (!g) return; const dt = Math.max(1, Date.now() - g.t);
    if (g.mode === 'down' && g.sh) {
      if (g.dy > 120 || (g.dy > 40 && g.dy / dt > .5)) animateClose(g.sh, 'down', closeSheet);
      else { g.sh.style.transition = 'transform .25s cubic-bezier(.2,.9,.3,1)'; g.sh.style.transform = ''; }
    }
    if (g.mode === 'pull') {
      const ok = g.dy * .55 > 75; $('#app').style.transition = 'transform .3s cubic-bezier(.2,.9,.3,1)'; $('#app').style.transform = '';
      if (ok) { ptr(60, true); pasteSteps().finally(() => setTimeout(() => ptr(0), 300)); } else ptr(0);
    }
    if (g.mode === 'right') {
      const el = g.sh || $('#app'), fast = g.dx > 60 && g.dx / dt > .35, far = g.dx > 140;
      el.style.transition = 'transform .25s cubic-bezier(.2,.9,.3,1)'; el.style.transform = '';
      if (fast || far) { if (!goBack() && !g.sh) {} }
    }
    g = null;
  }, {passive:true});
})();

/* ================= boot ================= */
(function boot(){
  if (location.hash.length > 1) { const h = decodeURIComponent(location.hash.slice(1)); const n = importSteps(h.replace(/^steps=/, '')); if (n) setTimeout(() => toast(`Steps synced · ${n} day${n>1?'s':''}`), 500); history.replaceState(null, '', location.pathname + location.search); }
  render(); checkBadges();
  if (!S.measurements.length) setTimeout(() => measureSheet(true), 300);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(()=>{});
  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
})();
