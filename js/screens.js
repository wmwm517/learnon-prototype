/* 공통 LMS 화면 L-01 ~ L-13 */
(function(){
'use strict';
const {C, ACT, esc, nl, g, sset, cur, CC, inp, ta, chk, btn, link, badge, note, table, lockMsg, gate, confirmBox, alertBox, require, toast, go, wd, AIICON, AITXT, log, demoBadge, blank} = LO;
const SC = LO.screens;
const ICON = {file:'<img src="img/pdf.png" alt="">', notice:'<img src="img/notice.png" alt="">', qna:'<img src="img/qna.png" alt="">', assign:'<img src="img/assign.png" alt="">'};
const BOX = {syllabus:['계','#5d6b7d'], aiscale:['AI','#2b8a5b'], pledge:['다','#7a5bb5'], quiz:['Q','#c1662b'], grade:['성','#37628f'], meeting:['면','#9c3d6a'], report:['R','#3f7f85'], lab:['랩','#0f2a3f'], essay:['E','#8A4B6E'], team:['팀','#B5651D'], sheet:['검','#194A3B'], card:['카','#B5651D'], map:['지','#B5651D']};
function icon(k){ if(ICON[k]) return ICON[k]; const b = BOX[k] || ['·','#888']; return `<span class="ico" style="background:${b[1]}">${b[0]}</span>`; }
SC.icon = icon;

/* L-01 체험할 수업 선택 */
SC.select = function(){
  const list = Object.values(C);
  return `<div class="util"><div class="in"><a>누리대학교 (가상)</a><a>학술정보원</a><a>포털</a></div></div>
  <section class="select-hero"><div class="in">
    <div class="logo" style="color:#fff;margin-bottom:18px"><svg width="34" height="34" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="7" fill="#fff"/><path d="M8 7v14h11" stroke="#1d3d6e" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="19.5" cy="9.5" r="3" fill="#ffcc33"/></svg>LearnOn <small style="color:#c9d6ea">누리대학교 학습 사이트</small></div>
    <h1>체험할 수업을 골라 주세요</h1>
    <p>AI 시대의 새로운 평가 제도를 적용한 가상 수업입니다. 수업을 고르면 그 수업을 듣는 학생 계정으로 들어가요. 아이디·비밀번호는 필요 없어요.</p>
  </div></section>
  <div class="pick">${list.map(def=>{
    const ci = def.config.info, p = def.persona, has = LO.DB.active[def.id] && LO.DB.sessions[LO.DB.active[def.id]];
    return `<article class="pcard"><div class="band" style="background:${ci.color}"><div class="row" style="gap:6px">${badge(def.typeLabel,'gray')} <small style="color:#fff;opacity:.85">약 ${def.minutes}분 · 과업 ${def.tasks.length}개</small></div><h2>${esc(ci.title)}</h2><small style="color:#fff;opacity:.85">${esc(def.audience)}</small></div>
    <div class="bd"><div class="persona"><img src="img/user.png" alt=""><div><b>${esc(p.name)}</b> (${p.age}) · ${esc(p.dept)} ${p.year}학년${p.team?` · ${esc(p.team)}`:''}<br><small>체험 계정 ${def.account}</small></div></div>
    <div class="quote">“${esc(p.quote)}”</div>
    <div class="row" style="margin-top:auto">${has ? `${btn('이어서 하기','pick.resume',def.id,{cls:'pri'})}${btn('처음부터','pick.new',def.id)}<small>${LO.DB.sessions[LO.DB.active[def.id]].week}주차까지 진행함</small>` : btn('이 수업 체험하기 →','pick.new',def.id,{cls:'pri'})}</div></div></article>`;
  }).join('')}</div>
  <p class="muted" style="text-align:center;padding-bottom:60px">누리대학교와 LearnOn은 사용자 평가를 위한 가상의 이름입니다. 등장인물, 수업, 점수는 모두 체험용 설정이에요.</p>`;
};
ACT['pick.new'] = cid => { LO.newSession(cid); go('/dash'); return false; };
ACT['pick.resume'] = cid => { LO.useCourse(cid); go('/dash'); return false; };

/* L-02 대시보드 */
SC.dash = function(){
  const s = cur(), def = CC(), ci = def.config.info, p = def.persona;
  const todos = def.todos(s), nts = notifRecent(3);
  const prog = def.progress(s);
  return `<div class="wrap">
  <div class="crumb"><b>대시보드</b></div>
  <div class="card welcome"><img src="img/user.png" alt="" style="width:52px;height:52px;border-radius:50%;border:1px solid var(--line)"><div><h2 style="margin:0">${esc(p.name)}님, 안녕하세요</h2><small>${esc(p.dept)} ${p.year}학년 · 2026학년도 2학기 · 현재 <b>${s.week}주차</b></small></div></div>
  <div class="split"><div>
    <h3>내 강좌</h3>
    <div class="ccards">
      <a class="ccard" href="#/c/${def.id}" style="--cc:${ci.color}"><div class="top" style="background:${ci.color}"><small style="opacity:.85">${esc(ci.code)} · ${esc(ci.category)}</small><b style="font-size:16px">${esc(ci.title)}</b></div>
      <div class="bd"><div class="row between"><span>${esc(ci.professor)} 교수</span>${badge(def.typeLabel,'cc')}</div><div class="prog"><i style="width:${prog}%"></i></div><small>진도 ${prog}%</small></div></a>
      ${(def.otherCourses||[]).map(t=>`<div class="ccard off" aria-disabled="true"><div class="top"><small>체험 범위 밖</small><b style="font-size:16px">${esc(t)}</b></div><div class="bd"><small>준비 중</small><div class="prog"><i style="width:0"></i></div></div></div>`).join('')}
    </div>
  </div>
  <div>
    <div class="card"><h3>할 일</h3>${todos.length ? `<ul class="todo">${todos.map(t=>`<li><a href="#${t.href}">${esc(t.text)}</a><small>${esc(t.due||'')}</small></li>`).join('')}</ul>` : '<p class="muted">지금 마감 전인 활동이 없어요.</p>'}</div>
    <div class="card"><h3>최근 알림</h3>${nts.length ? `<ul class="todo">${nts.map(n=>`<li><a data-act="notif" data-arg="${n.id}" href="#">${esc(n.text)}</a><small>${n.week}주차</small></li>`).join('')}</ul>` : '<p class="muted">새 알림이 없어요.</p>'}</div>
  </div></div></div>`;
};
function notifRecent(n){ const s = cur(), def = CC(); return (def.notifications||[]).filter(x=>x.week<=s.week && (!x.cond||x.cond(s))).slice(-n).reverse(); }

/* L-03 강좌 홈 */
SC.home = function(def, s){
  const conf = def.config, gs = conf.gradeSplit;
  const bannerTxt = conf.banner || `이 수업의 평가: ${gs.partA.label} ${gs.partA.weight} · ${gs.partB.label} ${gs.partB.weight}`;
  const stIdx = def.stageOf(s.week);
  const cw = conf.weeks.filter(w=>w.week===s.week);
  const curActs = cw.length ? cw[0].activities.map(a=>def.activity(a,s,cw[0].week)).filter(x=>x && !x.info) : [];
  const allDone = curActs.every(a=>a.done);
  const next = def.presets.find(x=> x.week > s.week || (x.week===s.week && x.late && !s.flag9b));
  const weeks = [];
  for(let w=1; w<=15; w++){
    const wc = conf.weeks.find(x=>x.week===w);
    const title = (wc && wc.title) || (def.weekTitles && def.weekTitles[w]) || '강의';
    if(w > def.range){ weeks.push(`<details class="week out"><summary><span class="t">${w}주차 · ${esc(title)}</span>${badge('체험 범위 밖','lock')}</summary><div class="acts"><p class="muted">사용자 평가 범위 밖이에요. 강의자료만 올라옵니다.</p></div></details>`); continue; }
    if(w > s.week){ weeks.push(`<details class="week locked"><summary><span class="t">${w}주차 · ${esc(title)}</span><small>${wd(w)} 공개 예정</small>${lockMsg}</summary><div class="acts"><p class="muted">아직 공개되지 않았어요.</p></div></details>`); continue; }
    const acts = wc ? wc.activities.map(a=>def.activity(a,s,w)).filter(Boolean) : [];
    weeks.push(`<details class="week${w===s.week?' cur':''}"${w===s.week?' open':''}><summary><span class="t">${w}주차 · ${esc(title)}</span><small>${wd(w)} ~ ${wd(w,6)}</small>${w===s.week?badge('이번 주','cc'):''}</summary><div class="acts">${acts.length? acts.map(a=>`<div class="act">${icon(a.icon)}<div class="nm">${a.href?`<a href="#${a.href}">${esc(a.title)}</a>`:`<b>${esc(a.title)}</b>`} ${a.badge||''}${a.note?`<div class="muted">${a.note}</div>`:''}</div>${a.due?`<span class="due">마감 ${esc(a.due)}</span>`:''}${a.info?'':`<span class="done-mark${a.done?' on':''}" title="${a.done?'완료':'미완료'}" aria-label="${a.done?'완료':'미완료'}">${a.done?'✓':''}</span>`}</div>`).join('') : '<p class="muted">이번 주는 강의만 있어요.</p>'}</div></details>`);
  }
  return `<div class="banner"><div><b>${esc(bannerTxt)}</b><div class="muted">${esc(conf.gradeSplit.partA.label)}: ${esc(gs.partA.sub)} · ${esc(gs.partB.label)}: ${esc(gs.partB.sub)}</div></div>${link('AI 활용 단계표 보기 →', `/c/${def.id}/aiscale`, 'btn pri')}</div>
  <div class="card tight"><div class="row between"><b>진행 단계</b><small>${esc(def.stageNote||'')}</small></div><div class="stages">${def.stages.map((t,i)=>`<div class="st${i<stIdx?' done':''}${i===stIdx?' cur':''}" data-n="${'①②③④⑤⑥⑦'[i]}">${esc(t)}</div>`).join('')}</div></div>
  ${next ? `<div class="note ${allDone?'ok':'gray'} row between"><span>${allDone ? `<b>${s.week}주차 활동을 마쳤어요.</b> 다음 시점으로 넘어가 볼까요?` : `지금은 <b>${s.week}주차</b>예요. 이번 주 활동을 마치면 다음 주차로 넘어갈 수 있어요.`}</span>${btn(`다음 주차 체험 (${next.label}) →`,'home.next',next.key,{cls:allDone?'pri':''})}</div>` : ''}
  ${weeks.join('')}`;
};
ACT['home.next'] = key => { const def = CC(); LO.moveTo(def.presets.find(p=>p.key===key)); return false; };

/* L-04 강의계획서 */
SC.syllabus = function(def, s){
  const c = def.config, i = c.info, gs = c.gradeSplit;
  log('view.syllabus');
  return {crumb:[['강의계획서']], html:`<div class="card"><h2>강의계획서</h2>
  ${table(['항목','내용'], [
    ['과목명', `${esc(i.title)} ${esc(i.titleEn)}`], ['학정번호', `${esc(i.code)} (가상)`], ['이수 구분 / 학점', `${esc(i.category)} / ${i.credit}학점`],
    ['대상', esc(def.audience)], ['담당 교수 (가상)', `${esc(i.professor)} 교수`], ['조교 (가상)', `${i.tas.length}명 (${i.tas.map(esc).join(', ')})`],
    ['수업 시간 · 장소', `${esc(i.schedule)} · ${esc(i.room)}`], ['수강 인원', `${i.enrolled}명`], ['과목 개요', esc(def.overview)]
  ])}</div>
  <div class="card"><h3>학습 목표</h3><dl class="summary" style="background:none;padding:0"><dt>영속적 이해</dt><dd>${esc(c.goals.enduring)}</dd><dt>핵심 질문</dt><dd>${esc(c.goals.essentialQuestion)}</dd>${c.goals.transfer?`<dt>전이 목표</dt><dd>${esc(c.goals.transfer)}</dd>`:''}<dt>지식·기능</dt><dd>${c.goals.knowledgeSkills.map(esc).join(' · ')}</dd></dl></div>
  <div class="card"><h3>주차 계획</h3>${table(['주차','강의 주제','사이트 활동','단계'], def.plan.map(r=>[r[0], esc(r[1]), r[2], r[3]||'']))}</div>
  <div class="card"><h3>평가 구성</h3>
    <div class="grid2" style="margin-bottom:12px"><div class="note info"><b>${esc(gs.partA.label)} ${gs.partA.weight}</b><br>${esc(gs.partA.sub)}</div><div class="note info"><b>${esc(gs.partB.label)} ${gs.partB.weight}</b><br>${esc(gs.partB.sub)}</div></div>
    ${table(['평가','비율','방식'], def.weightsDetail || c.weights.map(w=>[esc(w.name), w.pct+'%', '']))}
    ${def.gradeRules ? `<ul class="muted">${def.gradeRules.map(r=>`<li>${r}</li>`).join('')}</ul>`:''}
    <details style="margin-top:10px"><summary><b>루브릭 전체 펼쳐 보기</b></summary>${rubricTable(def)}</details>
  </div>${def.syllabusExtra ? def.syllabusExtra(s) : ''}`};
};
function rubricTable(def, scores){
  const c = def.config, gs = c.gradeSplit;
  return table(['점수 구분','항목','배점','근거 자료','우수 (A)','보통 (B)','미흡 (C)'], c.rubric.map((r,i)=>[
    `${esc(r.part==='A'?gs.partA.label:gs.partB.label)}`, `${i+1}. ${esc(r.item)}`, r.points, esc(r.evidence), esc(r.A||''), esc(r.B||''), esc(r.C||'')]));
}
SC.rubricTable = rubricTable;

/* L-05 AI 활용 단계표 */
SC.aiscale = function(def, s){
  const c = def.config;
  log('view.aiscale');
  return {crumb:[['AI 활용 단계표']], html:`<div class="card"><h2>AI 활용 단계표</h2>
  <p>활동마다 AI를 어디까지 써도 되는지 정해 두었어요. <span class="row" style="display:inline-flex;gap:12px">${AIICON.O} 허용 ${AIICON['△']} 조건부 ${AIICON.X} 금지</span></p>
  ${table(['학습 활동','AI 허용','허용 범위와 예시'], c.aiScale.map(a=>[`<b>${esc(a.activity)}</b>`, `<span class="row" style="gap:6px">${AIICON[a.level]} ${AITXT[a.level]}</span>`, esc(a.note)]))}
  ${c.aiScaleWhy ? `<details class="note gray" style="margin-top:14px" data-log="why"><summary><b>${esc(c.aiScaleWhy.title)}</b></summary><p style="margin-top:8px">${esc(c.aiScaleWhy.body)}</p></details>` : ''}
  ${def.aiscaleExtra ? def.aiscaleExtra(s) : ''}
  <p class="muted">외부 AI 사용을 탐지하지 않으며, AI를 썼는지 여부로 감점하지 않습니다.</p>
  <div class="row">${link('← 강좌 홈','/c/'+def.id,'btn')}${c.pledge && c.pledge.enabled ? link('AI 사용 다짐 작성하기 →', `/c/${def.id}/pledge`, 'btn pri') : ''}${def.afterAiscale ? def.afterAiscale(s) : ''}</div></div>`};
};
document.addEventListener('toggle', e => { if(e.target.dataset && e.target.dataset.log==='why' && e.target.open) log('open.aiScaleWhy'); }, true);

/* L-06 AI 사용 다짐 */
SC.pledge = function(def, s){
  const c = def.config; if(!c.pledge || !c.pledge.enabled) return null;
  const P = s.d.pledge = s.d.pledge || {versions:[], editing:true, draft:{}};
  const last = P.versions[P.versions.length-1];
  const editing = P.editing || !last;
  const items = c.aiScale;
  const view = v => `<dl class="summary"><dt>① AI를 쓸 곳</dt><dd>${esc([...v.use, v.useText].filter(Boolean).join(' · '))}</dd><dt>② AI를 쓰지 않을 곳</dt><dd>${esc([...v.noAI, v.noText].filter(Boolean).join(' · '))}</dd><dt>③ 스스로 지킬 규칙</dt><dd>${esc(v.rule)}</dd></dl>`;
  const form = `<h3>질문 1. 이 수업에서 AI를 <u>쓸</u> 곳은?</h3><div class="stack">${items.filter(a=>a.level!=='X').map((a,i)=>`<div>${chk(`pledge.draft.use.${items.indexOf(a)}`, `${AIICON[a.level]} ${esc(a.activity)} <small>(${esc(a.note)})</small>`, {rr:false})}</div>`).join('')}</div>
    <label class="f">직접 적기 <span class="hint">선택</span></label>${inp('pledge.draft.useText',{ph:'예: 개념 질문은 AI에게'})}
    <h3 style="margin-top:18px">질문 2. AI를 <u>쓰지 않을</u> 곳은?</h3><div class="stack">${items.map((a,i)=>`<div>${chk(`pledge.draft.no.${i}`, `${AIICON[a.level]} ${esc(a.activity)}`, {rr:false})}</div>`).join('')}</div>
    <label class="f">직접 적기 <span class="hint">선택</span></label>${inp('pledge.draft.noText',{ph:'예: 첫 풀이는 혼자'})}
    <h3 style="margin-top:18px">질문 3. 스스로 지킬 규칙 <span class="req" style="color:var(--bad)">*</span></h3>${ta('pledge.draft.rule',{ph:'예: 개념 질문은 AI, 첫 풀이는 혼자. 힌트는 한 번 시도한 뒤에만 연다.'})}
    <div class="row" style="margin-top:14px">${btn(last?'수정본 제출':'다짐 제출','pledge.submit','',{cls:'pri'})}${last?btn('취소','pledge.cancel'):''}</div>`;
  return {crumb:[['AI 사용 다짐']], html:`${s.week>=10 && last ? note('<b>리포트를 보고 다짐을 다시 정해 보세요.</b> 자기 점검 리포트에서 확인한 내용을 반영해 다짐을 수정할 수 있어요. '+link('리포트 보기',`/c/${def.id}/report`),'warn'):''}
  <div class="card"><div class="row between"><h2 style="margin:0">AI 사용 다짐 ${last?demoBadge('pledge'):''}</h2><small>마감 ${wd(c.pledge.dueWeek,6)} · 제출 후 언제든 수정 가능</small></div>
  <p class="muted">${link('AI 활용 단계표','/c/'+def.id+'/aiscale')}를 보고, 이번 학기에 내가 AI를 어떻게 쓸지 정해 보세요. 다짐은 채점하지 않아요.</p>
  ${editing ? form : `${view(last)}<div class="row">${btn('다짐 수정하기','pledge.edit','',{cls:'pri'})}${link('강좌 홈으로','/c/'+def.id,'btn')}</div>`}</div>
  ${P.versions.length ? `<div class="card"><h3>수정 이력</h3>${table(['버전','제출 시각','규칙'], P.versions.map((v,i)=>[`v${i+1}${v.demo?' '+badge('예시 응답','demo'):''}`, LO.fmt(v.at), esc(v.rule)]).reverse())}</div>`:''}`};
};
ACT['pledge.submit'] = () => {
  const s = cur(), c = CC().config, P = s.d.pledge, d = P.draft || {};
  const use = Object.entries(d.use||{}).filter(([,v])=>v).map(([i])=>c.aiScale[i].activity);
  const noAI = Object.entries(d.no||{}).filter(([,v])=>v).map(([i])=>c.aiScale[i].activity);
  if(!use.length && blank(d.useText)) return toast('질문 1: AI를 쓸 곳을 하나 이상 골라 주세요.'), false;
  if(!noAI.length && blank(d.noText)) return toast('질문 2: AI를 쓰지 않을 곳을 하나 이상 골라 주세요.'), false;
  if(!require([['pledge.draft.rule','질문 3 규칙']])) return false;
  const v = {at:LO.now(), use, useText:d.useText||'', noAI, noText:d.noText||'', rule:d.rule.trim()};
  confirmBox({title:'다짐을 제출할까요?', summary:[['① 쓸 곳',[...use,v.useText].filter(Boolean).join(' · ')],['② 쓰지 않을 곳',[...noAI,v.noText].filter(Boolean).join(' · ')],['③ 규칙',v.rule]], ok:'제출', onOk:()=>{ P.versions.push(v); P.editing=false; delete s.demo.pledge; log('pledge.submit'); LO.save(); toast('다짐을 제출했어요.'); }});
  return false;
};
ACT['pledge.edit'] = () => { const s = cur(), c = CC().config, P = s.d.pledge, l = P.versions[P.versions.length-1];
  P.draft = {use:Object.fromEntries(l.use.map(a=>[c.aiScale.findIndex(x=>x.activity===a),true])), useText:l.useText, no:Object.fromEntries(l.noAI.map(a=>[c.aiScale.findIndex(x=>x.activity===a),true])), noText:l.noText, rule:l.rule}; P.editing = true; LO.save(); };
ACT['pledge.cancel'] = () => { cur().d.pledge.editing = false; LO.save(); };

/* L-07 공지사항 · Q&A */
SC.notice = function(def, s, rest){
  const list = (def.notices||[]).filter(n=>n.week<=s.week);
  if(rest[0]){
    const n = list.find(x=>x.id===rest[0]);
    if(!n) return {crumb:[['공지사항','/c/'+def.id+'/notice'],['없음']], html: gate({week:99})};
    log('view.notice');
    return {crumb:[['공지사항','/c/'+def.id+'/notice'],[n.title]], html:`<div class="card"><div class="row">${icon(n.cat==='qna'?'qna':'notice')}<h2 style="margin:0">${esc(n.title)}</h2></div><small>${n.cat==='qna'?'Q&A':'공지'} · ${esc(n.by || def.config.info.professor+' 교수')} · ${wd(n.week, n.dow||0)}</small><hr><div>${n.body}</div><hr>${link('← 목록','/c/'+def.id+'/notice','btn')}</div>`};
  }
  const tab = LO.UI.tab.notice || 'notice';
  const shown = list.filter(n=> (n.cat||'notice')===tab).slice().reverse();
  return {crumb:[['공지사항 · Q&A']], html:`<div class="card"><h2>공지사항 · Q&A</h2><div class="tabs"><button class="${tab==='notice'?'on':''}" data-act="tab" data-arg="notice|notice">공지사항</button><button class="${tab==='qna'?'on':''}" data-act="tab" data-arg="notice|qna">Q&A</button></div>
  ${shown.length ? table(['번호','제목','작성자','게시일'], shown.map((n,i)=>[shown.length-i, `${icon(n.cat==='qna'?'qna':'notice')} ${link(esc(n.title), `/c/${def.id}/notice/${n.id}`)}`, esc(n.by||def.config.info.professor+' 교수'), wd(n.week,n.dow||0)])) : '<p class="muted">게시물이 없어요.</p>'}</div>`};
};

/* 강의자료 뷰어 (더미) */
SC.file = function(def, s, rest){
  return {crumb:[['강의자료']], html:`<div class="card"><div class="row">${icon('file')}<h2 style="margin:0">${esc(rest[1]||'강의자료')}</h2></div><p class="muted">체험용 더미 자료예요. 실제 파일은 열리지 않습니다.</p><div style="height:240px;border:1px dashed var(--line);border-radius:8px;display:grid;place-items:center;color:var(--sub)">PDF 미리보기 (더미)</div><p style="margin-top:12px">${link('← 강좌 홈','/c/'+def.id,'btn')}</p></div>`};
};

/* L-09 성적 */
SC.grade = function(def, s){
  const G = def.grade(s), c = def.config, gs = c.gradeSplit;
  log('view.grade');
  if(G.hidden) return {crumb:[['성적']], html:`<div class="card"><h2>성적</h2><div class="row"><b>${esc(G.title)}</b>${badge(G.status||'채점 중','warn')}</div><p style="margin-top:10px">${G.hiddenMsg}</p>${G.hiddenExtra||''}</div>${weightsCard(def)}`};
  const bar = (p, cls) => `<div class="bar-row"><div class="lbl"><span>${esc(p.label)} <small>${esc(p.sub||'')}</small></span><span>${p.pending?`<small>${p.pendingTxt||''}</small> `:''}${p.score} / ${p.max}</span></div><div class="bar ${cls}${p.pending?' pending':''}"><i style="width:${Math.round(p.score/p.max*100)}%"></i></div>${p.note?`<small>${p.note}</small>`:''}</div>`;
  return {crumb:[['성적']], html:`${c.gradeView && c.gradeView.sampleLabel===false ? '' : `<div class="sample">예시 성적 · ${esc(def.persona.name)} 답안 기준 <small style="font-weight:400">— 참가자가 입력한 답안을 자동 채점하지 않아요. ${G.dynamicNote||''}</small></div>`}
  <div class="card"><div class="row between"><h2 style="margin:0">${esc(G.title)}</h2><div class="row" style="gap:6px">${badge(G.status, G.statusKind||'info')}${(G.badges||[]).join('')}</div></div>
    <div class="grid2" style="margin-top:16px;align-items:center"><div class="bars">${bar(G.parts[0],'')}${bar(G.parts[1],'b')}</div>
    <div style="text-align:center"><small>총점</small><div class="big">${G.total.score}<small style="font-size:16px;color:var(--sub)"> / ${G.total.max}</small></div>${G.total.note?`<small>${G.total.note}</small>`:''}</div></div>
    ${G.top||''}
    <h3 style="margin-top:18px">항목별 점수</h3>
    ${table(['점수 구분','항목','배점','점수','수준'], G.rows.map((r,i)=>[esc(r.part==='A'?gs.partA.label:gs.partB.label), `${i+1}. ${esc(r.item)}`, r.points, r.scoreTxt ?? r.score, r.level?`<span class="lv lv-${r.level}">${r.level}</span>`:'—']))}
    <div class="row" style="margin-top:14px">${link('채점 결과 자세히 보기 →', `/c/${def.id}/grade/detail`, 'btn pri')}${appealOpen(def,s)?link('이의신청', `/c/${def.id}/appeal`,'btn'):''}${G.actions||''}</div>
  </div>${weightsCard(def)}`};
};
function weightsCard(def){ return `<div class="card"><h3>과목 성적 구성</h3>${table(['평가','비율'], def.config.weights.map(w=>[esc(w.name), w.pct+'%']))}</div>`; }
function appealOpen(def, s){ const a = def.config.appeal || {}; const weeks = a.weeks || []; const G = def.grade(s); return weeks.includes(s.week) && !G.hidden; }

/* L-10 채점 결과 열람 */
SC.gradeDetail = function(def, s){
  const G = def.grade(s), gs = def.config.gradeSplit;
  if(G.hidden) return {nav:'grade', crumb:[['성적',`/c/${def.id}/grade`],['채점 결과']], html:`<div class="card"><h2>${lockMsg} 아직 채점 결과를 볼 수 없어요</h2><p>${G.hiddenMsg}</p>${link('← 성적','/c/'+def.id+'/grade','btn')}</div>`};
  log('view.gradeDetail');
  const tabs = def.gradeTabs(s); const tk = 'gd'+def.id; const cur_ = LO.UI.tab[tk] || tabs[0].name;
  const t = tabs.find(x=>x.name===cur_) || tabs[0];
  return {nav:'grade', crumb:[['성적',`/c/${def.id}/grade`],['채점 결과 열람']], html:`${def.config.gradeView && def.config.gradeView.sampleLabel===false ? '' : `<div class="sample">예시 성적 · ${esc(def.persona.name)} 답안 기준</div>`}
  ${def.gradeExtra ? def.gradeExtra(s) : ''}
  <div class="card"><h2>${esc(G.title)} — 채점 근거</h2><div class="tabs">${tabs.map(x=>`<button class="${x.name===t.name?'on':''}" data-act="tab" data-arg="${tk}|${esc(x.name)}">${esc(x.name)}</button>`).join('')}</div>${t.html}</div>
  <div class="card"><h3>루브릭 항목별 평가</h3>${table(['항목','배점','점수','수준','코멘트'], G.rows.map((r,i)=>[`<small>${esc(r.part==='A'?gs.partA.label:gs.partB.label)}</small><br>${i+1}. ${esc(r.item)}`, r.points, r.scoreTxt ?? r.score, r.level?`<span class="lv lv-${r.level}">${r.level}</span>`:'—', (r.comment?esc(r.comment):'') + (r.link||'')]))}
  <details style="margin-top:10px"><summary>수준(A/B/C) 기준 보기</summary>${rubricTable(def)}</details>
  <div class="row" style="margin-top:12px">${link('← 성적','/c/'+def.id+'/grade','btn')}${appealOpen(def,s)?link('이의신청', `/c/${def.id}/appeal`,'btn'):''}</div></div>`};
};
const _grade = SC.grade;
SC.grade = function(def, s, rest){ return rest[0]==='detail' ? SC.gradeDetail(def, s) : _grade(def, s); };

/* L-11 확인 면담 예약 */
SC.meeting = function(def, s){
  const m = def.config.meeting; if(!m || !m.enabled) return null;
  const info = def.meetingInfo(s);
  const M = s.d.meeting = s.d.meeting || {status:'none'};
  if(!info.open) return {crumb:[[m.name+' 예약']], html:`<div class="card"><h2>${esc(m.name)} 예약</h2>${note(info.lockedMsg,'gray')}${link('← 강좌 홈','/c/'+def.id,'btn')}</div>`};
  const slots = [];
  info.days.forEach(d=>{ info.times.forEach(([h,mm])=>{ for(let t=h*60+mm; t < h*60+mm+info.span; t+=m.minutes){ const id = `${info.week}-${d}-${t}`; const closed = ((t*7 + d*13) % 5)===0; slots.push({id, d, t, closed, label:`${wd(info.week,d)} ${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`}); } }); });
  const booked = slots.find(x=>x.id===M.slot);
  return {crumb:[[m.name+' 예약']], html:`<div class="card"><div class="row between"><h2 style="margin:0">${esc(m.name)} 예약</h2>${badge(LO.meetingLabel(s), M.status==='done'?'ok':M.status==='booked'?'info':'warn')}${demoBadge('meeting')}</div>
    ${info.intro}
    ${table(['항목','내용'], [['소요 시간', `${m.minutes}분`], ['장소', esc(m.location || info.location)], ['대상', m.selection==='all' ? '수강생 전원' : '선별된 학생 (확인 필요 신호 + 무작위)']])}
  </div>
  ${M.status==='done' ? note(`<b>${esc(m.name)}를 마쳤어요.</b> ${info.doneMsg||''}`,'ok') : ''}
  ${booked && M.status!=='done' ? `<div class="card"><h3>내 예약</h3><p style="font-size:16px"><b>${booked.label}</b> · ${esc(m.location||info.location)}</p><div class="row">${btn('시간 변경','meet.change')}${btn('예약 취소','meet.cancel','',{cls:'danger'})}</div></div>` : ''}
  ${M.status!=='done' && (!booked || M.changing) ? `<div class="card"><h3>시간 선택</h3><p class="muted">${m.minutes}분 단위 · 마감된 시간은 고를 수 없어요.</p>${info.days.map(d=>`<h4 style="margin-top:12px">${wd(info.week,d)}</h4><div class="row" style="gap:6px">${slots.filter(x=>x.d===d).map(x=>`<button class="chip${x.id===M.slot?' on':''}" data-act="meet.pick" data-arg="${x.id}|${esc(x.label)}"${x.closed?' disabled style="opacity:.4;text-decoration:line-through;cursor:not-allowed"':''}>${x.label.split(' ')[1]}${x.closed?' 마감':''}</button>`).join('')}</div>`).join('')}</div>` : ''}`};
};
ACT['meet.pick'] = arg => { const [id,label] = arg.split('|'); const def = CC(), m = def.config.meeting;
  confirmBox({title:`${m.name} 예약`, summary:[['시간', label], ['장소', m.location || def.meetingInfo(cur()).location]], ok:'예약하기', cancel:'다시 고르기', onOk:()=>{ const M = cur().d.meeting; M.slot=id; M.status='booked'; M.changing=false; M.bookedAt = LO.now(); delete cur().demo.meeting; log('meeting.book'); LO.save(); toast('예약했어요. 변경·취소할 수 있어요.'); }}); return false; };
ACT['meet.change'] = () => { cur().d.meeting.changing = true; };
ACT['meet.cancel'] = () => { confirmBox({title:'예약을 취소할까요?', ok:'예약 취소', cancel:'유지', onOk:()=>{ const M = cur().d.meeting; M.slot=null; M.status = CC().meetingTarget && CC().meetingTarget(cur()) ? 'required' : 'none'; log('meeting.cancel'); LO.save(); }}); return false; };

/* L-12 이의신청 */
SC.appeal = function(def, s){
  const A = def.config.appeal || {weeks:[]};
  const list = s.d.appeals = s.d.appeals || [];
  const open = appealOpen(def, s);
  const rub = def.config.rubric;
  const form = `<div class="card"><h3>새 이의신청</h3>
    <label class="f">문항 또는 루브릭 항목<span class="req">*</span></label><select data-bind="appealDraft.item" data-rr="1"><option value="">선택하세요</option>${rub.map((r,i)=>`<option value="${i}"${String(g('appealDraft.item'))===String(i)?' selected':''}>${i+1}. ${esc(r.item)} (${r.part==='A'?esc(def.config.gradeSplit.partA.label):esc(def.config.gradeSplit.partB.label)})</option>`).join('')}${def.appealExtraItems?def.appealExtraItems.map(x=>`<option value="${esc(x)}"${g('appealDraft.item')===x?' selected':''}>${esc(x)}</option>`).join(''):''}</select>
    ${A.teamItemsJoint && rub[g('appealDraft.item')] && rub[g('appealDraft.item')].part==='A' ? note('<b>팀 항목은 팀 공동 신청이에요.</b> 팀원 3명의 동의가 함께 접수됩니다. (체험에서는 더미 팀원이 자동으로 동의해요)','warn') : ''}
    <label class="f">사유<span class="req">*</span></label>${ta('appealDraft.reason',{rows:4, ph:'어떤 부분이 왜 다르게 평가되어야 하는지 근거와 함께 적어 주세요.'})}
    <label class="f">첨부 <span class="hint">선택</span></label><input type="file" data-act-file="appeal" aria-label="첨부 파일"> <small>${esc(g('appealDraft.file')||'')}</small>
    <div class="row" style="margin-top:14px">${btn('이의신청 제출','appeal.submit','',{cls:'pri'})}</div></div>`;
  return {crumb:[['이의신청']], html:`<div class="card"><h2>이의신청</h2><p>채점 결과에 이의가 있으면 항목을 골라 신청할 수 있어요. 신청 기간: <b>${A.weeks.map(w=>w+'주차').join(', ')}</b>${A.teamItemsJoint?' · 팀 항목은 팀 공동 신청':''}</p>${open?'':note(`${lockMsg} 지금은 신청 기간이 아니에요. (현재 ${s.week}주차)`,'gray')}</div>
  ${list.length ? `<div class="card"><h3>내 신청 내역</h3>${list.map(a=>`<div class="stepbox"><div class="hd"><b>접수 번호 ${esc(a.no)}</b><small>${LO.fmt(a.at)}</small></div><div>${esc(a.itemLabel)}${a.joint?' '+badge('팀 공동 신청','info'):''}</div><div class="steps-ui" style="margin-top:8px"><span class="on">접수</span>→<span>1차 검토</span>→<span>판정</span></div></div>`).join('')}</div>`:''}
  ${open ? form : ''}`};
};
document.addEventListener('change', e => { if(e.target.dataset && e.target.dataset.actFile==='appeal'){ const f = e.target.files[0]; LO.sset('appealDraft.file', f?f.name:''); } });
ACT['appeal.submit'] = () => {
  if(!require([['appealDraft.item','항목'],['appealDraft.reason','사유']])) return false;
  const s = cur(), def = CC(), it = g('appealDraft.item'), r = def.config.rubric[it];
  const label = r ? `${Number(it)+1}. ${r.item}` : it;
  confirmBox({title:'이의신청을 제출할까요?', summary:[['항목',label],['사유',g('appealDraft.reason')],['첨부',g('appealDraft.file')||'없음']], ok:'제출', onOk:()=>{
    LO.DB.seq[def.id] = (LO.DB.seq[def.id]||0)+1;
    const no = def.id==='C3' ? 'C3-001' : `${def.id}-${String(LO.DB.seq[def.id]).padStart(3,'0')}`;
    s.d.appeals.push({no, item:it, itemLabel:label, at:LO.now(), joint: !!(def.config.appeal.teamItemsJoint && r && r.part==='A')});
    s.d.appealDraft = {}; log('appeal.submit'); LO.save(); alertBox('접수되었어요', `<p>접수 번호 <b>${no}</b></p><p class="muted">처리 상태: 접수 → 1차 검토 → 판정</p>`);
  }}); return false;
};

/* L-13 자기 점검 리포트 */
SC.report = function(def, s){
  if(!def.report) return null;
  const out = def.report(s);
  return {crumb:[['자기 점검 리포트']], html: out};
};

SC.notFound = () => `<div class="wrap"><div class="card"><h2>페이지를 찾을 수 없어요</h2>${link('대시보드로','/dash','btn')}</div></div>`;
SC.rubricTable = rubricTable;
SC.appealOpen = appealOpen;
})();
