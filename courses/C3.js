/* C3 복합형(탐구·검증) · 실험심리학 실습 — 명세 §10 (조제이) */
(function(){
'use strict';
const {ACT, UI, esc, nl, g, cur, CC, inp, ta, seg, radios, chk, btn, link, badge, note, table, lockMsg, gate, confirmBox, alertBox, require, toast, go, wd, log, demoBadge, blank, now, stepBar, modal} = LO;
const ID = 'C3';

const config = {
  id:'C3', type:'inquiry',
  info:{title:'실험심리학 실습', titleEn:'Experimental Psychology Lab', code:'PSY2303-01', credit:3, category:'전공선택', dept:'심리학과', year:2, term:'2026-2', professor:'한지윤', tas:['김유진','이도현'], schedule:'목 14:00–16:50', room:'사회과학관 302', enrolled:80, color:'#194A3B'},
  goals:{enduring:'같은 결과를 여러 원인이 설명할 수 있다.', essentialQuestion:'한 번 더 확인할 수 있다면 무엇을 비교할까?', knowledgeSkills:['경쟁 가설 설정','변수 통제','근거에 따른 판단 갱신','새 사례에 독립 적용']},
  aiScale:[
    {activity:'최초 예측과 판정 기준', level:'X', note:'개인 작성 후 팀 합의'},
    {activity:'자료 분석', level:'O', note:'차이 계산과 원자료 대조'},
    {activity:'비교안 검토', level:'△', note:'직접 후보를 고른 뒤 반례 질문만 가능'},
    {activity:'비교 확정과 최종 해석', level:'X', note:'선택과 결론은 팀이 결정'},
    {activity:'개인 적용', level:'X', note:'두 단계 모두 혼자 수행'}
  ],
  banner:'팀 검증 60점 · 개인 적용 40점',
  pledge:{enabled:false},
  gradeSplit:{partA:{label:'팀 검증', sub:'함께 어떤 근거를 선택했나', weight:60}, partB:{label:'개인 적용', sub:'새 조건에서도 혼자 판단했나', weight:40}},
  weights:[{name:'탐구 프로젝트', pct:100}],
  rubric:[
    {part:'A', item:'사전 기준', points:15, evidence:'검증표 ①', A:'가설별 예측과 보류 조건을 구별함', B:'예측은 있으나 판정 기준이 모호함', C:'결과가 달라도 같은 결론을 냄'},
    {part:'A', item:'비교 선택', points:25, evidence:'첫 자료와 검증표 ②', A:'고정·변경 요인과 예측 차이를 연결함', B:'관련 요인은 찾았으나 예측 차이가 불명확함', C:'여러 조건이 함께 바뀌어 구분 불가'},
    {part:'A', item:'결론 갱신', points:20, evidence:'후속 자료와 검증표 ③', A:'수치와 사전 기준으로 판단과 한계를 설명함', B:'관찰값은 쓰지만 지나치게 단정함', C:'새 결과를 반영하지 않음'},
    {part:'B', item:'새 조건의 비교', points:20, evidence:'개인 응답 ①', A:'혼동 요인을 통제한 비교를 구체화함', B:'비교할 조건이 일부 불분명함', C:'기존 팀 사례를 그대로 반복함'},
    {part:'B', item:'독립 해석', points:20, evidence:'개인 응답 ②', A:'수치와 결론을 연결하고 다른 설명이나 한계를 짚음', B:'수치와 결론만 연결함', C:'자료와 판단의 관계가 없음'}
  ],
  rubricScale:{A:1, B:0.6, C:0.2, none:0},
  meeting:{enabled:false},
  quiz:{tags:false, confidence:false, feedback:'receipt'},
  report:{enabled:true, metrics:['teamVsSolo','evidenceLimit','retry'], openWeek:7},
  gradeView:{sampleLabel:true, tabs:['예시 답안·평가 근거','내 제출 내용'], dynamicItems:[]},
  grading:{aiDraft:false, crossCheck:false},
  appeal:{weeks:[7], teamItemsJoint:false},
  team:{enabled:true, size:4, teamId:'T07', participantRole:'기록 담당', members:[]},
  weeks:[
    {week:1, title:'과제 안내', activities:[{type:'notice',ref:'OT'},{type:'syllabus',ref:'SY'},{type:'aiscale',ref:'AI'}]},
    {week:2, title:'두 설명과 판정 기준', activities:[{type:'teamsheet',ref:'T1'}]},
    {week:3, title:'첫 자료 분석', activities:[{type:'teamsheet',ref:'T2'}]},
    {week:4, title:'한 번의 추가 검증', activities:[{type:'verifychoice',ref:'V1'}]},
    {week:5, title:'결론 갱신', activities:[{type:'teamsheet',ref:'T3'},{type:'assign',ref:'SUB'}]},
    {week:6, title:'개인 적용', activities:[{type:'individualsheet',ref:'I1'}]},
    {week:7, title:'성적과 후속 학습', activities:[{type:'grade',ref:'G1'},{type:'report',ref:'R1'}]}
  ],
  sim:{presets:[1,2,3,4,5,6,7], hide:['D-05','D-06'], autofill:'S3'},
  personaId:'S3'
};
const DATA = {
  teamNotes:['민재 · 음악이 집중을 도왔을 수 있어.','유나 · 연습 시간이 길었을 수도 있어.','지호 · 두 조건이 함께 바뀌면 어떻게 구분하지?'],
  first:[['음악 있음',40,85],['음악 없음',20,70]],
  branches:[
    {id:'A', label:'연습 40분으로 통일하고 음악 유무 비교', n:'집단별 10명', rows:[['음악 있음',40,82],['음악 없음',40,81]], reason:'연습 시간을 고정해 음악에 따른 차이를 본다.', predict:['음악 집단이 높다','두 집단이 비슷하다'], decision:'수정', evidence:'15점 차이가 1점으로 줄어 음악만으로 설명하기 어렵다.', limit:'표본이 작아 작은 효과까지 배제할 수 없다.'},
    {id:'B', label:'음악을 끄고 연습 40분과 20분 비교', n:'집단별 10명', rows:[['음악 없음',40,81],['음악 없음',20,71]], reason:'음악 없이도 시간에 따라 차이가 생기는지 본다.', predict:['두 집단이 비슷하다','40분 집단이 높다'], decision:'수정', evidence:'음악 없이도 10점 차이가 있어 연습 시간의 영향이 가능하다.', limit:'음악 자체의 효과는 이 비교로 알 수 없다.'},
    {id:'C', label:'기존 두 조건 그대로 집단별 인원만 늘려 반복', n:'집단별 40명', rows:[['음악 있음',40,84],['음악 없음',20,70]], reason:'인원을 늘려 처음 차이가 반복되는지 본다.', predict:['음악 집단이 높다','40분 집단이 높다'], decision:'보류', evidence:'14점 차이가 반복됐다.', limit:'여전히 두 조건이 함께 바뀌어 원인을 가릴 수 없다.'}
  ],
  individual:{first:[['알림 켬',8,72],['알림 끔',2,90]], choices:['난도 높은 문항 수를 같게 하고 알림 유무 비교','두 집단 모두 알림을 끄고 난도 높은 문항 수만 변경','기존 조건으로 인원만 늘려 반복'], follow:[['알림 켬',5,80],['알림 끔',5,83]]},
  sample:{
    T1:{personal:'음악이 집중을 도울 것 같다.', h1:'음악만 영향을 준다.', h2:'연습 시간만 영향을 준다.', p1:'같은 시간에도 음악 집단이 높다.', p2:'같은 시간이면 비슷하다.', hold:'작은 차이만 보이고 변동을 모르면 보류한다.'},
    T2:{gap:15, minutes:20, initial:'음악 효과일 가능성이 있다.', unknown:'연습 시간도 달라 원인이 불명확하다.'},
    V1:'A',
    I1:{choice:'1', reason:'난도 차이를 없애고 알림 효과를 본다.', initial:'알림이 집중을 방해할 수 있다.'},
    I2:{decision:'수정', evidence:'18점 차이가 3점으로 줄어 처음 차이를 전부 알림 탓으로 보기 어렵다.', limit:'다른 요인도 있을 수 있다.'}
  },
  grade:{levels:['A','A','A','A','B'], scores:[15,25,20,20,12], partA:60, partB:32, total:92},
  comments:['두 설명의 예측과 보류 조건을 구별했다.','시간을 같게 두고 음악 유무를 비교했다.','15점 차이가 1점으로 줄어든 점과 표본의 한계를 연결했다.','문제 난도를 맞춰 알림 유무를 비교했다.','18점과 3점의 차이를 설명했다. 남은 요인을 구체적으로 지목해 보자.']
};
const Q = '음악을 들으며 연습하면 기억 점수가 높아질까?';
const C3 = () => { const s = cur(); return s.d.c3 = s.d.c3 || {T1:{}, T2:{}, V1:{}, T3:{rows:{}}, I1:{}, I2:{}, review:{}, ai:{}}; };
const dtable = (rows, cols, sel) => `<table class="dtable"><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr class="${sel&&sel.includes(i)?'sel':''}">${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const COLS = ['음악 조건','연습 시간(분)','평균 기억 점수(점)'];
const ICOLS = ['알림 상태','10문항 중 어려운 문항 수','평균 독해 점수(100점 만점)'];
const branch = id => DATA.branches.find(b=>b.id===id);
function sheetNav(cur_){ const d = C3(); const st = [['T1','검증표 ① 두 설명과 판정 기준', d.T1.locked],['T2','첫 자료 분석', d.T2.saved],['V1','검증표 ② 한 번의 추가 검증', d.V1.locked],['T3','검증표 ③ 결론 갱신', d.T3.saved],['submit','제출 (L-14)', d.submitted],['I1','개인 적용', d.I2.at]];
  return `<div class="tabs">${st.map(([k,l,ok])=>`<a class="btn sm${k===cur_?' pri':''}" style="margin-right:4px" href="#/c/C3/sheet/${k}">${ok?'✓ ':''}${l}</a>`).join('')}</div>`; }
const noAI = why => `<div class="card tight" style="background:#fbf3f2"><b>${LO.AIICON.X} 직접 판단하는 단계</b><p class="muted" style="margin:4px 0 0">${why} 보조 패널을 숨겼어요. 외부 AI 사용을 탐지하지 않으며, AI 사용 여부는 점수에 반영하지 않아요.</p></div>`;
function aiPanel(step, buttons){
  const d = C3(); const said = d.ai[step] || [];
  return `<div class="card tight" style="background:#f3faf6"><b>AI 보조</b> <small>버튼으로 부르는 고정 문구예요. 쓰지 않아도 같은 원자료와 계산식을 볼 수 있어요.</small><div class="row" style="margin-top:8px">${buttons.map(([l,k,dis])=>btn(l,'c3.ai',`${step}|${k}`,{cls:'sm', dis})).join('')}</div>${said.map(t=>`<div class="msg a" style="max-width:100%;margin-top:8px">${esc(t)}</div>`).join('')}</div>`;
}
const AIR = {calc:'85−70은 15점, 40−20은 20분입니다. 원자료에서 각 값의 단위를 확인해 보세요.', missed:'선택한 두 집단에서 함께 달라지는 조건이 몇 개인가요? 두 설명이 같은 결과를 예측할 수도 있나요?', conclude:'비교 선택과 결론은 팀이 결정합니다. 처음 적은 두 예측을 확인해 보세요.'};
ACT['c3.ai'] = arg => { const [step,k] = arg.split('|'); const d = C3(); d.ai[step] = d.ai[step] || []; d.ai[step].push(AIR[k]); log('ai.call', {intent:k}); LO.save(); };

/* ---------- M3-01 검증표 ① T1 ---------- */
function T1(s){
  const G = gate({week:2}); if(G) return {nav:'sheet', crumb:[['팀 검증표 ①']], html:G};
  const d = C3().T1, lk = !!d.locked;
  return {nav:'sheet', crumb:[['팀 검증표','/c/C3/sheet/T1'],['① 두 설명과 판정 기준']], html:`${stepBar({week:2, stage:'② 두 설명과 판정 기준 (검증표 ①)', unit:'팀 공용', ai:'X', why:'최초 예측과 판정 기준은 AI 없이 정해요. 개인 예상을 먼저 적어야 팀 메모가 열려요.'})}${sheetNav('T1')}
  <div class="card"><h2 style="margin-bottom:4px">“${Q}”</h2><p class="muted">기억 점수는 100점 만점이며 높을수록 더 많이 기억함</p></div>
  <div class="card"><div class="row between"><h3 style="margin:0">내 개인 예상 ${badge('개인 · 채점 안 함','gray')}</h3>${d.personalSaved?badge('저장됨','ok'):''}</div>${ta('c3.T1.personal',{rows:2, ro:d.personalSaved, ph:'팀 메모를 보기 전에, 내 생각을 한 문장으로'})}${d.personalSaved?'':`<div class="row" style="margin-top:8px">${btn('개인 예상 저장 → 팀 메모 열기','c3.personal','',{cls:'pri'})}</div>`}</div>
  ${d.personalSaved ? `<div class="card"><h3>7팀 메모 <small>더미 팀원의 예시 메모</small></h3><div class="grid3">${DATA.teamNotes.map(n=>`<div class="sticky">${esc(n)}</div>`).join('')}</div></div>
  <div class="card"><div class="row between"><h3 style="margin:0">검증표 ① · 팀 합의 ${demoBadge('T1')}</h3>${lk?badge('확정 · '+LO.fmt(d.at),'ok'):''}</div>
    <div class="grid2"><div><label class="f">설명 1 · 음악의 영향<span class="req">*</span><span class="hint">한 문장</span></label>${inp('c3.T1.h1',{ro:lk, ph:'예: 음악이 기억 점수를 높인다'})}<label class="f">설명 1이 맞다면 예상되는 관찰 결과<span class="req">*</span></label>${ta('c3.T1.p1',{rows:2, ro:lk})}</div>
    <div><label class="f">설명 2 · 연습 시간의 영향<span class="req">*</span><span class="hint">한 문장</span></label>${inp('c3.T1.h2',{ro:lk, ph:'예: 연습 시간이 기억 점수를 높인다'})}<label class="f">설명 2가 맞다면 예상되는 관찰 결과<span class="req">*</span></label>${ta('c3.T1.p2',{rows:2, ro:lk})}</div></div>
    <label class="f">판단을 보류할 조건<span class="req">*</span></label>${ta('c3.T1.hold',{rows:2, ro:lk, ph:'예: 차이가 작고 변동을 모르면 보류한다'})}
    ${lk ? note(`${lockMsg} 최초 예측이 잠겼어요. ${link('첫 자료 분석으로 →','/c/C3/sheet/T2','btn sm pri')}`,'gray') : `<div class="row" style="margin-top:12px">${btn('검증표 ① 확정','c3.T1','',{cls:'pri'})}<small>초안은 입력하는 대로 저장돼요.</small></div>`}</div>` : ''}
  ${noAI('최초 예측과 판정 기준은 팀이 직접 정해요.')}`};
}
ACT['c3.personal'] = () => { if(!require([['c3.T1.personal','개인 예상']])) return false; C3().T1.personalSaved = true; log('c3.personal'); LO.save(); };
ACT['c3.T1'] = () => {
  if(!require([['c3.T1.h1','설명 1'],['c3.T1.p1','설명 1 예측'],['c3.T1.h2','설명 2'],['c3.T1.p2','설명 2 예측'],['c3.T1.hold','보류 조건']])) return false;
  const d = C3().T1;
  const fin = () => confirmBox({title:'검증표 ①을 확정할까요?', body:'확정하면 최초 예측이 잠기고 첫 자료가 열려요.', summary:[['설명 1',d.h1],['예측 1',d.p1],['설명 2',d.h2],['예측 2',d.p2],['보류 조건',d.hold]], onOk:()=>{ d.locked = true; d.at = now(); delete cur().demo.T1; log('c3.T1.lock'); LO.save(); }});
  if(d.p1.trim() === d.p2.trim()){ LO.UI._c3fin = fin; modal(`<h3>두 설명이 갈리는 조건이 있나요?</h3><p>두 설명의 예상 관찰 결과가 똑같아요. 이대로라면 어떤 결과가 나와도 두 설명을 가를 수 없어요.</p><div class="acts3"><button class="btn" data-act="modal.close">재검토</button><button class="btn pri" data-act="c3.finAnyway">그대로 제출</button></div>`); return false; }
  fin(); return false;
};
ACT['c3.finAnyway'] = () => { LO.closeModal(); LO.UI._c3fin && LO.UI._c3fin(); return false; };

/* ---------- T2 첫 자료 ---------- */
function T2(s){
  const G = gate({week:3}) || (!C3().T1.locked ? gate({need:{text:'검증표 ①을 확정해야 첫 자료가 열려요.', label:'검증표 ①', href:'/c/C3/sheet/T1'}}) : ''); if(G) return {nav:'sheet', crumb:[['첫 자료 분석']], html:G};
  const d = C3().T2, t1 = C3().T1, lk = !!d.saved;
  const badGap = d.gap!=null && d.gap!=='' && Number(d.gap)!==15, badMin = d.minutes!=null && d.minutes!=='' && Number(d.minutes)!==20;
  return {nav:'sheet', crumb:[['팀 검증표','/c/C3/sheet/T1'],['첫 자료 분석']], html:`${stepBar({week:3, stage:'③ 첫 자료 분석', unit:'팀 공용', ai:'O', why:'자료 분석은 AI를 써도 돼요. 차이 계산과 원자료 대조를 도와줘요. 결론은 팀이 내려요.'})}${sheetNav('T2')}
  <div class="split"><div>
    <div class="card"><h3>첫 자료 <small>집단별 10명 · 가상 평균값</small></h3>${dtable(DATA.first, COLS, (badGap||badMin)?[0,1]:null)}${badGap||badMin?`<p style="margin-top:6px">${badge('원자료 다시 보기','warn')} 입력한 차이가 표의 값과 맞는지 다시 확인해 보세요.</p>`:''}</div>
    <div class="card"><div class="row between"><h3 style="margin:0">분석 ${demoBadge('T2')}</h3>${lk?badge('저장됨 · '+LO.fmt(d.at),'ok'):''}</div>
      <div class="grid2"><div><label class="f">두 집단의 기억 점수 차이 (절댓값, 점)<span class="req">*</span></label>${inp('c3.T2.gap',{type:'number', min:0, maxv:100, ro:lk, cls:badGap?'err':'', rr:true})}</div><div><label class="f">두 집단의 연습 시간 차이 (분)<span class="req">*</span></label>${inp('c3.T2.minutes',{type:'number', min:0, maxv:40, ro:lk, cls:badMin?'err':'', rr:true})}</div></div>
      <label class="f">잠정 설명<span class="req">*</span></label>${ta('c3.T2.initial',{rows:2, ro:lk})}
      <label class="f">아직 모르는 점<span class="req">*</span></label>${ta('c3.T2.unknown',{rows:2, ro:lk})}
      ${lk ? note(`${lockMsg} 분석을 저장했어요. 비교안이 공개됐어요. ${link('검증표 ②로 →','/c/C3/sheet/V1','btn sm pri')}`,'gray') : `<div class="row" style="margin-top:12px">${btn('분석 저장','c3.T2','',{cls:'pri'})}</div>`}</div>
  </div><div>
    ${aiPanel('T2', [['차이 계산','calc'],['대신 결론 내리기','conclude']])}
    <div class="card"><h3>검증표 ① <small>읽기 전용</small></h3><dl class="summary"><dt>설명 1</dt><dd>${esc(t1.h1)} → ${esc(t1.p1)}</dd><dt>설명 2</dt><dd>${esc(t1.h2)} → ${esc(t1.p2)}</dd><dt>보류 조건</dt><dd>${esc(t1.hold)}</dd></dl></div>
  </div></div>`};
}
ACT['c3.T2'] = () => {
  const d = C3().T2;
  if(!require([['c3.T2.gap','점수 차이'],['c3.T2.minutes','시간 차이'],['c3.T2.initial','잠정 설명'],['c3.T2.unknown','아직 모르는 점']])) return false;
  if(d.gap<0 || d.gap>100 || d.minutes<0 || d.minutes>40) return toast('숫자 범위를 확인해 주세요. 점수 0~100, 시간 0~40'), false;
  confirmBox({title:'분석을 저장할까요?', body:'저장하면 분석이 잠기고 추가 검증 비교안이 공개돼요.', summary:[['점수 차이',d.gap+'점'],['시간 차이',d.minutes+'분'],['잠정 설명',d.initial],['아직 모르는 점',d.unknown]], ok:'저장', onOk:()=>{ d.saved = true; d.at = now(); delete cur().demo.T2; log('c3.T2.save'); LO.save(); }});
  return false;
};

/* ---------- M3-02 V1 추가 검증 ---------- */
function V1(s){
  const G = gate({week:4}) || (!C3().T2.saved ? gate({need:{text:'첫 자료 분석을 저장해야 비교안이 열려요.', label:'첫 자료 분석', href:'/c/C3/sheet/T2'}}) : ''); if(G) return {nav:'sheet', crumb:[['검증표 ②']], html:G};
  const d = C3().V1, lk = !!d.locked, b = d.choice && branch(d.choice);
  return {nav:'sheet', crumb:[['팀 검증표','/c/C3/sheet/T1'],['② 한 번의 추가 검증']], html:`${stepBar({week:4, stage:'④ 한 번의 추가 검증 (검증표 ②)', unit:'팀 공용', ai:'△', why:'후보를 직접 고른 뒤에만 AI에게 반례 질문을 받을 수 있어요. 비교 확정은 팀이 해요.'})}${sheetNav('V1')}
  <div class="split"><div>
    <div class="card"><div class="row between"><h3 style="margin:0">어떤 비교를 한 번 더 해 볼까요? ${demoBadge('V1')}</h3><span class="chance">남은 기회 <i class="${lk?'used':''}"></i> ${lk?0:1}회</span></div>
      <p class="muted">추천 순위나 정답 표시는 없어요. 어느 비교를 골라도 제출할 수 있어요.</p>
      ${radios('c3.V1.choice', DATA.branches.map(x=>[x.id, esc(x.label)]), {ro:lk})}
      ${d.reviewHint && !lk ? note('후보를 바꿨어요. 예상 결과를 다시 검토해 보세요.','warn') : ''}
      <label class="f">이 비교를 고른 이유<span class="req">*</span></label>${ta('c3.V1.reason',{rows:2, ro:lk})}
      <div class="grid2"><div><label class="f">설명 1(음악)이 맞다면 예상 결과<span class="req">*</span></label>${ta('c3.V1.pr1',{rows:2, ro:lk})}</div><div><label class="f">설명 2(연습 시간)가 맞다면 예상 결과<span class="req">*</span></label>${ta('c3.V1.pr2',{rows:2, ro:lk})}</div></div>
      ${lk ? '' : `<div class="row" style="margin-top:12px">${btn('추가 검증 확정','c3.V1','',{cls:'pri'})}</div>`}
    </div>
    ${lk ? `<div class="card"><h3>추가 검증 결과 — ${esc(b.label)} <small>${b.n} · 가상 평균값</small></h3>${dtable(b.rows, COLS)}<p class="muted" style="margin-top:8px">다른 비교의 결과는 볼 수 없어요.</p><div class="row">${link('검증표 ③ 결론 갱신으로 →','/c/C3/sheet/T3','btn pri')}</div></div>` : `<div class="reveal">${lockMsg} 확정하면 고른 비교의 자료만 열려요.</div>`}
  </div><div>
    ${aiPanel('V1', [['놓친 조건 확인','missed', !d.choice],['대신 결론 내리기','conclude']])}
    ${!d.choice?'<p class="muted">‘놓친 조건 확인’은 후보를 고른 뒤에 쓸 수 있어요.</p>':''}
    <div class="card"><h3>첫 자료</h3>${dtable(DATA.first, COLS)}</div>
  </div></div>`};
}
ACT['c3.V1'] = () => {
  if(!require([['c3.V1.choice','비교 선택'],['c3.V1.reason','선택 이유'],['c3.V1.pr1','설명 1 예상'],['c3.V1.pr2','설명 2 예상']])) return false;
  const d = C3().V1;
  confirmBox({title:'추가 검증을 확정할까요?', body:'<b>추가 검증은 한 번입니다. 확정하면 다른 비교의 결과는 볼 수 없습니다.</b>', summary:[['선택',branch(d.choice).label],['이유',d.reason],['설명 1 예상',d.pr1],['설명 2 예상',d.pr2]], ok:'확정', cancel:'취소 (기회 유지)', onOk:()=>{ d.locked = true; d.at = now(); delete cur().demo.V1; log('c3.V1.lock', {branchId:d.choice}); LO.save(); }});
  return false;
};

/* ---------- M3-03 T3 결론 갱신 + L-14 제출 ---------- */
function T3(s){
  const d3 = C3();
  const G = gate({week:5}) || (!d3.V1.locked ? gate({need:{text:'추가 검증(검증표 ②)을 확정해야 결론을 갱신할 수 있어요.', label:'검증표 ②', href:'/c/C3/sheet/V1'}}) : ''); if(G) return {nav:'sheet', crumb:[['검증표 ③']], html:G};
  const d = d3.T3, b = branch(d3.V1.choice), lk = !!d3.submitted, t1 = d3.T1;
  return {nav:'sheet', crumb:[['팀 검증표','/c/C3/sheet/T1'],['③ 결론 갱신']], html:`${stepBar({week:5, stage:'⑤ 결론 갱신 (검증표 ③)', unit:'팀 공용', ai:'X', why:'최종 해석은 팀이 직접 내려요. 첫 자료, 사전 기준, 선택 이유, 후속 자료를 나란히 놓고 판단을 갱신해요.'})}${sheetNav('T3')}
  <div class="grid2">
    <div class="card"><h3>첫 자료</h3>${dtable(DATA.first, COLS)}</div>
    <div class="card"><h3>후속 자료 — ${esc(b.label)}</h3><p class="muted">근거가 된 행을 하나 이상 고르세요.</p><table class="dtable"><thead><tr><th>근거</th>${COLS.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r,i)=>`<tr class="${d.rows[i]?'sel':''}"><td>${chk(`c3.T3.rows.${i}`,'',{ro:lk})}</td>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="card"><h3>사전 기준 (검증표 ①)</h3><dl class="summary"><dt>설명 1 예측</dt><dd>${esc(t1.p1)}</dd><dt>설명 2 예측</dt><dd>${esc(t1.p2)}</dd><dt>보류 조건</dt><dd>${esc(t1.hold)}</dd></dl></div>
    <div class="card"><h3>선택 이유 (검증표 ②)</h3><dl class="summary"><dt>이유</dt><dd>${esc(d3.V1.reason)}</dd><dt>설명 1 예상</dt><dd>${esc(d3.V1.pr1)}</dd><dt>설명 2 예상</dt><dd>${esc(d3.V1.pr2)}</dd></dl></div>
  </div>
  <div class="card"><div class="row between"><h3 style="margin:0">검증표 ③ 팀 결론 ${demoBadge('T3')}</h3>${d.saved?badge('저장됨','ok'):''}</div>
    <label class="f">처음 판단을<span class="req">*</span></label>${seg('c3.T3.decision', ['유지','수정','보류'], {ro:lk})}
    <label class="f">근거가 된 수치<span class="req">*</span></label>${ta('c3.T3.evidence',{rows:2, ro:lk, ph:'예: 15점 차이가 1점으로 줄었다'})}
    <label class="f">여전히 알 수 없는 점<span class="req">*</span></label>${ta('c3.T3.limit',{rows:2, ro:lk})}
    <div class="row" style="margin-top:12px">${lk ? note(`${lockMsg} 검증표를 제출했어요. ${link('개인 적용으로 →','/c/C3/sheet/I1','btn sm pri')}`,'gray') : btn('저장하고 제출 묶음 확인 →','c3.T3','',{cls:'pri'})}</div></div>`};
}
ACT['c3.T3'] = () => {
  const d = C3().T3;
  if(!require([['c3.T3.decision','판단'],['c3.T3.evidence','근거 수치'],['c3.T3.limit','알 수 없는 점']])) return false;
  if(!Object.values(d.rows||{}).some(Boolean)) return toast('후속 표에서 근거가 된 행을 하나 이상 골라 주세요.'), false;
  d.saved = true; d.at = now(); log('c3.T3.save'); LO.save(); go('/c/C3/sheet/submit'); return false;
};
function submitScreen(s){
  const d = C3();
  const G = gate({week:5}); if(G) return {nav:'sheet', crumb:[['제출']], html:G};
  const miss = [['T1','검증표 ①', d.T1.locked],['T2','첫 자료 분석', d.T2.saved],['V1','검증표 ②', d.V1.locked],['T3','검증표 ③', d.T3.saved]];
  const b = d.V1.choice && branch(d.V1.choice);
  return {nav:'sheet', crumb:[['팀 검증표','/c/C3/sheet/T1'],['과제 제출함']], html:`${stepBar({week:5, stage:'⑤ 과제 제출함 (L-14)', unit:'팀 공용', ai:'X', why:'추가 파일 없이 검증표 ①②③을 한 장으로 묶어 제출해요. 팀 메모와 개인 예상은 채점용 출력에서 빠져요.'})}${sheetNav('submit')}
  <div class="card"><div class="row between"><h2 style="margin:0">7팀 검증표 묶음 ${demoBadge('submit')}</h2>${d.submitted?badge('제출 완료 · '+LO.fmt(d.submitted),'ok'):badge('마감 '+wd(5,3),'warn')}</div>
  ${table(['구성','내용','상태'], miss.map(([k,l,ok])=>[l, k==='T1'?esc(`${d.T1.h1||''} / ${d.T1.h2||''}`):k==='T2'?esc(`차이 ${d.T2.gap??'—'}점 · ${d.T2.minutes??'—'}분`):k==='V1'?esc(b?b.label:'—'):esc(`${d.T3.decision||'—'} · ${d.T3.evidence||''}`), ok?badge('준비됨','ok'):`${badge('누락','bad')} ${link('채우기','/c/C3/sheet/'+k)}`]))}
  <p class="muted">팀 메모와 개인 예상은 채점용 출력에서 빠져요. 파일 첨부는 없어요.</p>
  <div class="row">${d.submitted ? link('개인 적용으로 →','/c/C3/sheet/I1','btn pri') : btn('검증표 제출','c3.submit','',{cls:'pri'})}</div></div>`};
}
ACT['c3.submit'] = () => {
  const d = C3(); const m = [['T1',d.T1.locked],['T2',d.T2.saved],['V1',d.V1.locked],['T3',d.T3.saved]].find(x=>!x[1]);
  if(m){ toast('누락된 칸이 있어요.'); go('/c/C3/sheet/'+m[0]); return false; }
  confirmBox({title:'검증표 ①②③을 제출할까요?', body:'제출하면 검증표가 읽기 전용이 돼요.', summary:[['선택한 비교', branch(d.V1.choice).label], ['팀 결론', `${d.T3.decision} — ${d.T3.evidence}`]], ok:'제출', onOk:()=>{ d.submitted = now(); log('c3.submit', {branchId:d.V1.choice}); LO.save(); }});
  return false;
};

