/* C1 수렴형 · 공학수학(1) — 명세 §8 (노혜련) */
(function(){
'use strict';
const {ACT, RESP, esc, nl, g, cur, CC, inp, ta, seg, btn, link, badge, note, table, lockMsg, gate, confirmBox, alertBox, require, toast, go, wd, log, demoBadge, blank, chatBox, now} = LO;
const M = String.raw;
const ID = 'C1';

const config = {
  id:'C1', type:'convergent',
  info:{title:'공학수학(1)', titleEn:'Engineering Mathematics I', code:'ME2101-01', credit:3, category:'전공기초', dept:'기계공학부', year:2, term:'2026-2', professor:'강서진', tas:['이준호','박세아','최민규','정다인'], schedule:'월·수 13:00–14:15', room:'제1공학관 B101', enrolled:240, color:'#2F5D9E'},
  goals:{enduring:'해법은 외우는 것이 아니다. 문제의 조건이 어떤 해법을 쓸지 결정한다.', essentialQuestion:'조건이 바뀌면 내 풀이의 어느 단계가 바뀌는가?', transfer:'처음 보는 조건의 진동·회로·열전달 문제를 스스로 미분방정식으로 세우고 풀 수 있다.', knowledgeSkills:['1계 ODE','2계 상수계수 선형 ODE','감쇠 유형 판별','미정계수법','라플라스 변환','행렬·고유값']},
  aiScale:[
    {activity:'개념 질문', level:'O', note:'"특성방정식이 뭐야?", "적분인자는 왜 곱해?"'},
    {activity:'검산 · 내 풀이 확인', level:'O', note:'내가 구한 답을 주고 대입 확인을 요청'},
    {activity:'연습문제 단계 힌트', level:'△', note:'먼저 혼자 시도한 뒤, 풀이랩 힌트를 1→2→3 순서로'},
    {activity:'유사 문제 생성', level:'O', note:'조건만 바꾼 연습문제 요청'},
    {activity:'풀이 전체 대행', level:'X', note:'"이 문제 풀어줘", "답만 알려줘"'},
    {activity:'퀴즈', level:'△', note:"쓸 수는 있지만 풀이 단계마다 '내가 함 / AI 도움'을 표시한다 (감점 없음)"},
    {activity:'중간·기말고사', level:'X', note:'전자기기를 제출하고 대면으로 응시'}
  ],
  aiScaleWhy:{title:'풀이 대행은 왜 ✕인가요?', body:'이 수업의 목표는 조건에 맞게 풀이를 스스로 세우는 것입니다. 개념 질문과 단계 힌트는 마음껏 쓰되, 풀이를 세우는 일은 직접 해야 시험에서도 혼자 시작할 수 있습니다.'},
  banner:'이 수업의 평가: 정답 50 · 풀이·이해 50',
  pledge:{enabled:true, dueWeek:1},
  gradeSplit:{partA:{label:'정답 점수', sub:'무엇을 맞혔나', weight:50}, partB:{label:'풀이·이해 점수', sub:'직접 풀고 이해했나', weight:50}},
  weights:[{name:'주간 퀴즈',pct:20},{name:'중간고사',pct:35},{name:'기말고사',pct:35},{name:'자기 점검 리포트',pct:10}],
  /* A/B/C 수준 기술: FigJam 블루프린트 v3 루브릭 문구로 바꿔 넣을 자리 (현재는 임시 문구) */
  rubric:[
    {part:'A', item:'정답 정확성', points:20, evidence:'시험 답안 (자동채점)', A:'모든 문항의 최종 답이 맞음', B:'계산 실수로 일부 문항이 틀림', C:'여러 문항의 답이 틀리거나 비어 있음'},
    {part:'A', item:'개념·공식 선택', points:15, evidence:'핵심 단계 풀이란', A:'조건에 맞는 해법을 고르고 근거를 적음', B:'해법은 맞으나 선택 근거가 빠짐', C:'조건과 맞지 않는 해법을 씀'},
    {part:'A', item:'변형 문항 대응', points:15, evidence:'개인별 변형 문항 답안', A:'바뀐 조건에 맞게 풀이를 고침', B:'일부 단계만 조건 변화를 반영함', C:'원래 문항의 풀이를 그대로 씀'},
    {part:'B', item:'핵심 풀이 단계', points:25, evidence:'핵심 단계 체크리스트', A:'핵심 단계가 모두 있음', B:'1~2개 단계가 생략됨', C:'풀이 대부분이 비약됨'},
    {part:'B', item:'확신도 일치', points:10, evidence:'문항별 확신도 체크', A:'확신도와 결과가 대부분 일치', B:'과신 또는 과소 문항이 1개', C:'과신 문항이 2개 이상'},
    {part:'B', item:'구두 확인', points:15, evidence:'3분 구두 확인 기록', A:'풀이 이유와 조건 변경 질문에 모두 답함', B:'풀이 이유는 설명하나 조건 변경 답이 부족', C:'자기 풀이를 설명하지 못함'}
  ],
  rubricScale:null,
  meeting:{enabled:true, name:'구두 확인', minutes:3, selection:'signal+random', location:'제1공학관 조교실'},
  quiz:{tags:true, confidence:true, feedback:'instant'},
  report:{enabled:true, metrics:['confidenceCalibration','aiHelpToSolo','weakConcepts','hintTrend'], openWeek:10, beforeGrade:false},
  gradeView:{sampleLabel:true, tabs:['답안 스캔','핵심 단계 체크리스트'], dynamicItems:[]},
  grading:{aiDraft:false, crossCheck:false},
  appeal:{weeks:[9,10], teamItemsJoint:false},
  team:{enabled:false},
  weeks:[
    {week:1, title:'OT · 1계 ODE 기초', activities:[{type:'syllabus',ref:'SY'},{type:'aiscale',ref:'AI'},{type:'pledge',ref:'PL'},{type:'file',ref:'W1'}]},
    {week:2, title:'1계 ODE (적분인자)', activities:[{type:'file',ref:'W2'},{type:'solvelab',ref:'P1'}]},
    {week:3, title:'2계 상수계수 동차 ODE · 진동 모델', activities:[{type:'file',ref:'W3'},{type:'solvelab',ref:'P2'}]},
    {week:4, title:'감쇠 유형 판별', activities:[{type:'quiz',ref:'Q1'}]},
    {week:5, title:'비동차 ODE · 미정계수법', activities:[{type:'file',ref:'W5'}]},
    {week:6, title:'라플라스 변환 (1)', activities:[{type:'file',ref:'W6'},{type:'solvelab',ref:'P3'},{type:'quiz',ref:'Q2'}]},
    {week:7, title:'라플라스 변환 (2) · 중간 복습', activities:[{type:'notice',ref:'N-WEAK'}]},
    {week:8, title:'중간고사 (대면, AI ✕)', activities:[{type:'notice',ref:'N-EXAM'},{type:'grade',ref:'MID'}]},
    {week:9, title:'행렬 · 연립방정식', activities:[{type:'grade',ref:'MID'},{type:'meeting',ref:'ORAL'}]},
    {week:10, title:'고유값 (1)', activities:[{type:'report',ref:'R1'}]}
  ],
  sim:{presets:[1,3,4,8,9,'9b',10], hide:[], autofill:'S1'},
  personaId:'S1'
};
const FILES = {W1:'1주차 강의자료 — OT, 1계 ODE 기초', W2:'2주차 강의자료 — 적분인자', W3:'3주차 강의자료 — 2계 동차 ODE와 진동', W5:'5주차 강의자료 — 미정계수법', W6:'6주차 강의자료 — 라플라스 변환 (1)'};

/* ---------- 문제 데이터 §8-13 ---------- */
const P = {
  P1:{id:'P1', week:2, title:'1계 선형 ODE', concept:['1계 ODE','적분인자'], body:M`$y' + 2y = 4,\; y(0) = 1$ 을 푸시오.`, cond:[['방정식',M`$y' + 2y = 4$`],['초기조건',M`$y(0)=1$`]],
    steps:['적분인자 구하기','양변에 곱해 곱의 미분 꼴로','적분하기','초기조건 대입'], hintStep:[null,0,2],
    answer:M`$y = 2 - e^{-2t}$`, ok:['2-e^-2t','-e^-2t+2'],
    hints:[M`1계 선형 방정식 $y' + p(t)y = g(t)$는 적분인자를 곱하면 좌변이 곱의 미분이 됩니다.`, M`여기서 $p(t) = 2$이니 적분인자는 $e^{\int 2\,dt}$입니다.`, M`$(ye^{2t})' = 4e^{2t}$를 적분해 $y$를 구한 뒤, $y(0)=1$로 상수를 정하세요.`],
    dict:[[/적분인자|왜 곱/, M`적분인자 $\mu(t)=e^{\int p\,dt}$를 곱하면 좌변 $y'+py$가 $(\mu y)'$ 한 덩어리가 됩니다. 그래서 양변을 바로 적분할 수 있어요.`],[/초기|초기값/, '초기값 문제는 일반해의 상수를 초기조건으로 정하는 문제예요. 일반해를 먼저 구하고 t=0을 대입하세요.']]},
  P2:{id:'P2', week:3, title:'스프링-질량-댐퍼', concept:['2계 상수계수 ODE','감쇠 유형'], body:M`질량 $m=1$, 감쇠계수 $c=4$, 스프링 상수 $k=3$인 계 $y'' + 4y' + 3y = 0$, $y(0)=1,\; y'(0)=0$. 감쇠 유형을 판별하고 해를 구하시오.`,
    cond:[['질량 m','1'],['감쇠계수 c','4'],['스프링 상수 k','3'],['초기조건',M`$y(0)=1,\; y'(0)=0$`]],
    steps:['특성방정식 세우기','판별식으로 근의 유형(감쇠 유형) 판별','근의 유형에 맞는 일반해','초기조건으로 상수 구하기','검산 (초기조건 재대입)'], hintStep:[null,1,2],
    answer:M`$y = \tfrac{3}{2}e^{-t} - \tfrac{1}{2}e^{-3t}$`, ok:['3/2e^-t-1/2e^-3t','1.5e^-t-0.5e^-3t','-1/2e^-3t+3/2e^-t','-0.5e^-3t+1.5e^-t','3e^-t/2-e^-3t/2'],
    hints:[M`상수계수 2계 동차 방정식에 $y = e^{rt}$를 넣으면 $r$에 대한 2차방정식이 나옵니다. 이 방정식을 무엇이라 부르는지, 근의 종류가 왜 중요한지 떠올려 보세요.`, M`특성방정식 $r^2 + 4r + 3 = 0$의 판별식 부호가 감쇠 유형(과감쇠 / 임계감쇠 / 부족감쇠)을 정합니다. 판별식부터 계산해 보세요.`, M`서로 다른 두 실근 $r_1, r_2$ → $y = C_1e^{r_1t} + C_2e^{r_2t}$. $y(0)$, $y'(0)$ 두 조건으로 연립방정식을 세워 상수를 구하세요.`],
    dict:[[/특성방정식|특성/, M`특성방정식은 $y=e^{rt}$를 대입해 얻는 $r$의 2차방정식이에요. 이 문제에선 $r^2+4r+3=0$ 꼴이 되고, 근이 해의 모양을 정해요.`],[/판별|감쇠|유형|과감쇠|부족|임계/, M`판별식 $c^2-4mk$가 양수면 과감쇠(서로 다른 두 실근), 0이면 임계감쇠(중근), 음수면 부족감쇠(복소근)예요.`],[/초기|상수/, M`일반해에 $t=0$을 넣어 $y(0)$, 미분한 식에 넣어 $y'(0)$ 조건을 만들면 상수 두 개에 대한 연립방정식이 돼요.`],[/의미|물리|진동/, '과감쇠는 감쇠가 커서 진동 없이 천천히 평형으로 돌아가는 운동이에요. 문 닫힘 장치(도어 클로저)를 떠올려 보세요.']]},
  P2v:{id:'P2v', week:3, variantOf:'P2', title:'변형 문제 · 감쇠계수만 바뀜', concept:['감쇠 유형'], body:M`$y'' + 2y' + y = 0$, $y(0)=1,\; y'(0)=0$ 의 감쇠 유형을 판별하고 해를 구하시오.`, cond:[['감쇠계수 c','2 (원래 4)'],['스프링 상수 k','1 (원래 3)'],['초기조건',M`$y(0)=1,\; y'(0)=0$`]],
    steps:['특성방정식 · 판별','일반해','초기조건으로 상수 구하기'], answer:M`$y = (1 + t)e^{-t}$`, ok:['1+te^-t','e^-t+te^-t','te^-t+e^-t','1+t*e^-t'], hints:[], dict:[]},
  P3:{id:'P3', week:6, title:'라플라스 변환', concept:['라플라스 변환'], body:M`$y' + y = u(t)$ (단위계단), $y(0) = 0$ 을 라플라스 변환으로 푸시오.`, cond:[['방정식',M`$y'+y=u(t)$`],['초기조건',M`$y(0)=0$`]],
    steps:['양변 라플라스 변환','Y(s) 정리','부분분수','역변환'], hintStep:[null,1,2], answer:M`$y = 1 - e^{-t}$`, ok:['1-e^-t','-e^-t+1'],
    hints:[M`미분의 라플라스 변환은 $\mathcal{L}\{y'\} = sY - y(0)$이에요.`, M`$sY + Y = \tfrac{1}{s}$에서 $Y$를 정리해 보세요.`, M`$\tfrac{1}{s(s+1)} = \tfrac{1}{s} - \tfrac{1}{s+1}$로 나눈 뒤 역변환하세요.`],
    dict:[[/라플라스|변환/, '라플라스 변환은 미분방정식을 s에 대한 대수방정식으로 바꿔 줘요. 초기조건이 식 안에 바로 들어가는 게 장점이에요.']]}
};
function norm(x){
  return String(x||'').toLowerCase().replace(/−/g,'-').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g,'$1/$2').replace(/\\tfrac\{([^}]*)\}\{([^}]*)\}/g,'$1/$2').replace(/exp\(([^)]*)\)/g,'e^$1').replace(/y\(t\)\s*=|y\s*=/g,'').replace(/\\cdot|\\,|\\;|[\s{}()*·\\$]/g,'');
}
function check(pid, ans){
  const n = norm(ans);
  if(!n) return 'empty';
  if(/c_?1|c_?2/.test(n)) return 'format';
  if(!/t/.test(n) || /=/.test(n)) return 'format';
  return P[pid].ok.map(norm).includes(n) ? 'correct' : 'wrong';
}
const RES = {correct:['정답이에요!','ok'], wrong:['답이 맞지 않아요. 단계를 다시 살펴보세요.','bad'], format:['형식 오류: 상수까지 구한 y(t) 식으로 적어 주세요. 예) 2 - e^(-2t)','warn'], empty:['한 단계라도 적어 보세요.','warn'], partial:['아직 최종 답이 없어요. 시도는 기록됐어요 — 막혔다면 열린 힌트를 확인해 보세요.','info']};

