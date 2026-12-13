/* LearnOn 프로토타입 — 공통 코어: 상태 · 라우팅 · 입력 바인딩 · 모달 · 채팅 · 진행자 패널
   과목은 courses/C*.js 에서 LO.course({...})로 등록한다. */
window.LO = (function(){
'use strict';
const KEY = 'learnon.v1';
const C = {};            // 과목 정의 레지스트리
const ACT = {};          // data-act 액션
const RESP = {};         // 채팅 응답기 (chatId 접두어 → fn)
const UI = {bell:false, tab:{}, typing:{}, drawer:false};
let DB = {sessions:{}, active:{}, current:null, consent:false, autofill:true, seq:{}};

/* ---------- 저장 ---------- */
function load(){ try{ const s = localStorage.getItem(KEY); if(s) DB = Object.assign(DB, JSON.parse(s)); }catch(e){} }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(DB)); }catch(e){} }

/* ---------- 유틸 ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nl = s => esc(s).replace(/\n/g,'<br>');
function getp(o, p){ return p.split('.').reduce((a,k)=> a==null ? undefined : a[k], o); }
function setp(o, p, v){ const ks = p.split('.'); let a = o; ks.slice(0,-1).forEach(k=>{ if(a[k]==null || typeof a[k] !== 'object') a[k] = /^\d+$/.test(k)?[]:{}; a = a[k]; }); a[ks[ks.length-1]] = v; }
const blank = v => v==null || String(v).trim()==='';
const now = () => new Date().toISOString();
function fmt(iso){ if(!iso) return ''; const d = new Date(iso); const p = n=>String(n).padStart(2,'0'); return `${d.getMonth()+1}/${d.getDate()} ${p(d.getHours())}:${p(d.getMinutes())}`; }
const DOW = ['월','화','수','목','금','토','일'];
/* 가상 학기 2026-2: 1주차 월요일 = 2026-08-31 */
function wd(week, dow=0){ const d = new Date(2026,7,31 + (week-1)*7 + dow); return `${d.getMonth()+1}/${d.getDate()}(${DOW[dow]})`; }
const AIICON = {O:'<span class="ai ai-O" title="허용">○</span>', '△':'<span class="ai ai-T" title="조건부">△</span>', X:'<span class="ai ai-X" title="금지">✕</span>'};
const AITXT = {O:'허용', '△':'조건부', X:'금지'};

/* ---------- 세션 ---------- */
function cur(){ return DB.sessions[DB.current] || null; }
function CC(){ const s = cur(); return s ? C[s.courseId] : null; }
function newSession(cid, opt={}){
  const id = 'S' + Date.now().toString(36) + Math.random().toString(36).slice(2,5);
  const s = {id, courseId:cid, startedAt:now(), week:1, d:{}, demo:{}, read:[], log:[], tasks:{}, isDemo:!!opt.isDemo};
  C[cid].init && C[cid].init(s);
  DB.sessions[id] = s; DB.active[cid] = id; DB.current = id; save();
  log('session.start', {isDemo:s.isDemo});
  return s;
}
function useCourse(cid){ const sid = DB.active[cid]; if(sid && DB.sessions[sid]){ DB.current = sid; save(); return DB.sessions[sid]; } return newSession(cid); }
const g = p => { const s = cur(); return s ? getp(s.d, p) : undefined; };
const sset = (p, v) => { setp(cur().d, p, v); save(); };
const isDemo = key => !!(cur() && cur().demo[key]);
const demoBadge = key => isDemo(key) ? ' <span class="badge b-demo" title="진행자가 건너뛴 단계를 페르소나 예시로 채웠습니다">예시 응답</span>' : '';

/* ---------- 행동 로그 (자유서술·채팅 원문 제외) ---------- */
function log(action, extra={}){
  const s = cur(); if(!s) return;
  s.log.push({sessionId:s.id, courseId:s.courseId, week:s.week, screen:location.hash.replace('#','') || '/', action, at:now(), branchId:extra.branchId ?? null, autofilled:!!extra.autofilled, intent:extra.intent ?? undefined});
  if(s.log.length > 2000) s.log.shift();
  save();
}