/* ---------- M3-04 개인 적용 I1 → I2 ---------- */
function I1(s){
  const d = C3();
  const G = gate({week:6}) || (!d.submitted ? gate({need:{text:'팀 검증표를 먼저 제출해야 개인 적용이 열려요.', label:'과제 제출함', href:'/c/C3/sheet/submit'}}) : ''); if(G) return {nav:'indiv', crumb:[['개인 적용']], html:G};
  const a = d.I1, b = d.I2, lk1 = !!a.locked, lk2 = !!b.at;
  return {nav:'indiv', crumb:[['개인 적용']], html:`${stepBar({week:6, stage:'⑥ 개인 적용 (응답지 I1 → I2)', unit:'개인', ai:'X', why:'두 단계 모두 혼자 해요. 팀 답안과 AI는 숨겨져 있고, 팀 검증 기회를 쓰지 않아요.'})}${sheetNav('I1')}
  <div class="card"><h2>“알림이 켜진 집단의 독해 점수가 낮았다. 무엇을 더 비교하겠는가?”</h2>${dtable(DATA.individual.first, ICOLS)}</div>
  <div class="card"><div class="row between"><h3 style="margin:0">1차 응답 ${demoBadge('I1')}</h3>${lk1?badge('확정 · '+LO.fmt(a.at),'ok'):''}</div>
    ${radios('c3.I1.choice', DATA.individual.choices.map((c,i)=>[String(i+1), `${i+1}. ${esc(c)}`]), {ro:lk1})}
    <label class="f">고른 이유<span class="req">*</span></label>${ta('c3.I1.reason',{rows:2, ro:lk1})}
    <label class="f">잠정 판단<span class="req">*</span></label>${ta('c3.I1.initial',{rows:2, ro:lk1})}
    ${lk1 ? '' : `<div class="row" style="margin-top:12px">${btn('1차 응답 확정','c3.I1','',{cls:'pri'})}</div>`}</div>
  ${lk1 ? `<div class="card"><h3>후속 자료</h3>${note('다음은 모든 학생에게 같은 자료입니다. 내가 고른 실험과 다를 수 있습니다.','info')}${dtable(DATA.individual.follow, ICOLS)}</div>
  <div class="card"><div class="row between"><h3 style="margin:0">2차 응답 ${demoBadge('I2')}</h3>${lk2?badge('채점 중 · 7주차 공개','warn'):''}</div>
    <label class="f">처음 판단을<span class="req">*</span></label>${seg('c3.I2.decision', ['유지','수정','보류'], {ro:lk2})}
    <label class="f">근거가 된 수치<span class="req">*</span></label>${ta('c3.I2.evidence',{rows:2, ro:lk2})}
    <label class="f">남은 한계<span class="req">*</span></label>${ta('c3.I2.limit',{rows:2, ro:lk2})}
    ${lk2 ? note('제출했어요. 접수 확인만 표시돼요. 결과는 7주차에 공개돼요.','ok') : `<div class="row" style="margin-top:12px">${btn('2차 응답 제출','c3.I2','',{cls:'pri'})}</div>`}</div>` : `<div class="reveal">${lockMsg} 1차 응답을 확정하면 후속 자료가 열려요.</div>`}`};
}
ACT['c3.I1'] = () => { if(!require([['c3.I1.choice','비교 선택'],['c3.I1.reason','이유'],['c3.I1.initial','잠정 판단']])) return false; const a = C3().I1;
  confirmBox({title:'1차 응답을 확정할까요?', body:'확정하면 수정할 수 없어요. 확정 뒤 후속 자료가 열려요.', summary:[['선택', DATA.individual.choices[a.choice-1]],['이유',a.reason],['잠정 판단',a.initial]], onOk:()=>{ a.locked = true; a.at = now(); delete cur().demo.I1; log('c3.I1.lock'); LO.save(); }}); return false; };