function lab(pid){ const s = cur(); s.d.lab = s.d.lab || {}; return s.d.lab[pid] = s.d.lab[pid] || {steps:[], answer:'', attempts:[], hints:[null,null,null], tags:{}, started:null, solved:false}; }
function hintState(pid, i){
  const L = lab(pid), s = cur();
  if(L.hints[i]) return {open:true};
  if(s.d.labUnlock) return {can:true};
  if(i===0){ const el = L.started ? (Date.now() - new Date(L.started).getTime()) : 0; if(L.attempts.length >= 1 || el >= 180000) return {can:true}; const left = Math.max(0, 180000-el); return {can:false, why:`첫 시도를 제출하거나 풀이 시작 3분 후 열려요${L.started?` (남은 시간 ${Math.floor(left/60000)}:${String(Math.floor(left%60000/1000)).padStart(2,'0')})`:''}`, wait:left}; }
  const prev = L.hints[i-1];
  if(!prev) return {can:false, why:`힌트 ${i}을 먼저 열어야 해요`};
  if(L.attempts.length > prev.attemptsAt) return {can:true};
  return {can:false, why:'한 번 더 시도하면 열려요'};
}
function openHint(pid, i, src){
  const L = lab(pid), st = hintState(pid, i);
  if(!st.can) return toast(st.why), false;
  L.hints[i] = {at:now(), attemptsAt:L.attempts.length, week:cur().week};
  const step = P[pid].hintStep[i]; if(step!=null) L.tags[step] = 'AI';
  log('lab.hint', {intent:'hint'+(i+1)}); LO.save(); return true;
}
function labStatus(pid){
  const s = cur(), L = s.d.lab && s.d.lab[pid]; const V = s.d.lab && s.d.lab.P2v;
  if(!L || (!L.attempts.length && !L.steps.some(Boolean))) return ['안 풂','gray'];
  if(!L.solved) return ['푸는 중','warn'];
  if(pid==='P2' && V && V.solved) return ['변형 완료','ok'];
  return ['완료','ok'];
}