/* ---------- 입력 헬퍼 (data-bind) ---------- */
function attrs(o){ return `${o.ph?` placeholder="${esc(o.ph)}"`:''}${o.ro?' readonly':''}${o.dis?' disabled':''}${o.id?` id="${o.id}"`:''}${o.rr?' data-rr="1"':''}${o.cls?` class="${o.cls}"`:''}${o.max?` maxlength="${o.max}"`:''}${o.paste?` data-paste="${o.paste}"`:''}`; }
function inp(p, o={}){ return `<input type="${o.type||'text'}" data-bind="${p}" value="${esc(o.val ?? g(p) ?? '')}"${attrs(o)}${o.min!=null?` min="${o.min}"`:''}${o.maxv!=null?` max="${o.maxv}"`:''}>`; }
function ta(p, o={}){ const v = o.val ?? g(p) ?? ''; return `<textarea data-bind="${p}" rows="${o.rows||3}"${attrs(o)}>${esc(v)}</textarea>${o.count?`<div class="count" data-count="${p}">${String(v).length}자${o.count===true?'':' · '+o.count}</div>`:''}`; }
function seg(p, opts, o={}){ const v = o.val ?? g(p); const n = 'r'+Math.random().toString(36).slice(2,8);
  return `<span class="seg${o.ro?' dis':''}" role="radiogroup">${opts.map(x=>{ const [val,lab] = Array.isArray(x)?x:[x,x]; return `<label><input type="radio" name="${n}" data-bind="${p}" value="${esc(val)}"${String(v)===String(val)?' checked':''}${o.ro?' disabled':''}${o.rr!==false?' data-rr="1"':''}>${lab}</label>`; }).join('')}</span>`; }
function radios(p, opts, o={}){ const v = o.val ?? g(p); const n = 'r'+Math.random().toString(36).slice(2,8);
  return `<div class="radio-list">${opts.map(x=>{ const [val,lab] = Array.isArray(x)?x:[x,x]; return `<label><input type="radio" name="${n}" data-bind="${p}" value="${esc(val)}"${String(v)===String(val)?' checked':''}${o.ro?' disabled':''} data-rr="1"><span>${lab}</span></label>`; }).join('')}</div>`; }