ACT['c3.I2'] = () => { if(!require([['c3.I2.decision','판단'],['c3.I2.evidence','근거 수치'],['c3.I2.limit','남은 한계']])) return false; const b = C3().I2;
  confirmBox({title:'2차 응답을 제출할까요?', summary:[['판단',b.decision],['근거',b.evidence],['남은 한계',b.limit]], ok:'제출', onOk:()=>{ b.at = now(); delete cur().demo.I2; log('c3.I2.submit'); LO.save(); alertBox('접수되었어요','<p>2차 응답이 접수되었어요. 채점 중 · <b>7주차 공개</b></p>'); }}); return false; };

/* ---------- 성적 §10-5 ---------- */
function gradeC3(s){
  const rows = config.rubric.map((r,i)=>({part:r.part, item:r.item, points:r.points, score:DATA.grade.scores[i], scoreTxt:`${DATA.grade.levels[i]} · ${DATA.grade.scores[i]}/${r.points}`, level:DATA.grade.levels[i], comment:DATA.comments[i]}));
  const base = {title:'탐구 프로젝트 — 음악과 기억', rows};
  if(s.week < 7) return Object.assign(base, {hidden:true, status:s.week===6?'채점 중':'진행 중', hiddenMsg: s.week===6 ? '6주차에는 점수를 표시하지 않아요. 채점 중 · <b>7주차 공개</b>' : '프로젝트가 끝나면 7주차에 예시 성적이 공개돼요.'});
  return Object.assign(base, {status:'공개', statusKind:'info', dynamicNote:'샘플 답안 기준이며 실제 수업에서는 교수·조교가 루브릭으로 채점해요.',
    parts:[{label:'팀 검증', sub:'함께 어떤 근거를 선택했나', score:60, max:60},{label:'개인 적용', sub:'새 조건에서도 혼자 판단했나', score:32, max:40}],
    total:{score:92, max:100, note:'수준별 배점 A 100% · B 60% · C 20% · 증거 없음 0%. 가중치를 다시 곱하지 않아요.'},
    top:note('보류도 근거가 타당하면 A가 될 수 있어요.','gray')});
}
function gradeTabsC3(s){
  const S = DATA.sample, A = branch('A'), d = C3();
  const sampleHtml = table(['평가 근거','샘플 답안 (김연세)','코멘트'], [
    ['검증표 ① 사전 기준', `설명 1: ${esc(S.T1.h1)} → ${esc(S.T1.p1)}<br>설명 2: ${esc(S.T1.h2)} → ${esc(S.T1.p2)}<br>보류: ${esc(S.T1.hold)}`, `<span class="lv lv-A">A</span> ${esc(DATA.comments[0])}`],
    ['첫 자료와 검증표 ② 비교 선택', `차이 ${S.T2.gap}점 · ${S.T2.minutes}분<br>선택: ${esc(A.label)}<br>이유: ${esc(A.reason)}`, `<span class="lv lv-A">A</span> ${esc(DATA.comments[1])}`],
    ['후속 자료와 검증표 ③ 결론 갱신', `${esc(A.decision)} — ${esc(A.evidence)}<br>한계: ${esc(A.limit)}`, `<span class="lv lv-A">A</span> ${esc(DATA.comments[2])}`],
    ['개인 응답 ① 새 조건의 비교', `${esc(DATA.individual.choices[0])}<br>이유: ${esc(S.I1.reason)}`, `<span class="lv lv-A">A</span> ${esc(DATA.comments[3])}`],
    ['개인 응답 ② 독립 해석', `${esc(S.I2.decision)} — ${esc(S.I2.evidence)}<br>한계: ${esc(S.I2.limit)}`, `<span class="lv lv-B">B</span> ${esc(DATA.comments[4])}`]
  ]);
  const b = d.V1.choice && branch(d.V1.choice);
  const mine = d.T1.locked ? table(['단계','내 제출 내용'], [
    ['검증표 ①', esc(`${d.T1.h1} → ${d.T1.p1} / ${d.T1.h2} → ${d.T1.p2} / 보류: ${d.T1.hold}`)+demoBadge('T1')],
    ['첫 자료', esc(`차이 ${d.T2.gap??'—'}점 · ${d.T2.minutes??'—'}분 · ${d.T2.initial||''}`)+demoBadge('T2')],
    ['검증표 ②', esc(b ? `${b.label} — ${d.V1.reason||''}` : '—')+demoBadge('V1')],
    ['검증표 ③', esc(`${d.T3.decision||'—'} — ${d.T3.evidence||''} / ${d.T3.limit||''}`)+demoBadge('T3')],
    ['개인 ①', esc(d.I1.choice ? `${DATA.individual.choices[d.I1.choice-1]} — ${d.I1.reason}` : '—')+demoBadge('I1')],
    ['개인 ②', esc(d.I2.decision ? `${d.I2.decision} — ${d.I2.evidence} / ${d.I2.limit}` : '—')+demoBadge('I2')]
  ]) : '<p class="muted">제출한 내용이 없어요.</p>';
  return [{name:'예시 답안·평가 근거', html:sampleHtml}, {name:'내 제출 내용', html:note('참가자 답안은 자동 채점하지 않아요. 위 점수는 샘플 답안 기준이에요.','gray')+mine}];
}