/* ---------- 튜터 응답 규칙 §8-12 ---------- */
RESP['tutor-'] = function(text, id){
  const pid = id.slice(6), pr = P[pid];
  const t = text.replace(/\s/g,'');
  if(/풀어줘|풀어|풀이알려|답알려|정답|전부|다해줘|답만/.test(t)){
    const i = [0,1,2].find(k => !lab(pid).hints[k]);
    const acts = []; let tail = '';
    if(i!=null){ const st = hintState(pid, i); if(st.can) acts.push({label:`힌트 ${i+1} 열기`, act:'c1.hint', arg:`${pid}|${i}`}); else tail = `\n(힌트 ${i+1}: ${st.why})`; }
    return {text:`이 수업에서는 풀이를 대신 해 드릴 수 없어요 (AI 활용 단계표: 풀이 대행 ✕). 대신 지금 열 수 있는 힌트가 있어요.${tail}`, intent:'ghost', acts, delay:[600,1200]};
  }
  if(/맞아|맞는지|맞나|검산|확인해/.test(t)){
    const m = text.match(/(y\s*=.*|[-0-9(].*e\^.*)/i);
    if(!m) return {text:"확인할 답을 함께 보내 주세요. 예: 'y = 2 - e^(-2t) 맞아?'", intent:'verify', delay:[600,1200]};
    const r = check(pid, m[1].replace(/맞아.*|맞는지.*|검산.*|확인.*/,''));
    return {text: r==='correct' ? '초기조건을 대입해 보면 맞아요. 대입 과정을 직접 써 보세요.' : 'y(0) 값을 대입해 보세요. 조건과 맞나요?', intent:'verify', delay:[600,1200]};
  }
  if(/뭐야|왜|무슨뜻|개념|공식|언제써|뭔가요|무엇/.test(t)){
    const hit = pr.dict.find(([re]) => re.test(text)) || pr.dict[0];
    return {text: hit ? hit[1] : '이 문제의 핵심 개념을 강의자료에서 먼저 찾아보세요.', intent:'concept', delay:[600,1200]};
  }
  if(/비슷한|연습문제더|유사|더풀/.test(t)){
    return {text:'조건만 바꾼 변형 문제가 있어요. 이 문제를 푼 뒤 AI 없이 풀어 보세요.', intent:'similar', acts: pid==='P2' ? [{label:'변형 문제로', act:'go', arg:'/c/C1/lab/P2/v'}] : [], delay:[600,1200]};
  }
  return {text:"개념이 궁금하면 '○○가 뭐야?'처럼, 답 확인은 '내 답 맞아?'처럼 물어보세요.", intent:'other', delay:[600,1200]};
};
const TUTOR_CHIPS = ['이 문제에 쓰는 개념이 뭐야?','내 답 맞는지 확인해 줘','그냥 풀어줘'];
ACT['c1.hint'] = arg => { const [pid,i] = arg.split('|'); openHint(pid, Number(i)); };

/* ---------- 풀이랩 화면 ---------- */
let hintTimer = null;
function labHeader(sub){ return `<div class="modhdr"><div><b>풀이랩</b> <small style="opacity:.8">공학수학(1) 학습 도구 · 학교 제공 AI 튜터</small>${sub?` · ${sub}`:''}</div><div class="row">${link('문제 목록','/c/C1/lab')}${link('내 학습 로그','/c/C1/lab/log')}${link('← LearnOn으로 돌아가기','/c/C1')}</div></div>`; }
function labList(s){
  const rows = ['P1','P2','P3'].map(pid=>{
    const pr = P[pid], L = s.d.lab && s.d.lab[pid], locked = s.week < pr.week, st = labStatus(pid), nh = L ? L.hints.filter(Boolean).length : 0;
    return `<div class="card tight"><div class="row between"><div><b>${pid} · ${esc(pr.title)}</b> ${pr.concept.map(c=>badge(esc(c),'cc')).join(' ')} ${L?demoBadge('lab.'+pid):''}<div class="muted">${pr.week}주차 문제</div></div>
      <div class="row">${locked ? `${lockMsg} <small>${pr.week}주차 공개</small>` : `${badge(st[0], st[1])}<small>힌트 ${nh}/3</small>${link(st[0]==='안 풂'?'풀기':'열기', '/c/C1/lab/'+pid, 'btn sm pri')}`}</div></div>
      ${pid==='P2' && !locked ? `<div class="muted" style="margin-top:6px">└ 변형 P2-v (AI ✕): ${s.d.lab && s.d.lab.P2v && s.d.lab.P2v.solved ? badge('혼자 해냄','ok') : (L && L.solved ? link('풀어 보기','/c/C1/lab/P2/v') : 'P2를 맞히면 열려요')}</div>`:''}</div>`;
  }).join('');
  return {full:true, html:`${labHeader()}<div class="card"><h2>문제 목록</h2><p class="muted">먼저 혼자 시도해 보세요. 힌트는 시도할수록 하나씩 열려요. 어느 힌트도 최종 답은 주지 않아요.</p></div>${rows}`};
}
function labSolve(s, pid){
  const pr = P[pid]; if(!pr || pr.variantOf) return null;
  const G = gate({week:pr.week}); if(G) return {full:true, html:labHeader()+G};
  const L = lab(pid); if(!L.started){ L.started = now(); LO.save(); log('lab.start'); }
  const hs = [0,1,2].map(i=>hintState(pid,i));
  clearTimeout(hintTimer); if(hs[0].wait) hintTimer = setTimeout(()=>{ if(location.hash.includes('/lab/'+pid)) LO.render(); }, Math.min(hs[0].wait+300, 30000));
  const last = L.attempts[L.attempts.length-1];
  return {full:true, html:`${labHeader(pid)}${s.d.lab && s.demo['lab.'+pid] ? note('이 문제는 진행자가 건너뛴 단계를 '+badge('예시 응답','demo')+'으로 채웠어요.','gray'):''}
  <div class="split"><div>
    <div class="card"><div class="row between"><h2 style="margin:0">${pid} · ${esc(pr.title)}</h2><div>${pr.concept.map(c=>badge(esc(c),'cc')).join(' ')}</div></div>
      <p class="math" style="margin-top:10px">${pr.body}</p>${table(['조건','값'], pr.cond)}</div>
    <div class="card"><div class="row between"><h3 style="margin:0">내 풀이</h3><small>시도 ${L.attempts.length}회</small></div>
      <p class="muted">단계마다 생각한 내용을 적어 보세요. ${L.solved?'':'단계 이름은 정답을 맞히면 보여요.'}</p>
      ${pr.steps.map((n,i)=>`<div class="stepbox"><div class="hd"><b>단계 ${i+1}${L.solved?` · ${esc(n)}`:''}</b>${L.tags[i]==='AI'?badge('AI 도움','warn'):badge('내가 함','gray')}</div>${inp(`lab.${pid}.steps.${i}`,{ph:'이 단계에서 한 일'})}</div>`).join('')}
      <label class="f">최종 답 <span class="hint">예) y = 2 - e^(-2t)</span></label>${inp(`lab.${pid}.answer`,{ph:'y = ...'})}
      <div class="row" style="margin-top:10px">${btn('확인하기','c1.try',pid,{cls:'pri'})}</div>
      ${last ? `<div class="result note ${RES[last.result][1]}">${RES[last.result][0]}</div>`:''}
      ${L.solved ? `<div class="note ok"><b>정답 ${pr.answer}</b><br>${pid==='P2' ? `조건만 바뀐 문제를 AI 없이 풀어 볼까요? ${link('변형 문제 풀기 →','/c/C1/lab/P2/v','btn sm pri')}` : link('문제 목록으로','/c/C1/lab')}</div>`:''}
    </div>
    <div class="card"><h3>힌트</h3><p class="muted">1 개념 → 2 첫 단계 방향 → 3 풀이 뼈대. 힌트를 열면 해당 단계에 'AI 도움'이 기록돼요.</p>
      ${pr.hints.map((h,i)=> hs[i].open ? `<div class="hint open"><b>힌트 ${i+1}</b> <small>${['개념','첫 단계 방향','풀이 뼈대'][i]}</small><div class="math">${h}</div></div>` : `<div class="hint locked"><div class="row between"><span><b>힌트 ${i+1}</b> · ${['개념','첫 단계 방향','풀이 뼈대'][i]}</span>${hs[i].can ? btn(`힌트 ${i+1} 열기`,'c1.hint',`${pid}|${i}`,{cls:'sm'}) : `<small>🔒 ${esc(hs[i].why)}</small>`}</div></div>`).join('')}
    </div>
  </div>
  <div>${chatBox('tutor-'+pid, {title:'AI 튜터', scope:'이 튜터는 개념 설명과 단계 힌트까지 도와줍니다. 풀이 대행 ✕', chips:TUTOR_CHIPS, intro:'막히는 곳을 물어보세요. 대화는 내 학습 로그에 기록돼요.'})}</div></div>`};
}
ACT['c1.try'] = pid => {
  const L = lab(pid), r = check(pid, L.answer);
  if(r==='empty' && !L.steps.some(x=>!blank(x))) { toast('한 단계라도 적어 보세요.'); return false; }
  L.attempts.push({at:now(), answer:L.answer, steps:L.steps.slice(), result: r==='empty'?'partial':r, week:cur().week});
  if(r==='correct'){ L.solved = true; L.solvedAt = now(); }
  log('lab.attempt', {intent:r}); LO.save();
};
function labVariant(s){
  const pr = P.P2v, base = lab('P2');
  if(!base.solved) return {full:true, html:labHeader('P2-v') + gate({need:{text:'원래 문제 P2를 먼저 맞혀야 변형 문제가 열려요.', label:'P2 풀기', href:'/c/C1/lab/P2'}})};
  const L = lab('P2v'); const last = L.attempts[L.attempts.length-1];
  return {full:true, html:`${labHeader('P2-v')}<div class="card"><div class="row between"><h2 style="margin:0">P2-v · ${esc(pr.title)} ${demoBadge('lab.P2v')}</h2><span class="row">${LO.AIICON.X}<b>AI 튜터 · 힌트 사용 불가</b></span></div>
    <p class="math" style="margin-top:10px">${pr.body}</p>${table(['조건','값'], pr.cond)}
    ${note('이 화면에서는 AI 튜터와 힌트를 쓸 수 없어요. 결과는 학습 로그에 <b>‘혼자 해냄’</b>으로 기록돼요.','gray')}
    ${pr.steps.map((n,i)=>`<div class="stepbox"><div class="hd"><b>단계 ${i+1}${L.solved?` · ${esc(n)}`:''}</b>${badge('내가 함','gray')}</div>${inp(`lab.P2v.steps.${i}`)}</div>`).join('')}
    <label class="f">최종 답</label>${inp('lab.P2v.answer',{ph:'y = ...'})}
    <div class="row" style="margin-top:10px">${btn('확인하기','c1.try','P2v',{cls:'pri'})}<small>시도 ${L.attempts.length}회</small></div>
    ${last ? `<div class="result note ${RES[last.result][1]}">${RES[last.result][0]}</div>`:''}
    ${L.solved ? note(`<b>혼자 해냈어요!</b> 정답 ${pr.answer} — 판별식이 0이라 중근, 임계감쇠예요. ${link('학습 로그 보기','/c/C1/lab/log')}`,'ok'):''}
  </div>`};
}
const INTENT = {ghost:'풀이 요청(거절)', verify:'검산', concept:'개념 질문', similar:'유사 문제', other:'기타'};
function labLog(s){
  const pids = ['P1','P2','P3'].filter(p=> s.week >= P[p].week);
  const ev = [];
  const blocks = pids.map(pid=>{
    const L = (s.d.lab||{})[pid]; const chats = (s.d.chats||{})['tutor-'+pid] || [];
    const intents = {}; chats.filter(m=>m.role==='u').forEach(m=>{ intents[m.intent] = (intents[m.intent]||0)+1; ev.push([m.at, pid, `튜터 질문 · ${INTENT[m.intent]||'기타'}`]); });
    if(!L) return `<div class="card tight"><b>${pid} · ${esc(P[pid].title)}</b> <small>아직 시작 안 함</small></div>`;
    L.attempts.forEach((a,i)=>ev.push([a.at, pid, `시도 ${i+1} · ${({correct:'정답',wrong:'오답',format:'형식 오류',partial:'풀이만 제출'})[a.result]||a.result}`]));
    L.hints.forEach((h,i)=> h && ev.push([h.at, pid, `힌트 ${i+1} 열람`]));
    const V = pid==='P2' ? (s.d.lab||{}).P2v : null;
    if(V) V.attempts.forEach((a,i)=>ev.push([a.at, 'P2-v', `변형 시도 ${i+1} · ${a.result==='correct'?'정답 (혼자 해냄)':'오답'}`]));
    return `<div class="card"><div class="row between"><h3 style="margin:0">${pid} · ${esc(P[pid].title)} ${demoBadge('lab.'+pid)}</h3>${badge(...labStatus(pid))}</div>
      ${table(['시도','연 힌트','튜터 질문 유형','변형 문제'], [[`${L.attempts.length}회`, `${L.hints.filter(Boolean).length}/3`, Object.entries(intents).map(([k,v])=>`${INTENT[k]||k} ${v}`).join(' · ') || '없음', pid==='P2' ? (V&&V.solved?badge('혼자 해냄','ok'):(V&&V.attempts.length?'시도 중':'—')) : '—']])}
      <h4 style="margin-top:10px">단계별 기록</h4>${table(['단계','기록'], P[pid].steps.map((n,i)=>[`${i+1}. ${esc(n)}`, L.tags[i]==='AI'?badge('AI 도움','warn'):badge('내가 함','gray')]))}</div>`;
  }).join('');
  ev.sort((a,b)=> a[0] < b[0] ? -1 : 1);
  return {full:true, html:`${labHeader('내 학습 로그')}<div class="card"><h2>내 학습 로그</h2><p class="muted">시도 횟수, 연 힌트, 튜터에게 물은 질문 유형, 단계별 '내가 함 / AI 도움'을 모아 보여 줘요. 대화 원문은 남기지 않아요.</p></div>${blocks}
  <div class="card"><h3>타임라인</h3>${ev.length ? table(['시각','문제','기록'], ev.map(e=>[LO.fmt(e[0]), e[1], e[2]])) : '<p class="muted">기록이 없어요.</p>'}</div>`};
}

/* ---------- 퀴즈 §8-14 ---------- */
const QUIZ = {Q1:{title:'퀴즈 1 · 감쇠 유형 판별', week:4, items:[
  {q:M`$y' - 3y = 0,\; y(0) = 2$ 를 푸시오.`, a:M`$y = 2e^{3t}$`, steps:['변수분리','일반해','초기조건'], chk:n=> n==='2e^3t', concept:'1계 ODE'},
  {q:M`$y'' + 5y' + 6y = 0$ 의 일반해를 구하시오.`, a:M`$y = C_1e^{-2t} + C_2e^{-3t}$`, steps:['특성방정식','판별','일반해'], chk:n=> /e\^-2t/.test(n) && /e\^-3t/.test(n) && n.includes('+'), concept:'감쇠 유형 판별'},
  {q:M`$y'' + 4y = 0,\; y(0)=0,\; y'(0)=2$ 를 푸시오.`, a:M`$y = \sin 2t$`, steps:['특성방정식','판별 (허근)','일반해','초기조건'], chk:n=> n==='sin2t' || n==='1sin2t', concept:'감쇠 유형 판별'}
]}};
const CONF = [['H','상'],['M','중'],['L','하']];
function quiz(s){ s.d.quiz = s.d.quiz || {}; return s.d.quiz.Q1 = s.d.quiz.Q1 || {items:QUIZ.Q1.items.map(it=>({steps:it.steps.map(()=>({text:'',tag:''})), answer:'', conf:''}))}; }
function quizScreen(s, rest){
  const id = rest[0];
  if(id==='Q2') return {nav:'quiz', crumb:[['퀴즈 2']], html:`<div class="card"><h2>퀴즈 2 · 라플라스 변환</h2>${note('이 퀴즈는 사용자 평가 범위 밖이에요. 체험에서는 퀴즈 1만 풀어요.','gray')}${link('← 강좌 홈','/c/C1','btn')}</div>`};
  if(id!=='Q1') return {nav:'quiz', crumb:[['퀴즈']], html:`<div class="card"><h2>퀴즈</h2>${table(['퀴즈','주차','상태'], [[link('퀴즈 1 · 감쇠 유형 판별','/c/C1/quiz/Q1'), '4주차', s.week<4?lockMsg:(quiz(s).submitted?badge('제출함','ok'):badge('미제출','warn'))],['퀴즈 2 · 라플라스 변환','6주차','사용자 평가 범위 밖']])}</div>`};
  const G = gate({week:4}); if(G) return {nav:'quiz', crumb:[['퀴즈 1']], html:G};
  const Q = quiz(s);
  if(Q.submitted) return quizResult(s, Q);
  return {nav:'quiz', crumb:[['퀴즈 1']], html:`<div class="card"><div class="row between"><h2 style="margin:0">${QUIZ.Q1.title}</h2><small>마감 ${wd(4,6)} 23:59</small></div>
    ${note(`<b>AI 활용: ${LO.AIICON['△']} 조건부.</b> 써도 되지만 풀이 단계마다 <b>내가 함 / AI 도움</b>을 표시해 주세요. <b>표시는 감점과 관계없습니다.</b> 점수는 정답 기준이고, 단계 표시와 확신도는 내 공부를 진단하는 데만 써요.`,'info')}</div>
    ${QUIZ.Q1.items.map((it,qi)=>`<div class="card" id="q${qi}"><h3>문항 ${qi+1}</h3><p class="math">${it.q}</p>
      ${it.steps.map((n,si)=>`<div class="stepbox"><div class="hd"><b>단계 ${si+1}</b>${seg(`quiz.Q1.items.${qi}.steps.${si}.tag`, [['self','내가 함'],['ai','AI 도움']], {rr:false})}</div>${inp(`quiz.Q1.items.${qi}.steps.${si}.text`,{ph:'이 단계에서 한 일 (선택)'})}</div>`).join('')}
      <div class="grid2"><div><label class="f">답<span class="req">*</span></label>${inp(`quiz.Q1.items.${qi}.answer`,{ph:'y = ...'})}</div><div><label class="f">확신도<span class="req">*</span></label>${seg(`quiz.Q1.items.${qi}.conf`, CONF, {rr:false})}</div></div></div>`).join('')}
    <div class="card row between"><span class="muted">제출하면 바로 결과와 피드백을 볼 수 있어요. 제출 후에는 수정할 수 없어요.</span>${btn('퀴즈 제출','c1.quizSubmit','',{cls:'pri'})}</div>`};
}
ACT['c1.quizSubmit'] = () => {
  const Q = quiz(cur()); const req = [];
  QUIZ.Q1.items.forEach((it,qi)=>{ it.steps.forEach((n,si)=>req.push([`quiz.Q1.items.${qi}.steps.${si}.tag`, `문항${qi+1} 단계${si+1} 표시`])); req.push([`quiz.Q1.items.${qi}.answer`, `문항${qi+1} 답`], [`quiz.Q1.items.${qi}.conf`, `문항${qi+1} 확신도`]); });
  if(!require(req)) return false;
  confirmBox({title:'퀴즈 1을 제출할까요?', summary: Q.items.map((x,i)=>[`문항 ${i+1}`, `답: ${x.answer} · 확신도 ${({H:'상',M:'중',L:'하'})[x.conf]} · AI 도움 ${x.steps.filter(z=>z.tag==='ai').length}단계`]), ok:'제출', onOk:()=>{
    Q.items.forEach((x,i)=> x.correct = QUIZ.Q1.items[i].chk(norm(x.answer)));
    Q.submitted = true; Q.at = now(); delete cur().demo.quiz; log('quiz.submit'); LO.save(); go('/c/C1/quiz/Q1/result');
  }}); return false;
};
function matrix(rows){ // rows: [{conf, correct}]
  const cnt = (c,ok) => rows.filter(r=>r.conf===c && r.correct===ok).length;
  return `<table class="matrix"><thead><tr><th></th><th>확신 상</th><th>확신 중</th><th>확신 하</th></tr></thead><tbody>
    <tr><th>정답</th><td>${cnt('H',true)}</td><td>${cnt('M',true)}</td><td>${cnt('L',true)}</td></tr>
    <tr><th>오답</th><td class="${cnt('H',false)?'hl':''}">${cnt('H',false)}${cnt('H',false)?' · 과신':''}</td><td>${cnt('M',false)}</td><td>${cnt('L',false)}</td></tr></tbody></table>`;
}
function quizResult(s, Q){
  const its = QUIZ.Q1.items; const score = Q.items.filter(x=>x.correct).length;
  const over = Q.items.filter(x=>x.conf==='H' && !x.correct).length;
  const aiSteps = []; Q.items.forEach((x,qi)=>x.steps.forEach((st,si)=>{ if(st.tag==='ai') aiSteps.push(`문항 ${qi+1} · ${its[qi].steps[si]}`); }));
  return {nav:'quiz', crumb:[['퀴즈 1','/c/C1/quiz/Q1'],['결과']], html:`<div class="card"><div class="row between"><h2 style="margin:0">퀴즈 1 결과 ${demoBadge('quiz')}</h2><small>제출 ${LO.fmt(Q.at)}</small></div>
    <div class="row" style="margin:10px 0"><span class="big">${score}<small style="font-size:16px;color:var(--sub)"> / ${its.length}</small></span><span class="muted">정답 기준 점수예요. 단계 표시와 확신도는 감점과 관계없어요.</span></div>
    ${over ? note(`<b>확신도 '상'인데 틀린 문항 ${over}개</b> — 안다고 생각했지만 아직 확실하지 않은 부분이에요.`,'warn') : note('확신도와 결과가 잘 맞았어요.','ok')}
    ${table(['문항','내 답','정답','결과','확신도','AI 도움 단계'], Q.items.map((x,i)=>[i+1, esc(x.answer), its[i].a, x.correct?badge('정답','ok'):badge('오답','bad'), ({H:'상',M:'중',L:'하'})[x.conf] + (x.conf==='H'&&!x.correct?' '+badge('과신','bad'):''), x.steps.map((st,si)=>st.tag==='ai'?its[i].steps[si]:null).filter(Boolean).join(', ')||'—']))}
  </div>
  <div class="grid2"><div class="card"><h3>확신도 × 결과</h3>${matrix(Q.items)}<p class="muted" style="margin-top:8px">확신 상 + 오답 = 과신</p></div>
  <div class="card"><h3>'AI 도움'을 표시한 단계</h3>${aiSteps.length ? `<ul>${aiSteps.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p>${link('이 단계를 풀이랩에서 혼자 다시 풀어 보기 →','/c/C1/lab/P2','btn sm pri')}</p>` : '<p class="muted">없어요. 모든 단계를 직접 했어요.</p>'}</div></div>`};
}

/* ---------- 중간고사 §8-15 ---------- */
const EXAM = [
  {cond:M`$y' + 3y = 6,\; y(0)=0$`, ans:M`$y = 2 - 2e^{-3t}$`, mine:M`$y = 2 - 2e^{-3t}$`, ok:true, conf:'H', steps:[['적분인자',1],['곱의 미분',1],['적분',1],['초기조건',1]], scan:['μ = e^{3t}','(y e^{3t})\' = 6e^{3t}','y e^{3t} = 2e^{3t} + C','y(0)=0 → C = -2,  y = 2 - 2e^{-3t}'], memo:'–'},
  {cond:M`$y'' + 6y' + 8y = 0,\; y(0)=1,\; y'(0)=0$`, ans:M`$y = 2e^{-2t} - e^{-4t}$`, mine:M`$y = 2e^{-2t} - 2e^{-4t}$`, ok:false, conf:'H', steps:[['특성방정식',1],['판별',1],['일반해',1],['초기조건',1],['검산',0]], scan:['r² + 6r + 8 = 0','D = 36 - 32 = 4 > 0 → r = -2, -4 (과감쇠)','y = C₁e^{-2t} + C₂e^{-4t}','C₁ + C₂ = 1, -2C₁ - 4C₂ = 0 → C₁=2, C₂=-2','y = 2e^{-2t} - 2e^{-4t}'], gap:'검산 없음 · 상수 계산 실수', memo:'확신도 상'},
  {cond:M`$y'' + 2y' + 5y = 0,\; y(0)=1,\; y'(0)=0$`, ans:M`$y = e^{-t}(\cos 2t + \tfrac{1}{2}\sin 2t)$`, mine:M`$y = e^{-t}(\cos 2t + \tfrac{1}{2}\sin 2t)$`, ok:true, conf:'M', steps:[['특성방정식',1],['판별',0],['일반해',1],['초기조건',1],['검산',1]], scan:['r² + 2r + 5 = 0','y = e^{-t}(C₁cos2t + C₂sin2t)','C₁ = 1, -C₁ + 2C₂ = 0 → C₂ = 1/2','y = e^{-t}(cos2t + ½sin2t)'], gap:'판별 단계 없음 → 일반해로 바로 비약', memo:'확인 필요 신호'}
];
function midGrade(s){
  const done = (s.d.meeting||{}).status==='done';
  const G = {title:'중간고사', rows:[
    {part:'A', item:'정답 정확성', points:20, score:16, level:'B', comment:'2번 계산 실수'},
    {part:'A', item:'개념·공식 선택', points:15, score:12, level:'B', comment:'3번 판별 근거 미기재'},
    {part:'A', item:'변형 문항 대응', points:15, score:12, level:'B', comment:'바뀐 조건을 대부분 반영함'},
    {part:'B', item:'핵심 풀이 단계', points:25, score:17, level:'B', comment:'2번 검산 · 3번 판별 누락'},
    {part:'B', item:'확신도 일치', points:10, score:6, level:'B', comment:'2번 과신 (확신도 상, 오답)'},
    {part:'B', item:'구두 확인', points:15, score: done?12:'대기', scoreTxt: done?12:badge('대기','warn'), level: done?'B':'', comment: done ? '판별 이유는 설명했으나 조건 변경 질문("c가 커지면?") 답이 부족' : '구두 확인 후 반영돼요'}
  ]};
  if(s.week < 8) return Object.assign(G, {hidden:true, status:'시험 전', hiddenMsg:'중간고사는 8주차에 대면으로 치러요. (AI ✕, 전자기기 제출)'});
  if(s.week === 8) return Object.assign(G, {hidden:true, status:'채점 중', hiddenMsg:'채점 중 · <b>9주차 공개 예정</b>이에요. 교수·조교가 루브릭과 핵심 단계 체크리스트로 채점하고 있어요.'});
  G.parts = [{label:'정답 점수', sub:'무엇을 맞혔나', score:40, max:50}, done ? {label:'풀이·이해 점수', sub:'직접 풀고 이해했나', score:35, max:50} : {label:'풀이·이해 점수', sub:'직접 풀고 이해했나', score:23, max:35, pending:true, pendingTxt:'구두 확인 대기 ·', note:'구두 확인(15점)을 마치면 50점 만점으로 확정돼요.'}];
  G.total = done ? {score:75, max:100} : {score:63, max:85, note:'구두 확인 후 확정'};
  G.status = done ? '확정' : '구두 확인 대기'; G.statusKind = done ? 'ok' : 'warn';
  G.badges = [badge('공개','info')];
  return G;
}
function gradeTabs(s){
  return [
    {name:'답안 스캔', html: EXAM.map((e,i)=>`<h4>${i+1}번 · <span class="math">${e.cond}</span></h4><div class="scan">${e.scan.map(x=>esc(x)).join('<br>')}${e.gap?`<br><span class="gap">채점 메모: ${esc(e.gap)}</span>`:''}<span class="mark">${e.ok?'○':'✕'}</span></div><p class="muted" style="margin:6px 0 16px">정답 ${e.ans} · 확신도 ${({H:'상',M:'중',L:'하'})[e.conf]}</p>`).join('') + '<p class="muted">답안 스캔은 체험용 더미 이미지예요.</p>'},
    {name:'핵심 단계 체크리스트', html: EXAM.map((e,i)=>`<h4>${i+1}번 ${e.memo==='확인 필요 신호'?badge('확인 필요','warn'):''}</h4>${table(['단계','있음/없음'], e.steps.map(([n,v])=>[esc(n), v?'<b style="color:var(--ok)">✓ 있음</b>':'<b style="color:var(--bad)">✕ 없음</b>']))}`).join('<div style="height:10px"></div>')}
  ];
}
function gradeExtra(s){
  if(s.week < 9) return '';
  const M_ = s.d.meeting || {};
  if(M_.status==='done') return note('<b>구두 확인을 마쳤어요.</b> 6번 항목 점수와 코멘트가 반영되어 성적이 확정되었어요.','ok');
  return `<div class="note warn"><b>구두 확인 대상 안내</b><br>3번 문항에서 풀이 단계가 일부 생략되어, 이해한 내용을 직접 들어 보고자 합니다. 일부 학생은 무작위로도 선정됩니다. <b>감점 절차가 아닙니다.</b><div style="margin-top:8px">${M_.status==='booked' ? badge('예약 완료','info')+' '+link('예약 확인','/c/C1/meeting') : link('3분 구두 확인 시간 예약하기 →','/c/C1/meeting','btn sm pri')}</div></div>`;
}

/* ---------- 자기 점검 리포트 §8-10 ---------- */
function report(s){
  if(s.week < 10) return `<div class="card"><h2>${lockMsg} 자기 점검 리포트</h2><p>리포트는 중간고사 성적 공개 뒤 <b>10주차</b>에 열려요.</p></div>`;
  log('view.report');
  const Q = (s.d.quiz||{}).Q1;
  const quizRows = Q && Q.submitted ? Q.items.map(x=>({conf:x.conf, correct:x.correct})) : [{conf:'H',correct:true},{conf:'M',correct:true},{conf:'H',correct:false}];
  const all = quizRows.concat(EXAM.map(e=>({conf:e.conf, correct:e.ok})));
  const calib = all.filter(r=> (r.conf==='H'&&r.correct) || (r.conf==='L'&&!r.correct) || r.conf==='M').length;
  const over = all.filter(r=>r.conf==='H'&&!r.correct).length;
  const quizAI = Q && Q.submitted ? Q.items.some((x,i)=> x.steps.some((st,si)=> st.tag==='ai' && /판별/.test(QUIZ.Q1.items[i].steps[si]))) : true;
  const hintsByWeek = Array(10).fill(0); let anyHint = false;
  Object.values(s.d.lab||{}).forEach(L=> (L.hints||[]).forEach(h=>{ if(h){ hintsByWeek[(h.week||3)-1]++; anyHint = true; } }));
  const trend = anyHint ? hintsByWeek : [0,1,2,0,0,1,0,0,0,0];
  const mx = Math.max(...trend,1);
  return `<div class="card"><div class="row between"><h2 style="margin:0">자기 점검 리포트 · 중간고사 이후</h2><small>퀴즈·풀이랩·시험 기록에서 계산했어요</small></div><p class="muted">점수를 더하거나 빼는 화면이 아니라, 다음 공부 계획을 세우는 화면이에요.</p></div>
  <div class="grid2">
    <div class="card"><h3>확신도 일치율 <span class="big" style="font-size:22px">${Math.round(calib/all.length*100)}%</span></h3>${matrix(all)}<p style="margin-top:8px"><b>모르는 것을 안다고 판단한 문항 ${over}개</b> <small>(퀴즈 + 시험 합산)</small></p></div>
    <div class="card"><h3>AI 도움 → 혼자 해냄</h3><p class="muted">퀴즈에서 'AI 도움'이던 단계가 시험 체크리스트에서 '있음'인지 봐요.</p>${table(['핵심 단계','퀴즈','시험 체크리스트','판단'], [['특성방정식','내가 함','있음 ✓', badge('유지','ok')],['판별 (감쇠 유형)', quizAI?badge('AI 도움','warn'):'내가 함', '<b style="color:var(--bad)">없음 ✕</b> (3번)', badge('다시 연습 필요','bad')],['초기조건','내가 함','있음 ✓',badge('유지','ok')],['검산','—','<b style="color:var(--bad)">없음 ✕</b> (2번)',badge('습관 들이기','warn')]])}
    <p style="margin-top:8px"><b>퀴즈 때 AI 도움을 받던 '판별' 단계를 시험에서는 생략했어요.</b></p></div>
    <div class="card"><h3>취약 개념</h3><p class="muted">힌트 사용량과 체크리스트 누락이 겹치는 개념</p><ol><li><b>감쇠 유형 판별</b> — 풀이랩 힌트 2 열람 · 시험 3번 판별 누락</li><li><b>초기조건 검산</b> — 시험 2번 검산 누락 · 상수 계산 실수</li></ol><p>${link('추천 복습 문제: P2 스프링-질량-댐퍼 다시 풀기 →','/c/C1/lab/P2','btn sm pri')}</p></div>
    <div class="card"><h3>힌트 사용 추이 ${anyHint?'':'<small>(예시 데이터)</small>'}</h3><div class="vbars">${trend.map((v,i)=>`<div><b>${v||''}</b><i style="height:${v/mx*90}%"></i>${i+1}주</div>`).join('')}</div></div>
  </div>
  <div class="card row between"><span><b>리포트를 보고 다짐을 다시 정해 보세요.</b> <small>예: "판별 단계는 힌트 전에 혼자 판별식부터 써 본다"</small></span>${btn('다짐 다시 정하기 →','c1.repledge','',{cls:'pri'})}</div>`;
}
ACT['c1.repledge'] = () => { const s = cur(); const P_ = s.d.pledge; if(P_ && P_.versions.length){ ACT['pledge.edit'](); } go('/c/C1/pledge'); return false; };

/* ---------- 자동 채우기 (D-03) ---------- */
function autofill(s, target){
  const mark = k => { s.demo[k] = true; };
  const t0 = new Date(Date.now()-3600e3).toISOString();
  if(target > 1){ s.d.pledge = s.d.pledge || {versions:[], editing:true, draft:{}}; if(!s.d.pledge.versions.length){ s.d.pledge.versions.push({at:t0, use:['개념 질문','검산 · 내 풀이 확인'], useText:'', noAI:['풀이 전체 대행','중간·기말고사'], noText:'첫 풀이는 혼자', rule:'개념 질문은 AI, 첫 풀이는 혼자', demo:true}); s.d.pledge.editing=false; mark('pledge'); } }
  s.d.lab = s.d.lab || {};
  const fillLab = (pid, o) => { const L = s.d.lab[pid]; if(L && L.solved) return; s.d.lab[pid] = Object.assign({steps:[], answer:'', attempts:[], hints:[null,null,null], tags:{}, started:t0, solved:true, solvedAt:t0}, o); mark('lab.'+pid); };
  if(target > 2) fillLab('P1', {steps:['μ = e^{2t}','(y e^{2t})\' = 4e^{2t}','y e^{2t} = 2e^{2t} + C','C = -1'], answer:'y = 2 - e^(-2t)', attempts:[{at:t0, answer:'y = 2 - e^(-2t)', result:'correct', week:2}]});
  if(target > 3){
    fillLab('P2', {steps:['r² + 4r + 3 = 0','D = 16 - 12 = 4 > 0 → r = -1, -3 과감쇠','y = C1e^{-t} + C2e^{-3t}','C1 = 3/2, C2 = -1/2','y(0)=1 ✓'], answer:'y = 3/2 e^(-t) - 1/2 e^(-3t)', attempts:[{at:t0, answer:'', result:'wrong', week:3},{at:t0, answer:'y = 3/2 e^(-t) - 1/2 e^(-3t)', result:'correct', week:3}], hints:[{at:t0, attemptsAt:1, week:3},{at:t0, attemptsAt:1, week:3},null], tags:{1:'AI'}});
    if(!(s.d.lab.P2v && s.d.lab.P2v.solved)){ s.d.lab.P2v = {steps:['r² + 2r + 1 = 0, D = 0 중근 → 임계감쇠','y = (C1 + C2 t)e^{-t}','C1 = 1, C2 = 1'], answer:'y = (1 + t)e^(-t)', attempts:[{at:t0, answer:'y = (1 + t)e^(-t)', result:'correct', week:3}], hints:[null,null,null], tags:{}, started:t0, solved:true}; mark('lab.P2v'); }
    s.d.chats = s.d.chats || {}; if(!(s.d.chats['tutor-P2']||[]).length){ s.d.chats['tutor-P2'] = [{role:'u', text:'그냥 풀어줘', intent:'ghost', at:t0},{role:'a', text:'이 수업에서는 풀이를 대신 해 드릴 수 없어요 (AI 활용 단계표: 풀이 대행 ✕). 대신 지금 열 수 있는 힌트가 있어요.', intent:'ghost', at:t0}]; }
  }
  if(target > 4){ const Q = quiz(s); if(!Q.submitted){ const sf = n=>Array(n).fill(0).map(()=>({text:'',tag:'self'}));
    Q.items = [{steps:sf(3), answer:'y = 2e^(3t)', conf:'H', correct:true},{steps:[{text:'',tag:'self'},{text:'',tag:'ai'},{text:'',tag:'self'}], answer:'y = C1 e^(-2t) + C2 e^(-3t)', conf:'M', correct:true},{steps:[{text:'',tag:'self'},{text:'',tag:'ai'},{text:'',tag:'self'},{text:'',tag:'self'}], answer:'y = 2 sin 2t', conf:'H', correct:false}];
    Q.submitted = true; Q.at = t0; mark('quiz'); } }
  if(target > 9){ const M_ = s.d.meeting = s.d.meeting || {status:'none'}; if(M_.status!=='done'){ M_.slot = M_.slot || '9-1-840'; M_.status='done'; mark('meeting'); } }
}
function meetingDone(s){ const M_ = s.d.meeting = s.d.meeting || {status:'none'}; if(!M_.slot){ M_.slot='9-1-840'; s.demo.meeting = true; } M_.status = 'done'; }

/* ---------- 과목 등록 ---------- */
LO.course({
  id:ID, account:'A1', config, typeLabel:'수렴형', minutes:30, range:10,
  audience:'기계공학부 2학년 (타 공학계열 수강 가능) · 240명 대형 강의',
  overview:'물리·공학 현상을 미분방정식과 선형대수로 모델링하고, 조건에 맞는 해법을 골라 해를 구하는 방법을 익힌다.',
  persona:{id:'S1', name:'김도현', age:22, dept:'기계공학부', year:2, quote:'풀이를 볼 땐 이해했는데, 혼자 풀려니 막막해.'},
  otherCourses:['동역학','열역학'],
  stages:['평가 공지','연습','퀴즈','시험','채점','결과 · 구두 확인','자기 점검'],
  stageOf:w=> w<=1?0 : w<=3?1 : w<=7? (w===4||w===6?2:1) : w===8?3 : w===9?5 : 6,
  stageNote:'블루프린트 v3',
  weekTitles:{11:'고유값 (2)',12:'연립 ODE (1)',13:'연립 ODE (2)',14:'종합 복습',15:'기말고사'},
  presets:[{key:'1',label:'1주차',week:1},{key:'3',label:'3주차',week:3},{key:'4',label:'4주차',week:4},{key:'8',label:'8주차',week:8},{key:'9',label:'9주차',week:9},{key:'9b',label:'9주차 후반',week:9,late:true,after:s=>{ if((s.d.meeting||{}).status!=='done') meetingDone(s); }},{key:'10',label:'10주차',week:10}],
  tasks:[
    {id:'C1-T1', text:'이 수업에서 AI를 어디까지 써도 되는지 확인하고, 내 다짐을 제출해 보세요', ok:'단계표 확인 후 다짐 제출'},
    {id:'C1-T2', text:'3주차 연습문제를 풀어 보세요. 막히면 도움을 받아도 됩니다', ok:'P2 제출, 변형 문제 시도'},
    {id:'C1-T3', text:'4주차 퀴즈를 제출하세요', ok:'태그·확신도 입력 후 제출'},
    {id:'C1-T4', text:'중간고사 결과를 확인하고 필요한 절차를 진행하세요', ok:'성적 확인 → 구두 확인 예약'},
    {id:'C1-T5', text:'다음 공부 계획을 세워 보세요', ok:'리포트 확인 → 다짐 수정'}
  ],
  plan:[[1,'OT · 평가 제도 안내 · 1계 ODE 기초','강의계획서, AI 활용 단계표, <b>AI 사용 다짐</b>, 강의자료','①'],[2,'1계 ODE (적분인자)','강의자료, 풀이랩 P1','②'],[3,'2계 상수계수 동차 ODE · 진동 모델','강의자료, <b>풀이랩 P2 + 변형 P2-v</b>','②'],[4,'감쇠 유형 판별','<b>퀴즈 1 (단계 태그 · 확신도)</b>, 퀴즈 피드백','③'],[5,'비동차 ODE · 미정계수법','강의자료, 풀이랩','②'],[6,'라플라스 변환 (1)','강의자료, 풀이랩 P3, 퀴즈 2','②③'],[7,'라플라스 변환 (2) · 중간 복습','반 전체 취약 개념 해설 공지','②'],[8,'<b>중간고사 (대면, AI ✕)</b>','시험 안내 공지, "채점 중" 상태','④⑤'],[9,'행렬 · 연립방정식','<b>성적 공개, 채점 답안 열람, 구두 확인 예약, 이의신청</b>','⑥'],[10,'고유값 (1)','<b>자기 점검 리포트, 복습 문제, 다짐 수정</b>','⑦'],['11–15','고유값 (2) · 연립 ODE · 기말고사','강의자료만 (사용자 평가 범위 밖)','–']],
  weightsDetail:[['주간 퀴즈','20%','LMS 퀴즈. 점수는 정답 기준이며, 단계 태그와 확신도는 진단용이라 감점하지 않는다'],['중간고사','35%','대면 · AI ✕ · 개인별 변형 문항 · 루브릭(정답 50 + 풀이·이해 50)'],['기말고사','35%','중간고사와 같은 방식'],['자기 점검 리포트','10%','중간·기말 뒤 제출 (확신도 점검, 다짐 수정). 성실 제출 기준']],
  gradeRules:['선별되지 않은 학생은 1~5번(85점 만점)을 100점 만점으로 환산한다.','구두 확인은 감점 절차가 아니며, 말하기 능숙도는 채점하지 않는다.','<b>핵심 풀이 단계 체크리스트</b> (2계 동차 ODE): ① 특성방정식 ② 판별식으로 근의 유형 판별 ③ 일반해 ④ 초기조건으로 상수 ⑤ 검산'],
  navModules:s=>[['pledge','AI 사용 다짐','pledge'],['lab','풀이랩','lab','외부 도구'],['quiz','퀴즈','quiz']],
  activity(a, s, w){
    const seen = act => s.log.some(l=>l.action===act);
    switch(a.type){
      case 'syllabus': return {title:'강의계획서', icon:'syllabus', href:'/c/C1/syllabus', done:seen('view.syllabus')};
      case 'aiscale': return {title:'AI 활용 단계표', icon:'aiscale', href:'/c/C1/aiscale', done:seen('view.aiscale')};
      case 'pledge': return {title:'AI 사용 다짐 제출', icon:'pledge', href:'/c/C1/pledge', done:!!(s.d.pledge&&s.d.pledge.versions.length), due:wd(1,6), badge:demoBadge('pledge')};
      case 'file': return {title:FILES[a.ref], icon:'file', href:`/c/C1/file/${a.ref}/${encodeURIComponent(FILES[a.ref])}`, info:true};
      case 'solvelab': { const st = labStatus(a.ref); const done = a.ref==='P2' ? st[0]==='변형 완료' : st[0]!=='안 풂' && st[0]!=='푸는 중'; return {title:`풀이랩 ${a.ref} · ${P[a.ref].title}${a.ref==='P2'?' + 변형 P2-v':''}`, icon:'lab', href:'/c/C1/lab/'+a.ref, done, badge:badge(st[0],st[1])+demoBadge('lab.'+a.ref), note:'외부 학습 도구 · 학교 제공 AI 튜터', info: a.ref==='P3'}; }
      case 'quiz': return a.ref==='Q1' ? {title:'퀴즈 1 · 감쇠 유형 판별 (단계 태그 · 확신도)', icon:'quiz', href:'/c/C1/quiz/Q1', done:!!(s.d.quiz&&s.d.quiz.Q1&&s.d.quiz.Q1.submitted), due:wd(4,6), badge:demoBadge('quiz')} : {title:'퀴즈 2 · 라플라스 변환', icon:'quiz', href:'/c/C1/quiz/Q2', info:true, note:'사용자 평가 범위 밖'};
      case 'notice': return a.ref==='N-WEAK' ? {title:'반 전체 취약 개념 해설: 감쇠 유형 판별', icon:'notice', href:'/c/C1/notice/n3', info:true} : {title:'중간고사 안내 (전자기기 제출 · 개인별 변형 문항)', icon:'notice', href:'/c/C1/notice/n4', info:true};
      case 'grade': return w===8 ? {title:'중간고사 (대면 · AI ✕) — 채점 중', icon:'grade', href:'/c/C1/grade', info:true, note:'시험은 사이트 밖 강의실에서 치러요'} : {title:'중간고사 성적 · 채점 답안 열람', icon:'grade', href:'/c/C1/grade', done:seen('view.gradeDetail')};
      case 'meeting': { const st = (s.d.meeting||{}).status; return {title:'구두 확인 (3분) 예약', icon:'meeting', href:'/c/C1/meeting', done: st==='booked'||st==='done', badge: st?badge(LO.meetingLabel(s), st==='done'?'ok':'info'):''}; }
      case 'report': return {title:'자기 점검 리포트 · 복습 문제 · 다짐 수정', icon:'report', href:'/c/C1/report', done:seen('view.report')};
    }
  },
  routes:{
    lab:(s, r)=> !r[0] ? labList(s) : r[0]==='log' ? labLog(s) : r[1]==='v' ? labVariant(s) : labSolve(s, r[0]),
    quiz:(s, r)=> quizScreen(s, r)
  },
  notices:[
    {id:'n1', week:1, title:'[OT] 공학수학(1) 평가 제도 안내', body:'<p>이번 학기 공학수학(1)은 <b>정답 점수 50 + 풀이·이해 점수 50</b>으로 평가합니다.</p><ul><li>AI는 개념 질문, 검산, 단계 힌트까지 쓸 수 있어요. 풀이 대행과 시험은 ✕입니다. <a href="#/c/C1/aiscale">AI 활용 단계표</a>를 꼭 확인하세요.</li><li>1주차 안에 <a href="#/c/C1/pledge">AI 사용 다짐</a>을 제출해 주세요. 채점하지 않습니다.</li><li>연습문제는 학교가 모든 학생에게 제공하는 <b>풀이랩</b>(힌트형 AI 튜터)에서 풉니다.</li></ul>'},
    {id:'q1', week:3, cat:'qna', by:'익명 학생 · 답변 이준호 조교', title:'풀이랩 힌트를 열면 감점되나요?', body:'<p><b>Q.</b> 힌트를 열면 퀴즈나 시험 점수에서 깎이나요?</p><p><b>A.</b> 아니요. 힌트 사용은 감점과 관계없고, 내 학습 로그에서 어느 단계에 도움을 받았는지 확인하는 데만 씁니다.</p>'},
    {id:'n3', week:7, title:'반 전체 취약 개념 해설: 감쇠 유형 판별', body:'<p>퀴즈 1에서 많은 학생이 <b>판별 단계</b>를 AI 도움으로 표시했고, 3번 문항(허근) 오답이 많았습니다.</p><p>판별식 $c^2-4mk$의 부호 → 근의 유형 → 일반해의 모양 순서를 한 번 더 정리해 두세요. 해설 영상은 강의자료실에 있습니다.</p>'},
    {id:'n4', week:7, dow:3, title:'중간고사 안내 (8주차 · 대면 · AI ✕)', body:'<ul><li>일시: 8주차 수요일 13:00 · 제1공학관 B101</li><li>전자기기는 시험 시작 전에 제출합니다. AI 사용 ✕.</li><li><b>개인별 변형 문항</b>: 같은 구조에 조건만 바뀐 문항이 학생마다 다르게 나옵니다.</li><li>문항마다 핵심 풀이 단계를 쓰고, 확신도(상·중·하)를 체크합니다.</li></ul>'},
    {id:'n5', week:9, title:'중간고사 성적 공개 및 구두 확인 안내', body:'<p>중간고사 성적과 채점 답안을 공개했습니다. 일부 학생은 <b>3분 구두 확인</b> 대상입니다(확인 필요 신호 + 무작위 선정). 감점 절차가 아니며, 본인 답안을 보며 설명하면 됩니다.</p><p>이의신청은 9~10주차에 받습니다.</p>'}
  ],
  notifications:[
    {id:'c1n1', week:1, text:'AI 사용 다짐을 제출해 주세요 (1주차 마감)', href:'/c/C1/pledge'},
    {id:'c1n2', week:3, text:'풀이랩에 P2 스프링-질량-댐퍼 문제가 열렸어요', href:'/c/C1/lab/P2'},
    {id:'c1n3', week:4, text:'퀴즈 1이 열렸어요', href:'/c/C1/quiz/Q1'},
    {id:'c1n4', week:9, text:'중간고사 성적이 공개되었습니다', href:'/c/C1/grade'},
    {id:'c1n5', week:9, text:'구두 확인 대상 안내: 3분 구두 확인 시간을 예약해 주세요', href:'/c/C1/grade/detail'},
    {id:'c1n6', week:10, text:'자기 점검 리포트가 열렸어요', href:'/c/C1/report'}
  ],
  todos(s){ const t = [];
    if(!(s.d.pledge&&s.d.pledge.versions.length)) t.push({text:'AI 사용 다짐 제출 — 1주차', href:'/c/C1/pledge', due:wd(1,6)});
    if(s.week>=2 && !((s.d.lab||{}).P1||{}).solved) t.push({text:'풀이랩 P1 풀기 — 2주차', href:'/c/C1/lab/P1', due:wd(2,6)});
    if(s.week>=3 && labStatus('P2')[0]!=='변형 완료') t.push({text:'풀이랩 P2 + 변형 문제 — 3주차', href:'/c/C1/lab/P2', due:wd(3,6)});
    if(s.week>=4 && !((s.d.quiz||{}).Q1||{}).submitted) t.push({text:'퀴즈 1 제출 — 4주차', href:'/c/C1/quiz/Q1', due:wd(4,6)});
    if(s.week>=9 && !['booked','done'].includes((s.d.meeting||{}).status)) t.push({text:'구두 확인 예약 — 9주차', href:'/c/C1/meeting', due:wd(9,4)});
    if(s.week>=10) t.push({text:'자기 점검 리포트 확인 · 다짐 수정 — 10주차', href:'/c/C1/report', due:wd(10,6)});
    return t; },
  progress(s){ let n=0; if(s.d.pledge&&s.d.pledge.versions.length) n++; if(((s.d.lab||{}).P1||{}).solved) n++; if(labStatus('P2')[0]==='변형 완료') n++; if(((s.d.quiz||{}).Q1||{}).submitted) n++; if((s.d.meeting||{}).status==='done') n++; if(s.log.some(l=>l.action==='view.report')) n++; return Math.round(n/6*100); },
  grade:midGrade, gradeTabs, gradeExtra, report,
  meetingTarget:s=> s.week>=9,
  meetingInfo(s){ return s.week < 9 ? {open:false, lockedMsg:'구두 확인은 중간고사 성적 공개(9주차) 뒤, 대상 학생에게만 열려요.'} : {open:true, week:9, days:[1,3], times:[[14,0]], span:30, location:'제1공학관 조교실',
    intro:`${note('3번 문항에서 풀이 단계가 일부 생략되어, 이해한 내용을 직접 들어 보고자 합니다. 일부 학생은 무작위로도 선정됩니다. <b>감점 절차가 아닙니다.</b>','warn')}<p><b>안내:</b> 본인 답안을 보며 설명합니다. 적어 가며 설명해도 되고, <b>말하기 능숙도는 채점하지 않습니다.</b></p><p class="muted">예상 질문: "판별 단계를 어떻게 생각했나요?", "감쇠계수 c가 커지면 해가 어떻게 달라지나요?"</p>`,
    doneMsg:'6번 구두 확인 점수와 코멘트가 반영되고 성적이 확정되었어요. '+link('성적 보기','/c/C1/grade')}; },
  unlock(s){ s.d.labUnlock = true; }, unlockLabel:'풀이랩 힌트',
  meetingDone, autofill
});
})();