function chk(p, label, o={}){ return `<label class="check"><input type="checkbox" data-bind="${p}"${(o.val ?? g(p))?' checked':''}${o.ro?' disabled':''}${o.rr!==false?' data-rr="1"':''}> ${label}</label>`; }
function btn(label, act, arg='', o={}){ return `<button type="button" class="btn ${o.cls||''}" data-act="${act}" data-arg="${esc(arg)}"${o.dis?' disabled':''}${o.title?` title="${esc(o.title)}"`:''}>${label}</button>`; }
const link = (label, href, cls='') => `<a class="${cls}" href="#${href}">${label}</a>`;
const badge = (t, k='gray') => `<span class="badge b-${k}">${t}</span>`;
const note = (html, k='info') => `<div class="note ${k}">${html}</div>`;
function table(head, rows, o={}){ return `<div class="scroll"><table class="${o.cls||''}"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr${r.cls?` class="${r.cls}"`:''}>${(r.cells||r).map(c=>`<td>${c ?? ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
const lockMsg = '<span class="badge b-lock">🔒 잠김</span>';

/* G-07 단계 상단 고정 바 */
function stepBar(o){
  return `<div class="stepbar"><span class="w">${o.week}주차</span><span>${o.stage}</span>${badge(o.unit||'개인', o.unit==='팀 공용'?'info':'gray')}<span class="row" style="gap:6px">AI ${AIICON[o.ai]} <b>${AITXT[o.ai]}</b></span><span class="why">${o.why||''}</span>${o.chips?`<div class="chips">${o.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`:''}</div>`;
}
/* 잠긴 주소 직접 진입 → 선행 활동 안내 */
function gate(o){
  const s = cur();
  if(o.week && s.week < o.week) return `<div class="card"><h2>${lockMsg} 아직 공개되지 않았어요</h2><p>이 활동은 <b>${o.week}주차</b>에 열립니다. 지금은 ${s.week}주차예요.</p>${link('← 강좌 홈으로', `/c/${s.courseId}`,'btn')}</div>`;
  if(o.need) return `<div class="card"><h2>${lockMsg} 먼저 해야 할 활동이 있어요</h2><p>${o.need.text}</p>${link(o.need.label+' →', o.need.href,'btn pri')}</div>`;
  return '';
}

/* ---------- 모달 ---------- */
let modalOk = null;
function modal(html){ document.getElementById('modal-root').innerHTML = `<div class="modal-bg" data-act="modal.bg"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`; const f = document.querySelector('.modal button.pri, .modal button'); f && f.focus(); }
function closeModal(){ document.getElementById('modal-root').innerHTML = ''; modalOk = null; }
/* 확정 전 요약 확인: 돌아가서 수정 / 확정 */
function confirmBox(o){
  modalOk = o.onOk;
  modal(`<h3>${o.title||'제출 전에 확인해 주세요'}</h3>${o.body?`<p>${o.body}</p>`:''}${o.summary?`<dl class="summary">${o.summary.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v||'—')}</dd>`).join('')}</dl>`:''}<div class="acts3"><button class="btn" data-act="modal.close">${o.cancel||'돌아가서 수정'}</button><button class="btn pri" data-act="modal.ok">${o.ok||'확정'}</button></div>`);
}
function alertBox(title, body){ modal(`<h3>${title}</h3><div>${body}</div><div class="acts3"><button class="btn pri" data-act="modal.close">확인</button></div>`); }
/* 필수 입력 검사: [[path,label]] → 첫 누락 칸으로 이동 */
function require(fields){
  const miss = fields.filter(([p]) => blank(g(p)));
  document.querySelectorAll('.err').forEach(e=>e.classList.remove('err'));
  if(!miss.length) return true;
  miss.forEach(([p])=> document.querySelectorAll(`[data-bind="${p}"]`).forEach(el=>{ (el.type==='radio'? el.closest('.seg,.radio-list') : el)?.classList.add('err'); }));
  const first = document.querySelector(`[data-bind="${miss[0][0]}"]`);
  if(first){ first.scrollIntoView({block:'center'}); first.focus(); }
  toast(`필수 항목을 채워 주세요: ${miss.map(m=>m[1]).join(', ')}`);
  return false;
}
function toast(t){ let el = document.getElementById('toast'); if(!el){ el = document.createElement('div'); el.id='toast'; el.style.cssText='position:fixed;left:50%;bottom:70px;transform:translateX(-50%);background:#222;color:#fff;padding:9px 16px;border-radius:6px;z-index:90;font-size:13px;max-width:90vw'; document.body.appendChild(el);} el.textContent = t; el.style.display='block'; clearTimeout(el._t); el._t = setTimeout(()=> el.style.display='none', 2600); }

/* ---------- 채팅 (더미 AI) ---------- */
function chatMsgs(id){ const s = cur(); s.d.chats = s.d.chats || {}; return s.d.chats[id] = s.d.chats[id] || []; }
function chatBox(id, o){
  const ms = chatMsgs(id);
  return `<div class="chat${o.static?' static':''}" data-chatbox="${id}">
    <div class="hd"><b>${o.title}</b>${o.scope?`<div class="scope">${o.scope}</div>`:''}</div>
    <div class="msgs">${(o.intro?`<div class="msg sys">${o.intro}</div>`:'') + ms.map(m=>`<div class="msg ${m.role}">${m.html || nl(m.text)}${m.acts&&m.acts.length?`<div class="acts2">${m.acts.map(a=>btn(a.label, a.act, a.arg||'', {cls:'sm'})).join('')}</div>`:''}</div>`).join('')}${UI.typing[id]?'<div class="typing">입력 중…</div>':''}</div>
    ${o.disabled?`<div class="note gray" style="margin:10px">${o.disabled}</div>`:`${o.chips?`<div class="chips">${o.chips.map(c=>`<button type="button" class="chip" data-act="chat.chip" data-arg="${esc(id+'|'+c)}">${esc(c)}</button>`).join('')}</div>`:''}
    <form data-chat="${id}"><input type="text" name="q" placeholder="${o.ph||'메시지를 입력하세요'}" autocomplete="off" aria-label="메시지"><button class="btn pri">보내기</button></form>`}
  </div>`;
}
function chatSend(id, text){
  text = String(text||'').trim(); if(!text) return;
  const ms = chatMsgs(id); ms.push({role:'u', text, at:now()});
  const key = Object.keys(RESP).find(k => id.startsWith(k));
  const r = RESP[key] ? RESP[key](text, id, cur()) : {text:'(응답 규칙 없음)', intent:'other'};
  ms[ms.length-1].intent = r.intent;
  log('chat.send', {intent:r.intent});
  UI.typing[id] = true; save(); render();
  const [a,b] = r.delay || [600,1500];
  setTimeout(()=>{ UI.typing[id] = false; chatMsgs(id).push(Object.assign({role:'a', at:now()}, r, {delay:undefined})); r.after && r.after(); save(); render(); }, a + Math.random()*(b-a));
}

/* ---------- 과목 등록 ---------- */
function course(def){ C[def.id] = def; }

/* ---------- 라우팅 ---------- */
function route(){ const h = location.hash.replace(/^#\/?/,''); return h ? h.split('/').map(decodeURIComponent) : []; }
function go(path){ if(location.hash === '#'+path) render(); else location.hash = path; }

/* ---------- 렌더 ---------- */
function header(){
  const s = cur(), def = CC();
  const notifs = s ? notifList() : [];
  const unread = notifs.filter(n=>!s.read.includes(n.id)).length;
  const p = def ? def.persona : null;
  return `<div class="util"><div class="in"><a>누리대학교 (가상)</a><a>학술정보원</a><a>포털</a><span class="lang"><b>한국어</b> · <a title="한국어만 동작합니다">English</a></span></div></div>
  <header class="hdr"><div class="in">
    <a class="logo" href="#${s?'/dash':'/select'}"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="7" fill="#1d3d6e"/><path d="M8 7v14h11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="19.5" cy="9.5" r="3" fill="#ffcc33"/></svg>LearnOn <small>누리대학교</small></a>
    <nav class="menu"><span>학위과정</span><span>비교과과정</span><span>이용안내</span><span>마이페이지</span></nav>
    <div class="hdr-r">${s?`<button class="bell" data-act="bell" aria-label="알림 ${unread}개"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#34404f" stroke-width="2"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg>${unread?`<span class="cnt">${unread}</span>`:''}</button>
      <span class="me"><img src="img/user.png" alt="">${esc(p.name)}</span>
      <a class="btn sm" href="#/select">다른 수업 체험하기</a>`:''}</div>
    ${UI.bell && s ? `<div class="notif-pop"><h4>알림</h4>${notifs.length? notifs.slice().reverse().map(n=>`<a class="it${s.read.includes(n.id)?'':' unread'}" data-act="notif" data-arg="${n.id}">${esc(n.text)}<small>${n.week}주차 · ${esc(def.config.info.title)}</small></a>`).join('') : '<div class="it">새 알림이 없어요.</div>'}</div>`:''}
  </div></header>`;
}
function notifList(){ const s = cur(), def = CC(); if(!s||!def) return []; return (def.notifications||[]).filter(n => n.week <= s.week && (!n.cond || n.cond(s))); }

function courseShell(def, s, key, inner, crumbs){
  const ci = def.config.info, conf = def.config;
  const items = [
    ['home','강좌 홈',''], ['syllabus','강의계획서','syllabus'], ['aiscale','AI 활용 단계표','aiscale'], ['notice','공지사항 · Q&A','notice'],
    'sep', ...(def.navModules ? def.navModules(s) : []), 'sep',
    ['grade','성적','grade'],
    ...(conf.meeting && conf.meeting.enabled ? [['meeting', conf.meeting.name, 'meeting']] : []),
    ...(conf.report && conf.report.enabled !== false && conf.report.metrics ? [['report','자기 점검 리포트','report']] : []),
    ['appeal','이의신청','appeal']
  ];
  const nav = items.map(it => it==='sep' ? '<div class="sep"></div>' : `<a href="#/c/${def.id}${it[2]?'/'+it[2]:''}" class="${key===it[0]?'on':''}">${it[1]}${it[3]?`<span class="lk">${it[3]}</span>`:''}</a>`).join('');
  const cr = [['대시보드','/dash'], [ci.title, `/c/${def.id}`], ...(crumbs||[])];
  return `<div class="wrap" style="--cc:${ci.color};--ccbg:color-mix(in srgb, ${ci.color} 9%, #fff)">
    <div class="crumb">${cr.map((c,i)=> i===cr.length-1 ? `<b>${esc(c[0])}</b>` : `<a href="#${c[1]}">${esc(c[0])}</a>`).join(' &gt; ')}</div>
    <div class="course-top"><h1>${esc(ci.title)} <small style="font-weight:400;color:rgba(255,255,255,.85);font-size:13px">${esc(ci.titleEn)}</small></h1><div class="meta">${esc(ci.code)} · ${esc(ci.professor)} 교수 · ${esc(ci.schedule)} · ${esc(ci.room)} · <b>현재 ${s.week}주차</b></div></div>
    <div class="cols" style="margin-top:14px"><nav class="lnav" aria-label="강좌 메뉴"><h4>강좌 메뉴</h4>${nav}</nav><main>${inner}</main></div></div>`;
}

let lastFocus = null;
function render(){
  const app = document.getElementById('app');
  // 포커스 보존
  const ae = document.activeElement;
  if(ae && (ae.dataset && (ae.dataset.bind || ae.name==='q'))){ lastFocus = {bind:ae.dataset.bind, chat:ae.closest('[data-chat]')?.dataset.chat, ss:ae.selectionStart, se:ae.selectionEnd, val: ae.name==='q'?ae.value:null}; } else lastFocus = null;
  const scrolls = [...document.querySelectorAll('[data-keep-scroll]')].map(e=>[e.dataset.keepScroll, e.scrollTop]);

  const r = route();
  let html;
  try { html = dispatch(r); } catch(e){ console.error(e); html = `<div class="wrap"><div class="card"><h2>화면을 그리는 중 오류가 났어요</h2><pre style="white-space:pre-wrap">${esc(e.stack||e)}</pre></div></div>`; }
  app.innerHTML = (r[0]==='select' || !cur() ? '' : header()) + html;
  renderDrawer();
  // 후처리
  document.querySelectorAll('.chat .msgs').forEach(m => m.scrollTop = m.scrollHeight);
  scrolls.forEach(([k,t])=>{ const e = document.querySelector(`[data-keep-scroll="${k}"]`); if(e) e.scrollTop = t; });
  if(lastFocus){
    const el = lastFocus.chat ? document.querySelector(`[data-chat="${lastFocus.chat}"] input`) : document.querySelector(`[data-bind="${lastFocus.bind}"]`);
    if(el){ if(lastFocus.val!=null) el.value = lastFocus.val; el.focus({preventScroll:true}); try{ el.setSelectionRange(lastFocus.ss, lastFocus.se); }catch(e){} }
  }
  math();
}
function math(){ if(window.renderMathInElement){ try{ renderMathInElement(document.getElementById('app'), {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}], throwOnError:false}); }catch(e){} } }

function dispatch(r){
  const SC = LO.screens;
  if(r[0]==='select' || r.length===0) return SC.select();
  if(!cur()) { setTimeout(()=>go('/select')); return ''; }
  if(r[0]==='dash') return SC.dash();
  if(r[0]==='c'){
    const cid = r[1];
    if(!C[cid]) return SC.notFound();
    if(cur().courseId !== cid){
      if(DB.active[cid] && DB.sessions[DB.active[cid]]){ DB.current = DB.active[cid]; save(); }
      else { setTimeout(()=>go('/select')); return ''; }
    }
    const def = C[cid], s = cur();
    const key = r[2] || 'home', rest = r.slice(3);
    let out = SC[key] ? SC[key](def, s, rest) : (def.routes && def.routes[key] ? def.routes[key](s, rest) : null);
    if(out == null) return SC.notFound();
    if(typeof out === 'string') out = {html:out};
    if(out.full) return `<div class="wrap" style="--cc:${def.config.info.color};--ccbg:color-mix(in srgb, ${def.config.info.color} 9%, #fff)">${out.html}</div>`;
    return courseShell(def, s, out.nav || key, out.html, out.crumb);
  }
  return SC.notFound();
}

/* ---------- 이벤트 위임 ---------- */
function onInput(e){
  const el = e.target; const p = el.dataset && el.dataset.bind; if(!p || !cur()) return;
  let v = el.type==='checkbox' ? el.checked : el.value;
  if(el.type==='radio' && !el.checked) return;
  if(el.type==='number' && v!=='') v = Number(v);
  setp(cur().d, p, v); save();
  document.querySelectorAll(`[data-count="${p}"]`).forEach(c=> c.textContent = String(v).length + '자' + (c.textContent.includes('·') ? ' ·' + c.textContent.split('·').slice(1).join('·') : ''));
  el.classList.remove('err'); el.closest('.err')?.classList.remove('err');
  const hook = CC() && CC().onBind; hook && hook(p, v, cur());
  if(el.dataset.rr && (e.type==='change' || el.type==='radio' || el.type==='checkbox')) render();
}
document.addEventListener('input', onInput);
document.addEventListener('change', e => { if(e.target.type==='radio' || e.target.type==='checkbox' || e.target.tagName==='SELECT') onInput(e); });
document.addEventListener('paste', e => {
  const el = e.target; if(!el.dataset || !el.dataset.paste) return;
  const t = (e.clipboardData || window.clipboardData).getData('text');
  if(t && t.length >= Number(el.dataset.paste)) toast('직접 쓴 메모인가요? 이 단계는 AI ✕예요. (안내만 하며 기록·감점하지 않아요)');
});
document.addEventListener('click', e => {
  if(e.target.closest('#drawer')) return;
  const a = e.target.closest('[data-act]');
  if(!a){ if(UI.bell && !e.target.closest('.notif-pop')){ UI.bell=false; render(); } return; }
  const name = a.dataset.act;
  if(name==='modal.bg' && e.target !== a) return;
  e.preventDefault();
  const fn = ACT[name]; if(!fn) return console.warn('no action', name);
  const res = fn(a.dataset.arg, a, e);
  if(res !== false) render();
});
document.addEventListener('submit', e => {
  const f = e.target; if(f.dataset.chat){ e.preventDefault(); const q = f.q.value; f.q.value=''; chatSend(f.dataset.chat, q); }
  else e.preventDefault();
});
document.addEventListener('keydown', e => {
  if(e.shiftKey && (e.key==='D' || e.key==='d') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ e.preventDefault(); toggleDrawer(); }
  if(e.key==='Escape'){ if(document.querySelector('.modal-bg')) closeModal(); else if(UI.drawer) toggleDrawer(false); }
});
window.addEventListener('hashchange', ()=>{ UI.bell=false; render(); window.scrollTo(0,0); log('view'); });

ACT['modal.close'] = ()=>{ closeModal(); return false; };
ACT['modal.bg'] = ()=>{ closeModal(); return false; };
ACT['modal.ok'] = ()=>{ const f = modalOk; closeModal(); f && f(); };
ACT['bell'] = ()=>{ UI.bell = !UI.bell; };
ACT['notif'] = id => { const s = cur(); if(!s.read.includes(id)) s.read.push(id); const n = notifList().find(x=>x.id===id); UI.bell=false; save(); log('notif.open'); if(n && n.href) { go(n.href); return false; } };
ACT['chat.chip'] = arg => { const i = arg.indexOf('|'); chatSend(arg.slice(0,i), arg.slice(i+1)); return false; };
ACT['tab'] = arg => { const [k,v] = arg.split('|'); UI.tab[k] = v; };
ACT['go'] = arg => { go(arg); return false; };

/* ---------- 진행자 패널 (D-01 ~ D-08) ---------- */
document.getElementById('proto-badge').addEventListener('click', ()=> toggleDrawer());
function toggleDrawer(v){ UI.drawer = v ?? !UI.drawer; renderDrawer(); }
const TASK_ST = ['','독립 완료','도움 후 완료','미완료','건너뜀'];
function renderDrawer(){
  const d = document.getElementById('drawer');
  d.classList.toggle('open', UI.drawer); d.setAttribute('aria-hidden', !UI.drawer);
  if(!UI.drawer){ d.innerHTML=''; return; }
  const s = cur(), def = CC();
  const hide = def && def.config.sim && def.config.sim.hide || [];
  d.innerHTML = `<div class="sec row between"><h3>진행자 패널</h3><button class="btn" data-act="drawer.close">닫기 ✕</button></div>
  ${s ? `<div class="sec"><div class="kv"><span>수업</span><b>${esc(def.config.info.title)} (${def.id})</b><span>페르소나</span><b>${esc(def.persona.id)} ${esc(def.persona.name)}</b><span>세션</span><b>${s.id}${s.isDemo?' · 예시 세션':''}</b><span>현재 시점</span><b>${s.week}주차${s.flag9b?' 후반':''}</b></div></div>
  <div class="sec"><h4>D-02 시점 이동</h4><div class="row" style="gap:6px">${def.presets.map(p=>`<button class="btn${(s.week===p.week && (!!p.late)===(!!s.flag9b))?' on':''}" data-act="sim.move" data-arg="${p.key}">${p.label}</button>`).join('')}</div>
    <div class="row" style="margin-top:8px"><button class="btn" data-act="sim.next">다음 주차 체험 →</button></div>
    <h4 style="margin-top:12px">D-03 건너뛴 과업 자동 채우기</h4><label><input type="checkbox" data-act="sim.af"${DB.autofill?' checked':''}> 목표 주차 직전까지 비어 있는 단계를 ${esc(def.persona.name)} 예시 응답으로 채우기</label></div>
  ${(!hide.includes('D-05') && def.unlock) || (!hide.includes('D-06') && def.config.meeting && def.config.meeting.enabled) || def.simOptions ? `<div class="sec"><h4>과목 고유 동작</h4><div class="stack">
    ${!hide.includes('D-05') && def.unlock ? `<div><button class="btn" data-act="sim.unlock">D-05 잠금 해제 · ${def.unlockLabel}</button></div>`:''}
    ${!hide.includes('D-06') && def.config.meeting && def.config.meeting.enabled ? `<div><button class="btn" data-act="sim.meet">D-06 ${def.config.meeting.name} 완료 처리</button> <small>상태: ${meetingLabel(s)}</small></div>`:''}
    ${def.simOptions ? def.simOptions(s) : ''}</div></div>`:''}
  <div class="sec"><h4>과업 기록 (${def.tasks.length}개)</h4>${def.tasks.map(t=>`<div class="task"><b>${t.id}</b> <select data-act-change="task" data-task="${t.id}">${TASK_ST.map(x=>`<option${(s.tasks[t.id]||'')===x?' selected':''}>${x}</option>`).join('')}</select><p>“${esc(t.text)}”</p><p style="color:#8fa1b8">성공 기준: ${esc(t.ok)}</p></div>`).join('')}</div>`
  : `<div class="sec">체험할 수업을 먼저 고르면 시점 이동과 과업 기록이 열려요.</div>`}
  <div class="sec"><h4>D-04 수업 전환</h4><div class="row" style="gap:6px">${Object.values(C).map(c=>`<button class="btn${s&&s.courseId===c.id?' on':''}" data-act="sim.switch" data-arg="${c.id}">${c.id} ${esc(c.config.info.title)}</button>`).join('')}</div></div>
  ${s?`<div class="sec"><h4>D-07 상태 초기화</h4><button class="btn warn" data-act="sim.reset">현재 세션 비우고 1주차로</button> <button class="btn" data-act="sim.newsession">새 세션 열기</button></div>
  <div class="sec"><h4>D-08 행동 로그 내보내기</h4><label><input type="checkbox" data-act="sim.consent"${DB.consent?' checked':''}> 참가자가 로그 수집에 동의함</label><div style="margin-top:6px"><button class="btn" data-act="sim.export"${DB.consent?'':' disabled'}>JSON 내보내기 (${s.log.length}건)</button></div><p style="color:#8fa1b8;margin-top:6px">익명 세션 ID · 과목 · 주차 · 화면 · 행동 · 시각 · 분기 ID · 자동 입력 여부만 담고 자유서술과 채팅 원문은 빼요.</p></div>`:''}`;
}
function meetingLabel(s){ return ({none:'예약 전', required:'대상', booked:'예약됨', done:'완료'})[(s.d.meeting||{}).status || 'none']; }
document.getElementById('drawer').addEventListener('click', e => {
  const a = e.target.closest('[data-act]'); if(!a) return;
  const n = a.dataset.act, arg = a.dataset.arg, s = cur(), def = CC();
  if(n==='drawer.close') return toggleDrawer(false);
  if(n==='sim.af'){ DB.autofill = a.checked; save(); return; }
  if(n==='sim.consent'){ DB.consent = a.checked; save(); return renderDrawer(); }
  e.preventDefault();
  if(n==='sim.move'){ const p = def.presets.find(x=>x.key===arg); moveTo(p); }
  if(n==='sim.next'){ const p = def.presets.find(x=> x.week > s.week || (x.week===s.week && x.late && !s.flag9b)); if(p) moveTo(p); else toast('마지막 시점이에요.'); }
  if(n==='sim.unlock'){ def.unlock(s); log('sim.unlock'); save(); toast('잠금을 해제했어요.'); render(); }
  if(n==='sim.meet'){ def.meetingDone(s); log('sim.meetingDone'); save(); toast(`${def.config.meeting.name}을 완료로 처리했어요.`); render(); }
  if(n==='sim.switch'){ useCourse(arg); log('sim.switch'); go(`/c/${arg}`); }
  if(n==='sim.reset'){ confirmBox({title:'현재 세션을 초기화할까요?', body:'이 세션의 입력과 로그를 모두 지우고 1주차로 돌아갑니다. 다른 수업의 세션은 그대로예요.', ok:'초기화', cancel:'취소', onOk:()=>{ const cid = s.courseId; delete DB.sessions[s.id]; newSession(cid); go(`/c/${cid}`); render(); }}); }
  if(n==='sim.newsession'){ const cid = s.courseId; newSession(cid); toast('새 세션을 열었어요. 이전 세션은 보관됩니다.'); go(`/c/${cid}`); render(); }
  if(n==='sim.export') exportLog();
  if(def && def.simAct && def.simAct[n]){ def.simAct[n](s, arg); save(); render(); }
  renderDrawer();
});
document.getElementById('drawer').addEventListener('change', e => {
  const el = e.target; if(el.dataset.actChange==='task'){ cur().tasks[el.dataset.task] = el.value; save(); log('task.record'); }
});
function moveTo(p, opt={}){
  const s = cur(), def = CC();
  if(DB.autofill && def.autofill && !opt.noFill){
    const r = def.autofill(s, p.week, p, opt);
    if(r === 'stop') return;
  }
  s.week = p.week; s.flag9b = !!p.late;
  p.after && p.after(s);
  log('sim.move', {autofilled:DB.autofill});
  save(); render(); toast(`${p.label}로 이동했어요.`);
}
function exportLog(){
  const s = cur();
  const data = JSON.stringify({exportedAt:now(), session:{id:s.id, courseId:s.courseId, isDemo:s.isDemo}, tasks:s.tasks, events:s.log}, null, 1);
  try{ const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data],{type:'application/json'})); a.download = `learnon-log-${s.courseId}-${s.id}.json`; document.body.appendChild(a); a.click(); a.remove(); }catch(e){}
  modal(`<h3>행동 로그</h3><p class="muted">다운로드가 막힌 환경이면 아래 내용을 복사해 쓰세요.</p><textarea id="logtxt" rows="12" readonly style="font-family:monospace;font-size:11px">${esc(data)}</textarea><div class="acts3"><button class="btn" data-act="copylog">복사</button><button class="btn pri" data-act="modal.close">닫기</button></div>`);
}
ACT['copylog'] = ()=>{ const t = document.getElementById('logtxt'); try{ navigator.clipboard.writeText(t.value).then(()=>toast('복사했어요.')); }catch(e){ t.select(); } return false; };

return {C, ACT, RESP, UI, get DB(){return DB;}, load, save, esc, nl, getp, setp, blank, now, fmt, wd, AIICON, AITXT,
  cur, CC, newSession, useCourse, g, sset, isDemo, demoBadge, log, inp, ta, seg, radios, chk, btn, link, badge, note, table, lockMsg,
  stepBar, gate, modal, closeModal, confirmBox, alertBox, require, toast, chatBox, chatSend, chatMsgs, course, route, go, render, math, moveTo, meetingLabel, screens:{}};
})();