/* ---------- L-13 자기 점검 · 다시 써 보기 ---------- */
function reportC3(s){
  if(s.week < 7) return `<div class="card"><h2>${lockMsg} 자기 점검</h2><p>7주차 예시 성적과 함께 열려요.</p></div>`;
  log('view.report');
  const d = C3(), r = d.review;
  const orig = d.I2.limit ? d.I2.limit : DATA.sample.I2.limit;
  return `<div class="sample">예시 성적 · 김연세의 샘플 답안 기준</div>
  <div class="grid2">
    <div class="card"><h3>비교 조건 설정</h3>${table(['','항목','수준'], [['팀','비교 선택 — 시간을 같게 두고 음악 유무를 비교','<span class="lv lv-A">A</span>'],['개인','새 조건의 비교 — 문제 난도를 맞춰 알림 유무를 비교','<span class="lv lv-A">A</span>']])}<p class="muted" style="margin-top:6px">팀과 개인 모두 혼동 요인을 통제했어요.</p></div>
    <div class="card"><h3>증거의 한계 설명</h3>${table(['','항목','수준'], [['팀','결론 갱신 — 15점 → 1점과 표본의 한계를 연결','<span class="lv lv-A">A</span>'],['개인','독립 해석 — 18점과 3점의 차이는 설명, 남은 요인 지목은 부족','<span class="lv lv-B">B</span>']])}<p class="muted" style="margin-top:6px"><b>더 연습할 부분:</b> 혼자 해석할 때 남은 요인을 구체적으로 짚기</p></div>
  </div>
  <div class="card"><h3>다시 써 보기 ${badge('점수와 무관','gray')}</h3><p><b>“두 집단의 원래 독해 실력이 달랐다면?”</b> 이 가능성을 넣어 ‘남은 한계’를 한 문장으로 다시 써 보세요.</p>
    ${ta('c3.review.retry',{rows:2, ph:'예: 알림 끔 집단의 원래 독해 실력이 더 높았다면 3점 차이도 알림 때문이라고 보기 어렵다.'})}
    <div class="row" style="margin-top:8px">${btn('연습 저장','c3.retry','',{cls:'pri'})}</div>
    ${r.savedAt ? `<div class="grid2" style="margin-top:12px"><div class="note gray"><small>원래 답변 ${d.I2.limit?'(내 2차 응답)':'(샘플 답안)'}</small><div>${esc(orig)}</div></div><div class="note info"><small>다시 쓴 답변 · ${LO.fmt(r.savedAt)}</small><div>${esc(r.saved)}</div></div></div><p class="muted">점수는 바뀌지 않아요.</p>` : ''}
  </div>`;
}
ACT['c3.retry'] = () => { if(!require([['c3.review.retry','다시 쓴 문장']])) return false; const r = C3().review; r.saved = r.retry; r.savedAt = now(); log('c3.retry'); LO.save(); };

/* ---------- 자동 채우기 (§10-9: 초안 확인) ---------- */
function drafts(d, target){
  const any = o => Object.entries(o||{}).some(([k,v])=> !['locked','at','saved','personalSaved','rows','reviewHint'].includes(k) && !blank(v));
  const out = [];
  if(target>2 && !d.T1.locked && any(d.T1)) out.push('검증표 ①');
  if(target>3 && !d.T2.saved && any(d.T2)) out.push('첫 자료 분석');
  if(target>4 && !d.V1.locked && any(d.V1)) out.push('검증표 ②');
  if(target>5 && !d.submitted && (any(d.T3) || Object.values(d.T3.rows||{}).some(Boolean))) out.push('검증표 ③');
  if(target>6 && !d.I2.at && (any(d.I1) || any(d.I2))) out.push('개인 적용');
  return out;
}
function autofill(s, target, p, opt){
  const d = C3(), S = DATA.sample, t0 = new Date(Date.now()-3600e3).toISOString(), mark = k => s.demo[k] = true;
  const dr = drafts(d, target);
  if(dr.length && !opt.force){
    LO.UI._c3target = p.key;
    modal(`<h3>작성 중인 초안이 있어요</h3><p><b>${dr.join(', ')}</b>에 참가자가 쓰던 내용이 남아 있어요. 예시 응답으로 덮어쓰지 않아요.</p><div class="acts3"><button class="btn" data-act="modal.close">작성 계속</button><button class="btn pri" data-act="c3.demoSession">초안 보관 후 예시 세션 열기</button></div>`);
    return 'stop';
  }
  if(target>2 && !d.T1.locked){ Object.assign(d.T1, S.T1, {personalSaved:true, locked:true, at:t0}); mark('T1'); }
  if(target>3 && !d.T2.saved){ Object.assign(d.T2, S.T2, {saved:true, at:t0}); mark('T2'); }
  if(target>4 && !d.V1.locked){ const b = branch(d.V1.choice || S.V1); Object.assign(d.V1, {choice:b.id, reason:b.reason, pr1:b.predict[0], pr2:b.predict[1], locked:true, at:t0}); mark('V1'); }
  if(target>5){ const b = branch(d.V1.choice); if(!d.T3.saved){ Object.assign(d.T3, {decision:b.decision, evidence:b.evidence, limit:b.limit, rows:{0:true,1:true}, saved:true, at:t0}); mark('T3'); } if(!d.submitted){ d.submitted = t0; mark('submit'); } }
  if(target>6){ if(!d.I1.locked){ Object.assign(d.I1, S.I1, {locked:true, at:t0}); mark('I1'); } if(!d.I2.at){ Object.assign(d.I2, S.I2, {at:t0}); mark('I2'); } }
}
ACT['c3.demoSession'] = () => {
  LO.closeModal(); const key = LO.UI._c3target; const def = LO.C.C3;
  LO.newSession('C3', {isDemo:true}); LO.moveTo(def.presets.find(p=>p.key===key), {force:true});
  toast('초안은 이전 세션에 보관했어요. 예시 세션을 열었어요.'); return false;
};

/* ---------- 등록 ---------- */
LO.course({
  id:ID, account:'A3', config, typeLabel:'복합형(탐구·검증)', minutes:30, range:7,
  audience:'심리학과 2학년 · 80명 (4인 20팀)',
  overview:'두 설명을 가를 자료를 고르고, 새 증거로 판단을 갱신하고, 새 사례에 혼자 적용한다. 15주 중 1~7주 프로젝트 하나를 체험한다.',
  persona:{id:'S3', name:'김연세', age:21, dept:'심리학과', year:2, team:'7팀, 기록 담당', quote:'팀 보고서는 이해했는데, 다음에 혼자 뭘 비교할지 정하려니 막막해.'},
  otherCourses:['심리통계','인지심리학'],
  stages:['과제 공지','두 설명과 기준','첫 자료 분석','추가 검증','결론 갱신','개인 적용','성적 · 후속 학습'],
  stageOf:w=> Math.min(6, Math.max(0, w-1)),
  stageNote:'탐구 프로젝트 1개 · 1~7주',
  weekTitles:{8:'두 번째 프로젝트 (체험 범위 밖)',9:'체험 범위 밖',10:'체험 범위 밖',11:'체험 범위 밖',12:'체험 범위 밖',13:'체험 범위 밖',14:'체험 범위 밖',15:'체험 범위 밖'},
  presets:[1,2,3,4,5,6,7].map(w=>({key:String(w), label:w+'주차', week:w})),
  tasks:[
    {id:'C3-T1', text:'이 수업에서 도움을 받을 수 있는 일과 직접 해야 하는 일을 하나씩 찾아 주세요.', ok:'두 사례를 단계표 근거로 구분'},
    {id:'C3-T2', text:'처음 생각을 남기고 팀의 두 설명을 정리한 뒤 첫 자료를 살펴보세요.', ok:'T1 확정과 T2 저장'},
    {id:'C3-T3', text:'무엇을 더 알아보면 좋을지 정하고, 자료를 받은 뒤 팀의 판단을 제출해 주세요.', ok:'V1 한 번 확정, T3 제출'},
    {id:'C3-T4', text:'새 독해 사례를 혼자 진행해 주세요.', ok:'I1 확정 후 I2 제출'},
    {id:'C3-T5', text:'예시 학생이 어떤 부분을 더 연습하면 좋을지 찾고 한 문장을 고쳐 보세요.', ok:'두 점수 구분, 근거 확인, 연습 저장'}
  ],
  plan:[[1,'과제 안내','공지, 강의계획서, AI 활용 단계표','①'],[2,'두 설명과 판정 기준','<b>검증표 ①</b> (개인 예상 → 팀 메모 → 합의)','②'],[3,'첫 자료 분석','<b>첫 자료 분석</b> (AI ○ 차이 계산)','③'],[4,'한 번의 추가 검증','<b>검증표 ②</b> (기회 1회)','④'],[5,'결론 갱신','<b>검증표 ③</b> → 과제 제출함','⑤'],[6,'개인 적용','<b>응답지 I1 → I2</b> (AI ✕)','⑥'],[7,'성적과 후속 학습','<b>예시 성적, 다시 써 보기</b>, 이의신청','⑦'],['8–15','체험 범위 밖','–','–']],
  weightsDetail:[['탐구 프로젝트','100%','이 프로젝트 안에서 팀 60점과 개인 40점을 합산. 학기 전체 성적은 표시하지 않음']],
  gradeRules:['각 항목은 A 100%, B 60%, C 20%, 증거 없음 0%다.','보류도 근거가 타당하면 A가 가능하다.','AI 다짐, 구두 확인, 단계 태그·확신도는 쓰지 않는다.'],
  afterAiscale:s=> s.week===1 && s.log.some(l=>l.action==='view.syllabus') ? btn('과제 시작 →','c3.start','',{cls:'pri'}) : '',
  navModules:s=>[['sheet','팀 검증표','sheet/T1'],['indiv','개인 적용','sheet/I1']],
  activity(a, s, w){
    const d = C3(), seen = act => s.log.some(l=>l.action===act);
    switch(a.type){
      case 'notice': return {title:'과제 공지: 음악을 들으며 연습하면 기억 점수가 높아질까?', icon:'notice', href:'/c/C3/notice/OT', info:true};
      case 'syllabus': return {title:'강의계획서 · 목표 · 루브릭', icon:'syllabus', href:'/c/C3/syllabus', done:seen('view.syllabus')};
      case 'aiscale': return {title:'AI 활용 단계표', icon:'aiscale', href:'/c/C3/aiscale', done:seen('view.aiscale')};
      case 'teamsheet': { const m = {T1:['검증표 ① 두 설명과 판정 기준 확정', d.T1.locked, 2], T2:['첫 자료 분석 저장', d.T2.saved, 3], T3:['검증표 ③ 결론 갱신', d.T3.saved, 5]}[a.ref];
        return {title:m[0], done:!!m[1], due:wd(m[2],3), icon:'sheet', href:'/c/C3/sheet/'+a.ref, badge:demoBadge(a.ref)+' '+badge('팀 공용','info')}; }
      case 'verifychoice': return {title:'검증표 ② 한 번의 추가 검증', icon:'sheet', href:'/c/C3/sheet/V1', done:!!d.V1.locked, due:wd(4,3), badge:demoBadge('V1')+' '+badge('팀 공용','info')};
      case 'assign': return {title:'과제 제출함 · 검증표 ①②③ 묶음', icon:'assign', href:'/c/C3/sheet/submit', done:!!d.submitted, due:wd(5,3), badge:demoBadge('submit')};
      case 'individualsheet': return {title:'개인 적용 응답지 I1 → I2 (AI ✕)', icon:'quiz', href:'/c/C3/sheet/I1', done:!!d.I2.at, due:wd(6,3), badge:demoBadge('I2')+' '+badge('개인','gray')};
      case 'grade': return {title:'예시 성적 · 평가 근거', icon:'grade', href:'/c/C3/grade', done:seen('view.gradeDetail')};
      case 'report': return {title:'자기 점검 · 다시 써 보기', icon:'report', href:'/c/C3/report', done:!!d.review.savedAt};
    }
  },
  routes:{ sheet:(s, r)=> ({T1, T2, V1, T3, submit:submitScreen, I1, I2:I1})[r[0]||'T1']?.(s) || null, indiv:(s)=>I1(s) },
  notices:[
    {id:'OT', week:1, title:'과제 공지: 음악을 들으며 연습하면 기억 점수가 높아질까?', body:'<p>이번 프로젝트의 질문은 <b>“음악을 들으며 연습하면 기억 점수가 높아질까?”</b>입니다.</p><ul><li>팀(4인)이 두 설명과 판정 기준을 먼저 정하고, 첫 자료를 분석한 뒤, <b>단 한 번</b> 추가 검증을 골라 결론을 갱신합니다.</li><li>마지막으로 새 사례(독해와 알림)를 <b>혼자</b> 진행합니다.</li><li>평가: 팀 검증 60점 · 개인 적용 40점. AI 허용 범위는 단계표를 확인하세요.</li></ul>'},
    {id:'q1', week:4, cat:'qna', by:'익명 학생 · 답변 김유진 조교', title:'추가 검증은 정말 한 번만 할 수 있나요?', body:'<p><b>A.</b> 네. 실제 연구에서도 자원이 한정되어 있어요. 무엇을 비교할지 고르는 과정 자체가 평가 대상입니다. 어떤 비교를 골라도 제출할 수 있고, 근거가 타당하면 보류도 좋은 결론이에요.</p>'}
  ],
  notifications:[
    {id:'c3n1', week:2, text:'검증표 ①이 열렸어요 — 개인 예상부터 적어 보세요', href:'/c/C3/sheet/T1'},
    {id:'c3n2', week:3, text:'첫 자료가 공개되었어요', href:'/c/C3/sheet/T2'},
    {id:'c3n3', week:4, text:'추가 검증 기회 1회가 열렸어요', href:'/c/C3/sheet/V1'},
    {id:'c3n4', week:5, text:'검증표 ③과 과제 제출함이 열렸어요', href:'/c/C3/sheet/T3'},
    {id:'c3n5', week:6, text:'개인 적용 응답지가 열렸어요 (AI ✕)', href:'/c/C3/sheet/I1'},
    {id:'c3n6', week:7, text:'예시 성적이 공개되었어요', href:'/c/C3/grade'}
  ],
  todos(s){ const d = C3(), t = [];
    if(s.week>=2 && !d.T1.locked) t.push({text:'검증표 ① 확정 — 2주차', href:'/c/C3/sheet/T1', due:wd(2,3)});
    if(s.week>=3 && !d.T2.saved) t.push({text:'첫 자료 분석 저장 — 3주차', href:'/c/C3/sheet/T2', due:wd(3,3)});
    if(s.week>=4 && !d.V1.locked) t.push({text:'추가 검증 선택 — 4주차', href:'/c/C3/sheet/V1', due:wd(4,3)});
    if(s.week>=5 && !d.submitted) t.push({text:'검증표 묶음 제출 — 5주차', href:'/c/C3/sheet/T3', due:wd(5,3)});
    if(s.week>=6 && !d.I2.at) t.push({text:'개인 적용 I1 → I2 — 6주차', href:'/c/C3/sheet/I1', due:wd(6,3)});
    if(s.week>=7 && !d.review.savedAt) t.push({text:'예시 성적 확인 · 다시 써 보기 — 7주차', href:'/c/C3/report', due:wd(7,3)});
    return t; },
  progress(s){ const d = C3(); const a = [d.T1.locked, d.T2.saved, d.V1.locked, d.submitted, d.I2.at, d.review.savedAt]; return Math.round(a.filter(Boolean).length/a.length*100); },
  onBind(p, v, s){ if(p==='c3.V1.choice'){ const d = C3().V1; if(!blank(d.pr1) || !blank(d.pr2)) d.reviewHint = true; } },
  grade:gradeC3, gradeTabs:gradeTabsC3, report:reportC3,
  autofill
});
ACT['c3.start'] = () => { const def = LO.C.C3; LO.moveTo(def.presets[1]); go('/c/C3/sheet/T1'); return false; };
})();
