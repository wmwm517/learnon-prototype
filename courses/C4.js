/* C4 복합형(적용·설계) · 마케팅 전략 — 명세 §11 (전소영) */
(function(){
'use strict';
const {ACT, RESP, UI, esc, nl, g, cur, CC, inp, ta, seg, radios, chk, btn, link, badge, note, table, lockMsg, gate, confirmBox, alertBox, require, toast, go, wd, log, demoBadge, blank, chatBox, now, stepBar} = LO;
const ID = 'C4';

const config = {
  id:'C4', type:'applied-design',
  info:{title:'마케팅 전략', titleEn:'Marketing Strategy', code:'BM3104-01', credit:3, category:'전공선택', dept:'경영학과', year:3, term:'2026-2', professor:'오세린', tas:['임하늘'], schedule:'화 13:00–15:45', room:'경영관 401', enrolled:60, color:'#B5651D'},
  goals:{enduring:'마케팅 이론을 실제 비즈니스 상황에 적용하고, 변화하는 시장 환경에 대응하여 전략을 설계하고 발전시킨다', essentialQuestion:'시장이 바뀌면 우리 전략에서 무엇을 지키고 무엇을 바꿔야 하는가?', knowledgeSkills:['3C','SWOT','STP','4P','IMC','AIDA']},
  aiScale:[
    {activity:'시장 분석 (3C·SWOT)', level:'O', note:'자료 정리·요약 허용, 팀 합의는 팀이 직접'},
    {activity:'개인 결정 (AI 초기 제안 · Creative Facilitator)', level:'△', note:'나의 관점과 근거를 카드에 기록'},
    {activity:'AI 관계 분석', level:'O', note:'동의·수정·반박을 기록'},
    {activity:'AI 팀 토론', level:'△', note:'선택과 비채택 이유를 팀 카드에 기록'},
    {activity:'AI 새 제안 처리 (⑥)', level:'△', note:'그대로 / 수정해 / 반영 안 함과 이유 기록'}
  ],
  banner:'팀 70 · 개인 30 / AI 전 과정 허용, 판단과 근거는 카드로',
  pledge:{enabled:false},
  gradeSplit:{partA:{label:'팀', sub:'함께 어떻게 통합하고 발전시켰나', weight:70}, partB:{label:'개인', sub:'내 판단이 어떻게 남았나', weight:30}},
  weights:[{name:'팀 프로젝트', pct:100}],
  /* A/B/C 수준 기술: 블루프린트 ⑦ 채점 루브릭 문구로 바꿔 넣을 자리 (현재는 평가 질문 기반 임시 문구) */
  rubric:[
    {part:'A', item:'의견 조율·통합', points:25, evidence:'팀 초기 합의 카드, 팀 카드 V1·V2, 관계 지도', A:'개인 전략을 일관된 방향으로 통합하고 비채택 의견의 이유를 남김', B:'통합했으나 조율 근거가 짧음', C:'개인 전략을 나열하는 데 그침'},
    {part:'A', item:'시나리오 대응·결정 변화', points:25, evidence:'시나리오, 카드 V1→V2, 1차·최종 기획안', A:'유지한 결정과 바꾼 결정을 나눠 근거를 제시함', B:'변화에 대응했으나 유지·변경 근거가 일부 빠짐', C:'시나리오 변화를 반영하지 않음'},
    {part:'A', item:'최종 결과물', points:20, evidence:'최종 기획안', A:'구체적이고 실행 가능한 전략 (일정·예산 포함)', B:'방향은 구체적이나 실행 계획이 일부 빠짐', C:'추상적이어서 실행하기 어려움'},
    {part:'B', item:'개인 판단의 창의성·타당성', points:10, evidence:'개인 카드 V1·V2 (적용 이론, 나의 관점)', A:'이론을 적용해 AI 제안과 다른 자기 판단을 세움', B:'이론은 적용했으나 판단이 AI 제안에 가까움', C:'이론 적용과 자기 판단이 보이지 않음'},
    {part:'B', item:'AI 제안의 비판적 활용', points:10, evidence:'AI 대화 기록, 관계선 검토, AI 새 제안 처리', A:'AI 제안을 검토해 수정·보완하고 이유를 씀', B:'AI 제안을 대부분 그대로 받아들임', C:'검토 기록이 없음'},
    {part:'B', item:'팀 결정에의 기여', points:10, evidence:'관계 지도, 팀 카드와 개인 카드의 연결 기록', A:'내 판단이 팀 결정에 이어진 흔적이 분명함', B:'기여는 있으나 연결 기록이 약함', C:'팀 결정과의 연결이 보이지 않음'}
  ],
  rubricScale:null,
  meeting:{enabled:false},
  report:{enabled:false},
  gradeView:{sampleLabel:true, tabs:['항목별 근거'], dynamicItems:[{item:'AI 제안의 비판적 활용', rule:'proposalHandling: 그대로 반영 → 6, 수정해 반영·반영 안 함 → 9'}]},
  grading:{aiDraft:true, crossCheck:false},
  appeal:{weeks:[9,10], teamItemsJoint:true},
  team:{enabled:true, size:4, teamId:'T05', participantRole:'A', members:[
    {role:'A', name:'한지우(참가자)', decision:'시장 세분화 및 핵심 타깃 선정', theory:'STP'},
    {role:'B', name:'서민재', decision:'브랜드 포지셔닝 및 제품 차별화', theory:'STP, 4P'},
    {role:'C', name:'오태경', decision:'가격 및 유통 전략', theory:'4P'},
    {role:'D', name:'문채원', decision:'홍보 및 커뮤니케이션 전략', theory:'4P, IMC, AIDA'}
  ]},
  weeks:[
    {week:1, title:'과제 공지', activities:[{type:'aiscale',ref:'AI'},{type:'brief',ref:'M4-01'}]},
    {week:2, title:'초기 팀 토론 · 방향성 설정', activities:[{type:'teamhome',ref:'M4-00'},{type:'kickoff',ref:'M4-02'}]},
    {week:3, title:'개인 판단', activities:[{type:'aiproposal',ref:'M4-03'},{type:'decisioncard',ref:'V1'}]},
    {week:4, title:'AI 관계 분석 · AI 팀 토론', activities:[{type:'decisionmap',ref:'M4-06'},{type:'teamdiscussion',ref:'M4-07'},{type:'teamcard',ref:'V1'}]},
    {week:5, title:'1차 결과물 제출', activities:[{type:'assign',ref:'PLAN1'}]},
    {week:6, title:'새 시나리오 · 재검토', activities:[{type:'scenario',ref:'M4-09'},{type:'review',ref:'M4-13'}]},
    {week:7, title:'관계 갱신 · 재통합', activities:[{type:'remap',ref:'M4-14'},{type:'teamcard',ref:'V2'}]},
    {week:8, title:'최종 제출', activities:[{type:'assign',ref:'PLAN2'}]},
    {week:9, title:'채점 (AI 평가 초안 → 교수 검토)', activities:[{type:'grade',ref:'G1'}]},
    {week:10, title:'채점 결과', activities:[{type:'grade',ref:'G1'}]}
  ],
  sim:{presets:[1,2,3,4,5,6,7,8,10], hide:['D-05','D-06'], autofill:'S4', options:['memberDelay']},
  personaId:'S4'
};
const MEM = config.team.members;
const CONDS = ['예산 1억 원','캠페인 3개월','판매가 2,500원','자사몰 · 편의점','신규 고객 확보 · 재구매 유도'];
const CONSENSUS = [['시장 상황','대형 브랜드 중심의 경쟁이 치열한 저당 음료 시장'],['핵심 문제','신규 브랜드의 낮은 인지도와 차별성 부족'],['전략 목표','신규 고객 확보 및 지속적인 구매 유도'],['큰 방향성','가격 경쟁보다는 차별화된 제품 가치 중심의 시장 진입'],['적용 이론','3C, SWOT, STP, 4P'],['공통 제약 조건','마케팅 예산 1억 원, 캠페인 기간 3개월']];
const BOARD = {company:['서민재','신규 브랜드라 인지도와 신뢰도가 낮다'], competitor:['오태경','대형 제로 브랜드가 높은 점유율을 갖고 있다'], customer:['문채원','헬시플레저 트렌드: 건강과 맛을 함께 찾는다'], swot:['서민재','S 새 브랜드 이미지를 만들 여지 · W 낮은 인지도 · O 헬시플레저 확산 · T 대형 브랜드의 가격·유통 우위']};
const SEG = [['체중 관리형','칼로리·당류를 엄격하게 따진다','낮음: 기존 제로 브랜드 충성도가 높다'],['건강 가치 추구형','성분과 원료를 확인한다','중간: 성분 정보가 있으면 설득된다'],['맛 추구형','단맛과 풍미를 가장 중시한다','중간: 저당 음료의 맛을 의심한다'],['일상적 건강 관리형','부담 없이 건강과 맛을 함께 챙긴다','높음: 차별화할 여지가 크다']];
const A_CARD = {
  V1:{theory:'STP – 인구통계학적·심리적·행동적 시장 세분화', ai:'(초기) 건강 관리에 관심이 높은 20~30대 소비자를 핵심 타깃으로 선정한다', myView:'연령과 건강에 대한 관심도만으로는 기존 제로 음료 브랜드와 차별화하기 어렵다. 라이프스타일과 구매 동기를 중심으로 재세분화하고자 한다', inter:'체중 관리형 · 건강 가치 추구형 · 맛 추구형 · 일상적 건강 관리형을 비교', final:'일상에서 부담 없이 건강과 맛을 함께 추구하는 헬시플레저 소비자', rationale:'심리적·행동적 기준으로 실제 구매 동기를 반영하고, 차별화된 포지셔닝과 연결할 수 있다'},
  V2:{theory:'STP – 행동적 시장 세분화 및 편익 세분화', ai:'(새 제안) 경쟁사의 저가 제품 출시에 대응하여 가격 민감도가 낮은 고소득 소비자로 타깃을 변경한다', handling:'modified', keep:'change', myView:'소득 수준 기준의 타깃 변경은 기존 브랜드 정체성과 연결성이 부족하다. 성분과 품질을 중요하게 고려하는 소비자의 구매 행동에 주목하고자 한다', final:'헬시플레저 소비자 중 성분·영양 정보를 확인하고 품질에 대한 지불의향이 높은 소비자', rationale:'가격 경쟁을 피하면서 브랜드 정체성을 지키고, 성분에 대한 불안과 정보 요구에 대응할 수 있다'}
};
const MEMBER_DEC = {A:['헬시플레저 소비자','성분과 품질을 중시하는 헬시플레저 소비자'], B:['과일 풍미를 강조한 프리미엄 저당 탄산음료','성분 투명성과 과일 풍미 중심 포지셔닝'], C:['2,500원 유지, 편의점 중심 유통','정가 유지, 자사몰 체험용 묶음 상품 운영'], D:['인플루언서 체험단과 SNS 참여형 캠페인','성분 정보와 제품 신뢰도 중심 콘텐츠']};
const EDGES = [
  {id:'AB', a:'A', b:'B', type:'complement', n:1, reason:'헬시플레저 소비자의 라이프스타일과 과일 풍미 프리미엄 음료의 특성이 서로를 뒷받침한다. 하나의 브랜드 메시지로 묶을 수 있다', v2:['kept','상호 보완 유지']},
  {id:'AC', a:'A', b:'C', type:'conflict', n:2, reason:'\'일상적으로 마시는 음료\'라는 타깃과 2,500원 프리미엄 가격이 맞지 않을 수 있다. 자주 사기에는 부담되는 가격이다', v2:['resolved','해소: 품질에 지불의향이 높은 타깃이라 정가 유지와 맞는다']},
  {id:'CD', a:'C', b:'D', type:'link', n:3, reason:'편의점 구매 경험을 SNS 참여형 캠페인과 이으면 구매 인증이 곧 홍보가 된다', v2:null}
];
const TYPE = {complement:['상호 보완','#1e7d4f',''], conflict:['의견 충돌','#b3261e','8 6'], link:['연결 가능성','#1f5fb0','2 5']};
const QS = [
  {id:'q1', edge:'AB', q:'헬시플레저 소비자의 라이프스타일과 프리미엄 과일 음료의 특성을 하나의 브랜드 메시지로 연결할 수 있을까요?', says:[['민재','과일 풍미는 헬시플레저 메시지와 잘 맞아요.']], opts:['하나의 메시지로 묶기','따로 두기'], def:'하나의 메시지로 묶기'},
  {id:'q2', edge:'AC', q:'일상적으로 소비하는 음료라는 타깃 설정과 2,500원이라는 프리미엄 가격 전략은 서로 부합하나요?', says:[['태경','내리면 프리미엄 이미지가 깨져요.'],['채원','처음엔 출시 할인이 필요해요.'],['민재','한 번 마셔 보게 하는 게 먼저예요.']], opts:['가격 유지 + 초기 구매 체험 확대','출시 할인'], def:'가격 유지 + 초기 구매 체험 확대', preserve:{opinion:'출시 할인', owner:'문채원'}},
  {id:'q3', edge:'CD', q:'편의점에서의 제품 구매 경험을 SNS 참여형 캠페인과 연결한다면 어떠한 시너지 효과를 기대할 수 있을까요?', says:[['채원','편의점 인증샷으로 SNS에 참여하게 해요.'],['태경','시음 행사에서 바로 참여를 받아요.']], opts:['시음 행사 + SNS 연계','따로 운영'], def:'시음 행사 + SNS 연계'}
];
const QV2 = {id:'v2', edge:'V2', q:'가격 인하와 제품 신뢰도 강화 중 어느 전략을 우선할까요?', says:[['태경','정가는 두고 자사몰 묶음으로 체감가를 낮춰요.'],['채원','성분 정보 콘텐츠가 먼저예요.']], opts:['신뢰 강화 우선 + 정가 유지','가격 인하 우선'], def:'신뢰 강화 우선 + 정가 유지', preserve:{opinion:'가격 인하 우선', owner:'오태경'}};
const TEAM_DEF = {
  V1:{rel:'타깃–제품 상호 보완, 타깃–가격 의견 충돌, 유통–홍보 연결 가능성', disc:'일상적 소비를 위해 판매가를 낮출지', coord:'가격 인하보다 초기 구매 체험을 늘리기로 합의', decision:'프리미엄 가치를 유지하며 편의점 시음 행사와 SNS 캠페인 운영', rationale:'가격 경쟁보다 차별적 가치 전달이 장기적 브랜드 자산에 유리'},
  V2:{rel:'타깃–가격 충돌 해소, 성분을 중시하는 타깃과 정보 전달형 홍보의 새 연결', disc:'가격 인하와 제품 신뢰도 강화 중 무엇을 우선할지', kept:'기존 판매가격과 헬시플레저 브랜드 정체성', changed:'세부 타깃, 브랜드 메시지, 홍보 콘텐츠와 체험 방식', decision:'가격 경쟁보다 성분 투명성과 브랜드 신뢰 형성에 집중', rationale:'경쟁사의 가격 우위에 직접 대응하기보다 차별적 제품 가치를 강화'}
};
const CRIT = [{week:4, text:'타깃–가격 충돌을 할인으로 바로 푸는 대신 \'왜 이 가격이 납득되는가\'를 먼저 토론해 보세요. 비채택 의견도 이유와 함께 남겨 두세요. — 오세린 교수'},{week:7, text:'유지한 결정과 바꾼 결정을 나눠 쓴 점이 좋습니다. 최종 기획안에는 성분 정보 콘텐츠의 집행 일정과 예산 배분을 꼭 넣으세요. — 오세린 교수'}];
const HANDLE = {asis:'그대로 반영', modified:'수정해 반영', rejected:'반영 안 함'};

const D = () => { const s = cur(); return s.d.c4 = s.d.c4 || {kickoff:{my:{}, revealed:0}, proposal:{}, card1:{}, card2:{}, map1:{}, disc:{}, team1:{pres:{}}, team2:{pres:{}}, plans:{}, events:[]}; };
function ev(text){ D().events.push({at:now(), text}); }
const chips = () => CONDS;
function teamBar(o){ return stepBar(Object.assign({chips:['5팀 · ZERO FRESH 시장 진입 전략', ...CONDS]}, o)); }
function tnav(cur_){ const items = [['team','팀 홈'],['brief','과제 브리프'],['kickoff','② 팀 토론'],['proposal','③ AI 초기 제안'],['card/V1','③ 개인 카드 V1'],['map','④ 관계 분석'],['discuss','④ 팀 토론'],['teamcard/V1','④ 팀 카드 V1'],['assign/PLAN1','⑤ 1차 제출'],['scenario','⑥ 새 시나리오'],['review','⑥ 재검토 V2'],['remap','⑥ 관계 갱신'],['teamcard/V2','⑥ 팀 카드 V2'],['assign/PLAN2','⑥ 최종 제출'],['compare','버전 비교'],['chatlog','AI 대화 기록']];
  return `<div class="row" style="gap:4px;margin-bottom:12px">${items.map(([k,l])=>`<a class="btn sm${k===cur_?' pri':''}" href="#/c/C4/${k}">${l}</a>`).join('')}</div>`; }
const wrap = (key, crumb, html) => ({nav:'team', crumb:[['팀 공간','/c/C4/team'], ...crumb], html:tnav(key)+html});
const dcard = (title, rows, extra='') => `<div class="dcard"><div class="h">${title}</div><dl>${rows.filter(Boolean).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${v==null||v===''?'<span class="muted">—</span>':esc(v)}</dd>`).join('')}</dl>${extra}</div>`;
function memberStatus(role, ver){ const s = cur(), d = D(); const w = ver==='V1'?4:7;
  if(role==='A') return (ver==='V1'?d.card1:d.card2).locked ? ['제출','ok'] : ['작성 중','warn'];
  if(s.week < w) return ver==='V1' && s.week>=3 ? ['작성 중','warn'] : ['–','gray'];
  if(d.memberDelay && role==='D') return ['작성 중','warn'];
  return ['제출','ok'];
}

/* ---------- M4-00 팀 홈 · M4-11 크리틱 ---------- */
function teamHome(s){
  const d = D(), st = CC().stageOf(s.week);
  const todo = CC().todos(s);
  const crit = CRIT.filter(c=>c.week<=s.week);
  return wrap('team', [['팀 홈']], `${teamBar({week:s.week, stage:'팀 홈', unit:'팀 공용', ai:'O', why:'AI는 전 과정 허용이에요. 판단과 근거는 카드에 남겨요.'})}
  <div class="card"><div class="row between"><h2 style="margin:0">5팀 · ZERO FRESH</h2><small>4인 팀 · 참가자는 팀원 A (타깃 선정)</small></div>
    <div class="stages" style="margin-top:12px">${CC().stages.map((t,i)=>`<div class="st${i<st?' done':''}${i===st?' cur':''}" data-n="${'①②③④⑤⑥⑦'[i]}">${esc(t)}</div>`).join('')}</div></div>
  <div class="grid4">${MEM.map(m=>{ const v1 = memberStatus(m.role,'V1'), v2 = memberStatus(m.role,'V2'); return `<div class="member"><div class="row" style="flex-wrap:nowrap"><span class="av" style="${m.role==='A'?'':'background:#8d6a4c'}">${m.role}</span><div><b>${esc(m.name)}</b><div class="muted">${esc(m.decision)}</div></div></div><div class="row" style="margin-top:8px;gap:6px"><small>카드 V1</small>${badge(v1[0],v1[1])}<small>V2</small>${badge(v2[0],v2[1])}</div></div>`; }).join('')}</div>
  <div class="grid2" style="margin-top:16px"><div class="card"><h3>이번 주 할 일</h3>${todo.length?`<ul class="todo">${todo.map(t=>`<li><a href="#${t.href}">${esc(t.text)}</a><small>${esc(t.due||'')}</small></li>`).join('')}</ul>`:'<p class="muted">이번 주 할 일을 모두 마쳤어요.</p>'}</div>
  <div class="card"><h3>크리틱 코멘트 <small>M4-11</small></h3>${crit.length ? crit.map(c=>`<div class="note gray"><small>${c.week}주차</small><div>${esc(c.text)}</div></div>`).join('') : '<p class="muted">4주차와 7주차에 교수 코멘트가 올라와요.</p>'}</div></div>`);
}
/* ---------- M4-01 과제 브리프 ---------- */
function brief(s){
  log('view.brief');
  return wrap('brief', [['과제 브리프']], `${teamBar({week:1, stage:'① 과제 공지', unit:'팀 공용', ai:'O', why:'조건은 팀 공간 모든 화면 위에 칩으로 고정돼요.'})}
  <div class="card"><h2>신규 저당 탄산음료 브랜드의 시장 진입 전략 설계</h2><p>A사가 헬시플레저 트렌드에 맞춰 신규 저당 탄산음료 <b>‘ZERO FRESH’</b>를 출시하려 한다. 대형 브랜드가 시장을 차지하고 있고, 신규 브랜드의 인지도와 신뢰도는 낮다.</p>
  <h3>조건</h3><div class="cond-chips">${CONDS.map(c=>`<span>${c}</span>`).join('')}</div>
  <h3 style="margin-top:14px">적용 이론</h3><p>3C · SWOT · STP · 4P · IMC · AIDA</p>
  <h3>진행 방식</h3><p>팀은 큰 방향과 분담만 먼저 합의하고, 구체안은 각자 <b>개인 의사결정 카드</b>로 정해요. 카드는 V1(④)과 V2(⑥) 버전으로 잠기고, 채점 근거가 돼요.</p>
  ${table(['팀원','담당 의사결정','적용 이론'], MEM.map(m=>[`${m.role} ${esc(m.name)}`, esc(m.decision), esc(m.theory)]))}
  <div class="row" style="margin-top:12px">${link('평가 방식 보기 (강의계획서)','/c/C4/syllabus','btn')}${link('AI 활용 단계표','/c/C4/aiscale','btn')}</div></div>`);
}
/* ---------- M4-02 초기 팀 토론 ---------- */
let revealTimer = null;
function kickoff(s){
  const G = gate({week:2}); if(G) return wrap('kickoff', [['초기 팀 토론']], G);
  const k = D().kickoff, lk = !!k.roleOk;
  const keys = ['company','competitor','customer','swot'];
  if(k.revealed < 4){ clearTimeout(revealTimer); revealTimer = setTimeout(()=>{ if(location.hash.includes('/kickoff')){ D().kickoff.revealed++; LO.save(); LO.render(); } }, 1100); }
  const cell = (key, title) => { const i = keys.indexOf(key); const b = BOARD[key]; return `<div class="cell"><b>${title}</b>${i < k.revealed ? `<div class="sticky">${esc(b[0])}: ${esc(b[1])}</div>` : (i===k.revealed?'<div class="typing">입력 중…</div>':'')}${(k.my[key]||'').trim()?`<div class="sticky me">한지우: ${esc(k.my[key])}</div>`:''}${lk?'':inp(`c4.kickoff.my.${key}`,{ph:'내 메모 붙이기'})}</div>`; };
  return wrap('kickoff', [['초기 팀 토론']], `${teamBar({week:2, stage:'② 초기 팀 토론 · 방향성 설정', unit:'팀 공용', ai:'O', why:'시장 분석은 AI로 자료를 정리해도 돼요. 팀 합의는 팀이 직접 해요.'})}
  <div class="card"><h2>3C · SWOT 보드 ${demoBadge('kickoff')}</h2><p class="muted">팀원 메모가 차례로 올라와요. 칸마다 내 메모도 붙여 보세요.</p>
    <div class="board">${cell('company','자사 (Company)')}${cell('competitor','경쟁사 (Competitor)')}${cell('customer','소비자 (Customer)')}</div><div style="margin-top:10px">${cell('swot','SWOT')}</div></div>
  <div class="card"><h3>팀 초기 합의 카드</h3>${table(['항목','팀의 초기 합의 내용'], CONSENSUS.map(([a,b])=>[`<b>${a}</b>`, esc(b)]))}
    ${note('타깃·포지셔닝·가격·홍보의 <b>구체안은 여기서 정하지 않아요.</b> 각자의 개인 카드에서 정합니다. 큰 방향성과 공통 제약은 이후 개인 카드 위에 고정돼요.','info')}
    ${k.consensusOk ? badge('✓ 합의 확인','ok') : btn('합의 확인','c4.consensus','',{cls:'pri', dis:k.revealed<4})}</div>
  ${k.consensusOk ? `<div class="card"><h3>업무 분담</h3>${table(['팀원','담당 의사결정','적용 이론'], MEM.map(m=>[`${m.role} ${esc(m.name)}${m.role==='A'?' '+badge('나','cc'):''}`, esc(m.decision), esc(m.theory)]))}
    <div class="row" style="margin-top:10px">${lk ? `${badge('✓ 역할 A를 맡았어요','ok')} ${link('③ AI 초기 제안 보기 →','/c/C4/proposal','btn pri')}` : btn('역할 A (시장 세분화 및 핵심 타깃 선정) 맡기','c4.role','',{cls:'pri'})}</div></div>` : ''}`);
}
ACT['c4.consensus'] = () => { D().kickoff.consensusOk = true; log('c4.consensus'); LO.save(); };
ACT['c4.role'] = () => { const k = D().kickoff; k.roleOk = true; k.at = now(); delete cur().demo.kickoff; log('c4.role'); ev('업무 분담: 역할 A(타깃 선정)를 맡음'); LO.save(); };

/* ---------- M4-03 AI 초기 제안 ---------- */
function proposal(s){
  const G = gate({week:3}) || (!D().kickoff.roleOk ? gate({need:{text:'초기 팀 토론에서 역할을 먼저 맡아야 해요.', label:'초기 팀 토론', href:'/c/C4/kickoff'}}) : ''); if(G) return wrap('proposal', [['AI 초기 제안']], G);
  const p = D().proposal, lk = !!D().card1.locked;
  return wrap('proposal', [['AI 초기 제안']], `${teamBar({week:3, stage:'③ 개인 판단 · AI 초기 제안', unit:'개인', ai:'△', why:'AI 제안은 참고 자료예요. 나의 관점과 근거를 카드에 남겨야 판단으로 인정돼요.'})}
  <div class="grid2"><div class="card" style="background:#f6f8fb"><h3>🤖 AI 초기 제안 <small>담당: 시장 세분화 및 핵심 타깃 선정</small></h3><p style="font-size:15px"><b>건강 관리에 관심이 높은 20~30대 소비자를 핵심 타깃으로 선정한다.</b></p><dl class="summary"><dt>AI가 쓴 기준</dt><dd>인구통계(연령 20~30대) · 건강 관심도</dd><dt>근거</dt><dd>저당 음료 구매 경험률이 높은 연령대</dd></dl></div>
  <div class="card"><h3>나의 관점 및 발전 방향 ${demoBadge('proposal')}<span class="req" style="color:var(--bad)">*</span></h3><p class="muted">AI 제안의 기준을 그대로 쓸지, 다른 기준으로 넓힐지 내 생각을 적어요.</p>${ta('c4.proposal.myView',{rows:5, ro:lk, ph:'예: 연령과 건강 관심도만으로는 기존 제로 브랜드와 차별화하기 어렵다…'})}
  <div class="row" style="margin-top:10px">${btn('개인 카드 작성으로 →','c4.toCard','',{cls:'pri'})}</div></div></div>`);
}
ACT['c4.toCard'] = () => { if(!require([['c4.proposal.myView','나의 관점']])) return false; const d = D(); if(blank(d.card1.myView)) d.card1.myView = d.proposal.myView; log('c4.proposal'); LO.save(); go('/c/C4/card/V1'); return false; };

/* ---------- Creative Facilitator §11-4-1 ---------- */
const QROT = ['ZERO FRESH를 사는 사람은 어떤 순간에, 왜 이 음료를 고를까요? (구매 동기)','대형 제로 브랜드가 이미 잡고 있는 소비자와 무엇이 달라야 하나요? (차별화 · 3C)','예산 1억 원과 3개월 안에 닿을 수 있는 타깃인가요? (조건)','이 타깃을 고르면 B·C·D의 4P 결정과 어떻게 이어지나요? (4P 연결)','이 타깃이 맞았는지 3개월 뒤 무엇으로 확인할 수 있을까요? (측정)'];
const THEORY = {STP:'STP는 시장을 기준에 따라 나누고(Segmentation), 그중 집중할 집단을 고르고(Targeting), 그 집단의 마음속에 자리를 정하는(Positioning) 흐름이에요. 세분화 기준은 인구통계뿐 아니라 심리·행동 기준도 쓸 수 있어요. 기준이 달라지면 같은 시장도 전혀 다르게 보여요.', '3C':'3C는 자사(Company), 경쟁사(Competitor), 고객(Customer)을 함께 보는 분석 틀이에요. 고객이 원하지만 경쟁사가 채우지 못하고 자사가 할 수 있는 곳이 기회예요. 세 칸이 겹치는 지점을 찾는 게 핵심이에요.', SWOT:'SWOT은 내부의 강점·약점과 외부의 기회·위협을 나눠 보는 틀이에요. 강점으로 기회를 잡는 전략(SO)과 약점을 위협에서 지키는 전략(WT)을 구분해 볼 수 있어요. 항목을 나열하는 데서 멈추지 말고 짝을 지어 보세요.', '4P':'4P는 제품(Product), 가격(Price), 유통(Place), 촉진(Promotion)이에요. 네 결정이 같은 타깃과 포지셔닝을 향해야 일관된 전략이 돼요. 한 P를 바꾸면 나머지 P가 맞는지 다시 봐야 해요.', IMC:'IMC는 여러 채널의 메시지를 하나의 목소리로 통합하는 커뮤니케이션 방식이에요. 광고·SNS·매장 체험이 같은 약속을 해야 신뢰가 쌓여요. 채널마다 역할을 나누되 메시지는 하나로 둬요.', AIDA:'AIDA는 주목(Attention) → 관심(Interest) → 욕구(Desire) → 행동(Action)의 단계예요. 단계마다 필요한 메시지와 채널이 달라요. 신규 브랜드는 첫 단계인 주목을 얻는 방법이 특히 중요해요.'};
RESP['cf-'] = function(text, id){
  const d = D(), t = text.replace(/\s/g,''), v2 = id==='cf-V2';
  d.qi = d.qi || 0; const nextQ = () => QROT[(d.qi++) % QROT.length];
  if(/골라줘|제일좋아|카드써줘|정해줘|뭐가좋아|추천해|대신|결정해/.test(t)) return {text:`어떤 타깃을 고를지는 한지우 님이 정해야 카드에 판단으로 남아요.\n\n질문: ${nextQ()}`, intent:'decide', delay:[700,1400]};
  if(/세분화|다른기준|비교|집단/.test(t)) return {html:`세분화 기준을 넓혀 4개 집단으로 비교해 봤어요.${table(['집단','특징','ZERO FRESH와의 연결'], SEG)}<div style="margin-top:6px">어느 집단이 ZERO FRESH의 차별화와 이어지나요?</div>`, text:'[세분화 비교표] 체중 관리형 · 건강 가치 추구형 · 맛 추구형 · 일상적 건강 관리형', intent:'segment', delay:[700,1400]};
  const th = Object.keys(THEORY).find(k=> new RegExp(k,'i').test(text));
  if(th) return {text:`${THEORY[th]}\n\n지금 결정에 적용하면 무엇이 달라지나요?`, intent:'theory', delay:[700,1400]};
  if(/약점|괜찮아|반론|문제점|위험/.test(t)) return {text: v2 ? '약점: 고소득층으로 좁히면 시장 규모가 작아지고, 지금까지 쌓은 \'일상적 헬시플레저\' 이미지와 멀어질 수 있어요.\n\n질문: 가격이 아니라 무엇으로 1,500원 제품과 다르다고 설득할 수 있나요?' : '약점: 대형 제로 브랜드도 같은 20~30대를 노리지 않나요? 연령만으로는 차별화의 근거가 약해요.\n\n질문: 이 집단이 기존 제로 음료로는 채우지 못하는 욕구는 무엇인가요?', intent:'weakness', delay:[700,1400]};
  if(v2 && /대안|다른방법|새로운|탐색/.test(t)) return {text:'대안 탐색: ① 가격 민감도가 낮은 고소득층으로 이동 ② 성분·영양 정보를 확인하는 품질 중시 소비자로 좁히기 ③ 기존 타깃 유지 + 신뢰 메시지 보강.\n\n각 대안이 \'가격 경쟁보다 차별화된 가치\'라는 팀 방향과 어떻게 맞는지 비교해 보세요.', intent:'alternative', delay:[700,1400]};
  return {text:`이렇게 물어볼 수 있어요: "다른 기준으로 세분화해 줘", "이 타깃의 약점을 짚어줘", "어떤 타깃이 제일 좋아?"`, intent:'other', delay:[700,1400]};
};
const CF_CHIPS = ['다른 기준으로 세분화해 줘','이 타깃의 약점을 짚어줘','어떤 타깃이 제일 좋아?'];
function interSummary(id){
  const ms = LO.chatMsgs(id).filter(m=>m.role==='u'); const has = k => ms.some(m=>m.intent===k);
  const out = [];
  if(has('segment')) out.push('세분화 비교 요청: 체중 관리형 · 건강 가치 추구형 · 맛 추구형 · 일상적 건강 관리형을 비교');
  if(has('weakness')) out.push('약점 검토: 대형 제로 브랜드와 타깃이 겹칠 위험');
  if(has('theory')) out.push('이론 질문: '+[...new Set(ms.filter(m=>m.intent==='theory').map(m=>Object.keys(THEORY).find(k=>new RegExp(k,'i').test(m.text))))].join(', '));
  if(has('alternative')) out.push('대안 탐색: 고소득층 / 품질 중시 소비자 / 기존 유지 비교');
  if(has('decide')) out.push('결정 대행 요청 → 질문으로 돌려받음');
  return out.join('\n');
}

/* ---------- M4-05 개인 카드 V1 (+ M4-04) ---------- */
function cardV1(s){
  const d = D();
  const G = gate({week:3}) || (blank(d.proposal.myView) ? gate({need:{text:'AI 초기 제안을 보고 나의 관점을 먼저 적어야 해요.', label:'AI 초기 제안', href:'/c/C4/proposal'}}) : ''); if(G) return wrap('card/V1', [['개인 카드 V1']], G);
  const c = d.card1, lk = !!c.locked; const sum = interSummary('cf-V1');
  if(!lk && sum && c.inter !== sum){ c.inter = sum; }
  return wrap('card/V1', [['개인 의사결정 카드 V1']], `${teamBar({week:3, stage:'③ 개인 판단 · 개인 카드 V1', unit:'개인', ai:'△', why:'AI와 마음껏 이야기하되, 결정과 근거는 내가 카드에 적어요. 대화 요약은 카드에 자동으로 들어가요.'})}
  <div class="split"><div class="card"><div class="row between"><h2 style="margin:0">개인 의사결정 카드 V1 ${demoBadge('card1')}</h2>${lk?badge('V1 잠김 · '+LO.fmt(c.at),'ok'):badge('마감 '+wd(3,6),'warn')}</div>
    <div class="note gray" style="margin-top:10px"><small>팀 합의에서 고정</small><div><b>큰 방향성</b> 가격 경쟁보다는 차별화된 제품 가치 중심의 시장 진입 · <b>공통 제약</b> 예산 1억 원, 캠페인 3개월</div></div>
    <label class="f">담당 의사결정</label><input type="text" value="A · 시장 세분화 및 핵심 타깃 선정" readonly>
    <label class="f">적용 이론<span class="req">*</span></label>${inp('c4.card1.theory',{ro:lk, ph:'예: STP – 심리적·행동적 세분화'})}
    <label class="f">AI 초기 제안</label><textarea readonly rows="2">건강 관리에 관심이 높은 20~30대 소비자를 핵심 타깃으로 선정한다</textarea>
    <label class="f">나의 관점<span class="req">*</span></label>${ta('c4.card1.myView',{rows:3, ro:lk})}
    <label class="f">AI와의 추가 상호작용 <span class="hint">대화에서 자동 요약</span></label><textarea readonly rows="3">${esc(c.inter||'')}</textarea>
    <label class="f">최종 제안<span class="req">*</span></label>${ta('c4.card1.final',{rows:2, ro:lk, ph:'내가 정한 핵심 타깃'})}
    <label class="f">선택 근거<span class="req">*</span></label>${ta('c4.card1.rationale',{rows:3, ro:lk})}
    <div class="row" style="margin-top:12px">${lk ? link('④ AI 관계 분석으로 →','/c/C4/map','btn pri'+(s.week<4?' dis':'')) + (s.week<4?'<small>4주차에 팀원 카드가 모이면 열려요</small>':'') : btn('카드 V1 제출','c4.card1','',{cls:'pri'})}</div></div>
  <div>${chatBox('cf-V1', {title:'Creative Facilitator', scope:'결정을 대신 내리지 않고 질문으로 돌려줘요. 자료·비교 요청에는 답해요. 대화는 AI 대화 기록에 남아요.', chips:CF_CHIPS, intro:'담당 결정: 시장 세분화 및 핵심 타깃 선정', disabled: lk ? '카드 V1을 제출했어요. 대화 기록은 AI 대화 기록에서 볼 수 있어요.' : ''})}</div></div>`);
}
ACT['c4.card1'] = () => {
  if(!require([['c4.card1.theory','적용 이론'],['c4.card1.myView','나의 관점'],['c4.card1.final','최종 제안'],['c4.card1.rationale','선택 근거']])) return false;
  const c = D().card1;
  confirmBox({title:'개인 카드 V1을 제출할까요?', body:'제출하면 V1 버전으로 잠겨요. ⑥단계에서 V1을 복사해 V2를 만들어요.', summary:[['적용 이론',c.theory],['나의 관점',c.myView],['AI와의 추가 상호작용',c.inter],['최종 제안',c.final],['선택 근거',c.rationale]], ok:'제출', onOk:()=>{ c.locked = true; c.at = now(); delete cur().demo.card1; log('c4.card1'); ev('개인 카드 V1 제출'); LO.save(); }});
  return false;
};

/* ---------- 관계 지도 SVG ---------- */
const POS = {A:[110,70], B:[490,70], C:[110,270], D:[490,270]};
function mapSvg(ver){
  const d = D(), dec = r => MEMBER_DEC[r][ver==='V2'?1:0];
  const node = r => { const [x,y] = POS[r], m = MEM.find(z=>z.role===r); return `<g><rect x="${x-95}" y="${y-34}" width="190" height="68" rx="8" fill="#fff" stroke="${r==='A'?'#B5651D':'#9aa3ae'}" stroke-width="${r==='A'?2.5:1.2}"/><text x="${x-85}" y="${y-14}" font-size="12" font-weight="700" fill="#1f2328">${r} · ${esc(m.name.replace('(참가자)',''))}${r==='A'?' (나)':''}</text>${wrapTxt(dec(r), x-85, y+3, 15)}</g>`; };
  const line = (a,b,type,n,label,muted) => { const [x1,y1] = POS[a], [x2,y2] = POS[b]; const T = TYPE[type]; const mx = (x1+x2)/2, my = (y1+y2)/2;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${muted?'#9aa3ae':T[1]}" stroke-width="3.5" stroke-dasharray="${muted?'':T[2]}" />${n?`<circle cx="${mx}" cy="${my}" r="13" fill="${muted?'#9aa3ae':T[1]}"/><text x="${mx}" y="${my+4.5}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${n}</text>`:''}${label?`<text x="${mx+(a==='A'&&b==='C'?20:0)}" y="${my+(a==='A'&&b==='C'?-20:-18)}" font-size="11.5" font-weight="700" fill="${muted?'#5b6470':T[1]}" ${a==='A'&&b==='C'?'':'text-anchor="middle"'}>${label}</text>`:''}`; };
  let body = '';
  if(ver==='V1') body = EDGES.map(e=>line(e.a,e.b,e.type,e.n,TYPE[e.type][0])).join('');
  else body = ['A','B','C','D'].map(r=>{ const [x,y] = POS[r]; return `<line x1="${x}" y1="${y}" x2="300" y2="170" stroke="#d4b08c" stroke-width="2"/>`; }).join('')
    + line('A','B','complement',1,'상호 보완 유지') + line('A','C','complement',2,'✓ 해소',true) + line('A','D','link',3,'새 연결')
    + `<rect x="215" y="148" width="170" height="44" rx="22" fill="#B5651D"/><text x="300" y="175" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fff">브랜드 신뢰 형성</text>`;
  return `<svg viewBox="0 0 600 340" role="img" aria-label="관계 지도 ${ver}">${body}${['A','B','C','D'].map(node).join('')}</svg>`;
}
function wrapTxt(t, x, y, n){ const lines = []; for(let i=0;i<t.length && lines.length<2;i+=n) lines.push(t.slice(i,i+n)); if(t.length>n*2) lines[1] = lines[1].slice(0,n-1)+'…'; return lines.map((l,i)=>`<text x="${x}" y="${y+i*14}" font-size="11" fill="#5b6470">${esc(l)}</text>`).join(''); }
const legend = () => `<div class="legend">${Object.values(TYPE).map(([l,c,da])=>`<span><svg viewBox="0 0 36 10"><line x1="0" y1="5" x2="36" y2="5" stroke="${c}" stroke-width="3" stroke-dasharray="${da}"/></svg>● ${l}</span>`).join('')}</div>`;

/* ---------- M4-06 AI 관계 분석 ---------- */
function mapScreen(s){
  const d = D();
  const G = gate({week:4}) || (!d.card1.locked ? gate({need:{text:'개인 카드 V1을 먼저 제출해야 관계 분석을 볼 수 있어요.', label:'개인 카드 V1', href:'/c/C4/card/V1'}}) : ''); if(G) return wrap('map', [['AI 관계 분석']], G);
  const m = d.map1, reviewed = EDGES.filter(e=>(m[e.id]||{}).resp).length;
  return wrap('map', [['AI 관계 분석 (Decision Mapping)']], `${teamBar({week:4, stage:'④ AI 관계 분석', unit:'팀 공용', ai:'O', why:'AI가 카드 4장 사이의 관계와 이유를 정리했어요. 판정이 아니라 토론 재료예요. 동의·수정·반박을 남겨요.'})}
  <div class="card map"><div class="row between"><h2 style="margin:0">관계 지도 V1 ${demoBadge('map1')}</h2><small>검토 ${reviewed}/3</small></div>${legend()}${mapSvg('V1')}
    ${d.memberDelay?note('문채원(D)의 카드가 아직 작성 중이에요. 지금 보이는 D 카드는 지난 저장본이에요.','warn'):''}</div>
  ${EDGES.map(e=>{ const r = m[e.id] = m[e.id] || {}; const T = TYPE[e.type]; const ma = MEM.find(z=>z.role===e.a), mb = MEM.find(z=>z.role===e.b);
    return `<div class="rel"><div class="row between"><b><span class="num" style="background:${T[1]}">${e.n}</span>${T[0]} · ${e.a} ${esc(ma.decision.split(' ')[0])} ↔ ${e.b} ${esc(mb.decision.split(' ')[0])}</b>${r.resp?badge({agree:'동의',modify:'수정',rebut:'반박'}[r.resp],'ok'):''}</div>
    <p style="margin:8px 0"><small>🤖 AI가 분석한 이유</small><br>${esc(e.reason)}</p>
    <div class="row">${seg(`c4.map1.${e.id}.resp`, [['agree','동의'],['modify','수정'],['rebut','반박']], {})}</div>
    ${r.resp && r.resp!=='agree' ? `<label class="f">${r.resp==='modify'?'어떻게 수정할지':'반박하는 이유'}<span class="req">*</span></label>${ta(`c4.map1.${e.id}.note`,{rows:2})}` : ''}</div>`; }).join('')}
  <div class="card row between"><small>관계 하나가 토론 질문 하나로 이어져요.</small>${btn('AI 팀 토론으로 →','c4.toDisc','',{cls:'pri'})}</div>`);
}
ACT['c4.toDisc'] = () => {
  const m = D().map1; const rv = EDGES.filter(e=>(m[e.id]||{}).resp);
  if(!rv.length) return toast('관계를 하나 이상 검토해 주세요 (동의·수정·반박).'), false;
  const miss = rv.filter(e=>m[e.id].resp!=='agree' && blank(m[e.id].note));
  if(miss.length && !require(miss.map(e=>[`c4.map1.${e.id}.note`, `관계 ${e.n} 이유`]))) return false;
  rv.forEach(e=>{ if(!m[e.id].logged){ ev(`관계선 ${e.n} (${TYPE[e.type][0]}) 검토: ${({agree:'동의',modify:'수정',rebut:'반박'})[m[e.id].resp]}`); m[e.id].logged = true; } });
  log('c4.map.review'); LO.save(); go('/c/C4/discuss'); return false;
};

/* ---------- M4-07 AI 팀 토론 (+ M4-14 V2 질문) ---------- */
function thread(q, ver, color){
  const t = D().disc[q.id] = D().disc[q.id] || {}; const lk = ver==='V1' ? !!D().team1.locked : !!D().team2.locked;
  return `<div class="thread"><div class="q" style="border-left:4px solid ${color}"><small>🤖 Team Facilitator · 질문 ${q.id==='v2'?'V2':q.id.slice(1).padStart(2,'0')}</small><div><b>${esc(q.q)}</b></div></div>
  <div class="body">${q.says.map(([w,x])=>`<div class="say"><span class="who">${esc(w)}</span><span>${esc(x)}</span></div>`).join('')}
    ${t.summary?`<div class="say"><span class="who">🤖</span><span style="white-space:pre-wrap">${esc(t.summary)}</span></div>`:''}
    <label class="f">내 의견 (한지우)<span class="req">*</span></label>${ta(`c4.disc.${q.id}.input`,{rows:2, ro:lk||t.applied})}
    <div class="row" style="margin-top:8px">${q.opts.map(o=>`<button class="chip${t.choice===o?' on':''}" data-act="c4.choice" data-arg="${q.id}|${esc(o)}"${lk||t.applied?' disabled':''}>${esc(o)}</button>`).join('')}<button class="chip${t.choice==='__custom'?' on':''}" data-act="c4.choice" data-arg="${q.id}|__custom"${lk||t.applied?' disabled':''}>직접 쓰기</button>${lk||t.applied?'':btn('🤖 그냥 정해줘','c4.decideForUs',q.id,{cls:'sm'})}</div>
    ${t.choice==='__custom' ? inp(`c4.disc.${q.id}.custom`,{ro:lk||t.applied, ph:'팀이 고른 안을 직접 적기'}) : ''}
    <div class="row" style="margin-top:8px">${t.applied ? badge('✓ 팀 카드에 반영됨 — '+esc(t.choice==='__custom'?t.custom:t.choice),'ok') + demoBadge('disc.'+q.id) : btn('팀 카드에 반영','c4.apply',q.id,{cls:'sm pri'})}</div></div></div>`;
}
ACT['c4.choice'] = arg => { const [id, o] = arg.split('|'); D().disc[id] = D().disc[id] || {}; D().disc[id].choice = o; LO.save(); };
ACT['c4.decideForUs'] = id => { const t = D().disc[id] = D().disc[id] || {};
  t.summary = id==='q2' ? '대신 정하지 않을게요. 지금까지 나온 의견을 정리하면:\n공통 목표: 처음 구매를 늘리는 것 · 차이: 가격을 내릴지(채원) 체험을 늘릴지(민재), 프리미엄 이미지를 지킬지(태경)' : id==='v2' ? '대신 정하지 않을게요. 지금까지 나온 의견을 정리하면:\n공통 목표: 1,500원 제품과 다른 이유를 만드는 것 · 차이: 체감가를 낮출지(태경) 신뢰 콘텐츠를 먼저 할지(채원)' : '대신 정하지 않을게요. 지금까지 나온 의견을 정리하면:\n공통 목표: 헬시플레저 소비자에게 한 가지 인상을 남기는 것 · 차이: 메시지를 하나로 묶을지, 채널별로 나눌지';
  log('c4.teamDecide', {intent:'decide'}); ev(`팀 토론 ${id}: 결정 대행 요청 → 의견 정리로 돌려받음`); LO.save(); };
ACT['c4.apply'] = id => {
  const t = D().disc[id] || {}; const q = id==='v2' ? QV2 : QS.find(x=>x.id===id);
  if(blank(t.input)) { require([[`c4.disc.${id}.input`,'내 의견']]); return false; }
  if(!t.choice) return toast('선택지를 골라 주세요.'), false;
  if(t.choice==='__custom' && blank(t.custom)) { require([[`c4.disc.${id}.custom`,'직접 쓴 안']]); return false; }
  t.applied = true; log('c4.discuss.apply'); ev(`팀 토론 ${id==='v2'?'V2':id}: ‘${t.choice==='__custom'?t.custom:t.choice}’ 팀 카드에 반영`); LO.save();
};
function discuss(s){
  const d = D();
  const G = gate({week:4}) || (!EDGES.some(e=>(d.map1[e.id]||{}).resp) ? gate({need:{text:'AI 관계 분석에서 관계를 하나 이상 검토해야 토론이 열려요.', label:'AI 관계 분석', href:'/c/C4/map'}}) : ''); if(G) return wrap('discuss', [['AI 팀 토론']], G);
  const done = QS.filter(q=>(d.disc[q.id]||{}).applied).length;
  return wrap('discuss', [['AI 팀 토론']], `${teamBar({week:4, stage:'④ AI 팀 토론', unit:'팀 공용', ai:'△', why:'퍼실리테이터는 팀 결정을 대신 내리지 않아요. 고른 안과 고르지 않은 의견을 팀 카드에 남겨요.'})}
  <div class="card tight row between"><b>관계 하나당 질문 하나 · 반영 ${done}/3</b>${legend()}</div>
  ${QS.map(q=>thread(q,'V1',TYPE[EDGES.find(e=>e.id===q.edge).type][1])).join('')}
  <div class="card"><h3>팀 카드 V1 미리보기</h3>${teamPreview('V1')}<div class="row" style="margin-top:10px">${link('팀 카드 V1 작성으로 →','/c/C4/teamcard/V1','btn pri')}</div></div>`);
}
function chosen(id){ const t = D().disc[id]||{}; return t.applied ? (t.choice==='__custom'?t.custom:t.choice) : null; }
function teamPreview(ver){ const qs = ver==='V1'?QS:[QV2]; return table(['질문','반영된 안'], qs.map(q=>[esc(q.q.slice(0,40))+'…', chosen(q.id)?esc(chosen(q.id)):'<span class="muted">미반영</span>'])); }

/* ---------- M4-08 팀 카드 V1 / V2 ---------- */
function teamCard(s, ver){
  const d = D(), V1 = ver==='V1', T = V1 ? d.team1 : d.team2, p = V1?'c4.team1':'c4.team2';
  const qs = V1 ? QS : [QV2];
  const G = gate({week:V1?4:7}) || (!qs.every(q=>(d.disc[q.id]||{}).applied) ? gate({need:{text:`${V1?'AI 팀 토론의 질문 3개':'새 토론 질문'}을 모두 팀 카드에 반영해야 해요.`, label:V1?'AI 팀 토론':'관계 갱신 · 재통합', href:V1?'/c/C4/discuss':'/c/C4/remap'}}) : ''); if(G) return wrap('teamcard/'+ver, [['팀 카드 '+ver]], G);
  const lk = !!T.locked, def = TEAM_DEF[ver];
  ['rel','disc','coord','decision','rationale','kept','changed'].forEach(k=>{ if(T[k]==null && def[k]!=null) T[k] = k==='rel' ? def.rel : (k==='disc' ? def.disc : ''); });
  const pres = qs.map(q=>{ const c = chosen(q.id); const non = q.opts.filter(o=>o!==c); return non.map(o=>({id:q.id+'|'+o, opinion:o, owner: q.preserve && q.preserve.opinion===o ? q.preserve.owner : '팀'})); }).flat();
  return wrap('teamcard/'+ver, [['팀 의사결정 카드 '+ver]], `${teamBar({week:V1?4:7, stage:V1?'④ 팀 카드 V1':'⑥ 팀 카드 V2', unit:'팀 공용', ai:'△', why:'통합 결정과 근거, 채택하지 않은 의견의 이유를 남겨요. 비채택 의견은 ‘보존됨’으로 남아요.'})}
  <div class="card"><div class="row between"><h2 style="margin:0">팀 의사결정 카드 ${ver} ${demoBadge(V1?'team1':'team2')}</h2>${lk?badge(ver+' 잠김 · '+LO.fmt(T.at),'ok'):''}</div>
    <label class="f">AI 관계 분석</label>${ta(p+'.rel',{rows:2, ro:lk})}
    <label class="f">주요 토론 내용</label>${ta(p+'.disc',{rows:2, ro:lk})}
    <div class="note gray"><small>토론에서 반영된 안</small>${teamPreview(ver)}</div>
    ${V1 ? `<label class="f">의견 조율<span class="req">*</span></label>${ta(p+'.coord',{rows:2, ro:lk, ph:'예: 가격 인하보다 초기 구매 체험을 늘리기로 합의'})}` : `<div class="grid2"><div><label class="f">유지한 결정<span class="req">*</span></label>${ta(p+'.kept',{rows:2, ro:lk})}</div><div><label class="f">변경한 결정<span class="req">*</span></label>${ta(p+'.changed',{rows:2, ro:lk})}</div></div>`}
    <label class="f">팀의 통합 결정<span class="req">*</span></label>${ta(p+'.decision',{rows:2, ro:lk})}
    <label class="f">${V1?'결정 근거':'변경 근거'}<span class="req">*</span></label>${ta(p+'.rationale',{rows:2, ro:lk})}
    <h3 style="margin-top:16px">채택되지 않은 의견 <small>보존됨</small></h3>
    ${pres.map((x,i)=>`<div class="preserved"><b>${esc(x.opinion)}</b> <small>(${esc(x.owner)})</small> ${badge('보존됨','demo')}<div style="margin-top:4px">${inp(`${p}.pres.${i}`,{ro:lk, ph:'채택하지 않은 이유 (필수)'})}</div></div>`).join('')}
    <div class="row" style="margin-top:12px">${lk ? (V1 ? link('⑤ 1차 기획안 제출로 →','/c/C4/assign/PLAN1','btn pri') : link('최종 기획안 제출로 →','/c/C4/assign/PLAN2','btn pri')) : btn(`팀 카드 ${ver} 저장`,'c4.team',ver,{cls:'pri'})}</div></div>`);
}
ACT['c4.team'] = ver => {
  const V1 = ver==='V1', d = D(), T = V1?d.team1:d.team2, p = V1?'c4.team1':'c4.team2';
  const qs = V1 ? QS : [QV2]; const nPres = qs.map(q=>q.opts.filter(o=>o!==chosen(q.id)).length).reduce((a,b)=>a+b,0);
  const req = V1 ? [[p+'.coord','의견 조율'],[p+'.decision','통합 결정'],[p+'.rationale','결정 근거']] : [[p+'.kept','유지한 결정'],[p+'.changed','변경한 결정'],[p+'.decision','통합 결정'],[p+'.rationale','변경 근거']];
  for(let i=0;i<nPres;i++) req.push([`${p}.pres.${i}`, `비채택 이유 ${i+1}`]);
  if(!require(req)) return false;
  confirmBox({title:`팀 카드 ${ver}를 저장할까요?`, body:'저장하면 버전으로 잠겨요.', summary:[['통합 결정',T.decision],[V1?'결정 근거':'변경 근거',T.rationale]], ok:'저장', onOk:()=>{ T.locked = true; T.at = now(); delete cur().demo[V1?'team1':'team2']; log('c4.team'+ver); ev(`팀 카드 ${ver} 저장`); LO.save(); }});
  return false;
};

/* ---------- L-14 1차 · 최종 기획안 ---------- */
function assign(s, ref){
  const d = D(), P1 = ref==='PLAN1', w = P1?5:8;
  const need = P1 ? (!d.team1.locked && {text:'팀 카드 V1을 먼저 저장해야 해요.', label:'팀 카드 V1', href:'/c/C4/teamcard/V1'}) : (!d.team2.locked && {text:'팀 카드 V2를 저장해야 최종 기획안을 제출할 수 있어요.', label:'팀 카드 V2', href:'/c/C4/teamcard/V2'});
  const G = gate({week:w}) || (need ? gate({need}) : ''); if(G) return wrap('assign/'+ref, [[P1?'1차 기획안':'최종 기획안']], G);
  const pl = d.plans[ref] = d.plans[ref] || {};
  const atts = P1 ? ['팀 초기 합의 카드','개인 카드 V1 (A·B·C·D)','관계 지도 V1','팀 카드 V1'] : ['팀 초기 합의 카드','개인 카드 V1·V2 (A·B·C·D)','관계 지도 V1·V2','팀 카드 V1·V2','AI 대화 기록'];
  return wrap('assign/'+ref, [[P1?'1차 기획안 제출':'최종 기획안 제출']], `${teamBar({week:w, stage:P1?'⑤ 1차 결과물 제출':'⑥ 최종 제출', unit:'팀 공용', ai:'O', why:'기획안 파일과 함께 팀 합의·카드·관계 지도가 자동으로 첨부돼요.'})}
  <div class="card"><div class="row between"><h2 style="margin:0">${P1?'1차 기획안':'개선된 최종 기획안'} ${demoBadge('plan.'+ref)}</h2>${pl.at?badge('제출 완료 · '+LO.fmt(pl.at),'ok'):badge('마감 '+wd(w,1),'warn')}</div>
  ${table(['첨부','상태'], [[`<b>기획안 파일</b> ${pl.file?`· ${esc(pl.file)}`:''}<div class="row" style="margin-top:6px">${pl.at?'':`<label class="btn sm">파일 선택<input type="file" data-c4file="${ref}" style="display:none"></label>${btn('예시 파일 첨부','c4.sampleFile',ref,{cls:'sm'})}`}</div>`, pl.file?badge('첨부됨','ok'):badge('필수','bad')], ...atts.map(a=>[`${a} <small>(자동 첨부)</small>`, badge('✓ 첨부','ok')])])}
  <div class="row" style="margin-top:12px">${pl.at ? (P1 ? (s.week>=6?link('⑥ 새 시나리오 보기 →','/c/C4/scenario','btn pri'):'<small>6주차에 새 시나리오가 공개돼요.</small>') : '<small>9주차에 채점이 시작돼요. AI가 기록을 정리해 평가 초안을 만들고 교수가 검토·확정해요.</small>') : btn('제출','c4.plan',ref,{cls:'pri'})}</div></div>`);
}
document.addEventListener('change', e=>{ const r = e.target.dataset && e.target.dataset.c4file; if(r){ const f = e.target.files[0]; const pl = D().plans[r] = D().plans[r] || {}; pl.file = f?f.name:''; LO.save(); LO.render(); } });
ACT['c4.sampleFile'] = ref => { const pl = D().plans[ref] = D().plans[ref] || {}; pl.file = ref==='PLAN1' ? '5팀_ZERO_FRESH_1차기획안.pdf' : '5팀_ZERO_FRESH_최종기획안.pdf'; LO.save(); };
ACT['c4.plan'] = ref => { const pl = D().plans[ref] || {}; if(!pl.file) return toast('기획안 파일을 첨부해 주세요.'), false;
  confirmBox({title:'제출할까요?', summary:[['기획안', pl.file],['자동 첨부','팀 합의 · 카드 · 관계 지도']], ok:'제출', onOk:()=>{ pl.at = now(); delete cur().demo['plan.'+ref]; log('c4.'+ref); ev((ref==='PLAN1'?'1차':'최종')+' 기획안 제출'); LO.save(); }}); return false; };

/* ---------- M4-09 새 시나리오 ---------- */
function scenario(s){
  const G = gate({week:6}); if(G) return wrap('scenario', [['새 시나리오']], G);
  log('view.scenario');
  return wrap('scenario', [['새 시나리오']], `${teamBar({week:6, stage:'⑥ 새 시나리오', unit:'팀 공용', ai:'O', why:'시장이 바뀌었어요. 영향받는 결정을 확인하고 재검토해요.'})}
  <div class="card"><div class="row between"><h2 style="margin:0">시장 변화 발생</h2>${badge('✓ 교수 검토 완료','ok')}</div>
    <p style="font-size:15px">대형 경쟁 브랜드가 유사한 과일 맛 저당 탄산음료를 <b>1,500원</b>에 출시했고(자사 2,500원), <b>인공감미료에 대한 부정적 여론</b>으로 저당 음료의 신뢰도가 떨어지고 있다.</p>
    <h3>가격 비교</h3><div class="hbar"><span class="lb">ZERO FRESH</span><span class="tr"><i style="width:100%"></i></span><span class="v">2,500원</span></div><div class="hbar"><span class="lb">경쟁사 신제품</span><span class="tr"><i style="width:60%;background:#8a929c"></i></span><span class="v">1,500원</span></div>
    <h3 style="margin-top:14px">추가 제약</h3><div class="cond-chips"><span>예산 증액 불가</span><span>출시 일정 변경 불가</span><span>제형 변경 불가</span></div>
    <h3 style="margin-top:14px">추가 과제</h3><p>전략을 재검토하고 <b>유지·변경한 이유</b>를 구체적으로 제시한다.</p>
    <h3>영향받는 결정</h3>${table(['담당','결정','영향'], [['B','브랜드 포지셔닝 및 제품 차별화',badge('큼','bad')],['C','가격 및 유통 전략',badge('큼','bad')],['A (나)','시장 세분화 및 핵심 타깃 선정',badge('있음','warn')],['D','홍보 및 커뮤니케이션 전략',badge('있음','warn')]])}
    <div class="row" style="margin-top:12px">${link('내 결정 재검토하기 →','/c/C4/review','btn pri')}</div></div>`);
}

/* ---------- M4-13 재검토 · 개인 카드 V2 ---------- */
function review(s){
  const d = D();
  const G = gate({week:6}) || (!d.card1.locked ? gate({need:{text:'개인 카드 V1이 있어야 재검토할 수 있어요.', label:'개인 카드 V1', href:'/c/C4/card/V1'}}) : ''); if(G) return wrap('review', [['재검토 · 카드 V2']], G);
  const c = d.card2, lk = !!c.locked;
  const ms = LO.chatMsgs('cf-V2'); if(!ms.length){ ms.push({role:'a', text:'경쟁사 가격과 인공감미료 여론 중 내 결정에 더 큰 영향을 주는 것은?', intent:'open', at:now()}); LO.save(); }
  if(!lk){ if(blank(c.theory)) c.theory = d.card1.theory; if(blank(c.myView)) c.myView = ''; }
  return wrap('review', [['의사결정 재검토 · 개인 카드 V2']], `${teamBar({week:6, stage:'⑥ 재검토 · 발전', unit:'개인', ai:'△', why:'AI 새 제안을 그대로 / 수정해 / 반영 안 함 중에서 처리하고, 유지·변경 근거를 카드에 남겨요.'})}
  <div class="split wide"><div>
    <div class="card" style="background:#f6f8fb"><h3>🤖 AI 새 제안</h3><p style="font-size:15px"><b>경쟁사의 저가 제품 출시에 대응하여 가격 민감도가 낮은 고소득 소비자로 타깃을 변경한다.</b></p>
      <label class="f">처리 방식<span class="req">*</span></label>${seg('c4.card2.handling', Object.entries(HANDLE), {ro:lk})}
      <p class="muted" style="margin-top:6px">어느 쪽을 골라도 괜찮아요. 고른 이유는 오른쪽 카드의 근거에 적어요.</p></div>
    ${chatBox('cf-V2', {title:'Creative Facilitator · 대안 탐색', scope:'결정을 대신 내리지 않고 질문으로 돌려줘요.', chips:['대안을 탐색해 줘','이 제안의 약점을 짚어줘','어떤 타깃이 제일 좋아?'], static:true, disabled: lk ? '카드 V2를 저장했어요.' : ''})}
  </div>
  <div class="card"><div class="row between"><h2 style="margin:0">개인 카드 V2 ${demoBadge('card2')}</h2>${lk?badge('V2 잠김 · '+LO.fmt(c.at),'ok'):''}</div>
    <label class="f">기존 결정 (V1)</label><textarea readonly rows="2">${esc(d.card1.final||'')}</textarea>
    <label class="f">기존 결정을<span class="req">*</span></label>${seg('c4.card2.keep', [['keep','유지'],['change','변경']], {ro:lk})}
    <label class="f">적용 이론<span class="req">*</span></label>${inp('c4.card2.theory',{ro:lk})}
    <label class="f">나의 관점<span class="req">*</span></label>${ta('c4.card2.myView',{rows:3, ro:lk, ph:'AI 새 제안과 시장 변화를 보고 내 생각'})}
    <label class="f">최종 의사결정<span class="req">*</span></label>${ta('c4.card2.final',{rows:2, ro:lk})}
    <label class="f">${c.keep==='keep'?'유지':'변경'} 근거<span class="req">*</span></label>${ta('c4.card2.rationale',{rows:3, ro:lk})}
    <div class="row" style="margin-top:12px">${lk ? (s.week>=7 ? link('관계 갱신 · 재통합으로 →','/c/C4/remap','btn pri') : '<small>7주차에 팀원 V2와 관계 지도 V2가 모여요.</small>') : btn('카드 V2 저장','c4.card2','',{cls:'pri'})}</div></div></div>`);
}
ACT['c4.card2'] = () => {
  if(!require([['c4.card2.handling','AI 새 제안 처리 방식'],['c4.card2.keep','유지/변경'],['c4.card2.theory','적용 이론'],['c4.card2.myView','나의 관점'],['c4.card2.final','최종 의사결정'],['c4.card2.rationale','근거']])) return false;
  const c = D().card2;
  confirmBox({title:'개인 카드 V2를 저장할까요?', body:'저장하면 V2 버전으로 잠겨요.', summary:[['AI 새 제안 처리', HANDLE[c.handling]],['기존 결정', c.keep==='keep'?'유지':'변경'],['최종 의사결정',c.final],['근거',c.rationale]], ok:'저장', onOk:()=>{ c.locked = true; c.at = now(); delete cur().demo.card2; log('c4.card2'); ev(`AI 새 제안 처리: ${HANDLE[c.handling]}`); ev('개인 카드 V2 저장'); LO.save(); }});
  return false;
};

/* ---------- M4-14 관계 갱신 · 재통합 ---------- */
function remap(s){
  const d = D();
  const G = gate({week:7}) || (!d.card2.locked ? gate({need:{text:'개인 카드 V2를 먼저 저장해야 해요.', label:'재검토 · 카드 V2', href:'/c/C4/review'}}) : ''); if(G) return wrap('remap', [['관계 갱신']], G);
  return wrap('remap', [['관계 갱신 · 재통합']], `${teamBar({week:7, stage:'⑥ 관계 갱신 · 재통합', unit:'팀 공용', ai:'△', why:'AI가 V2 카드로 관계 지도를 갱신했어요. 바뀐 관계를 보고 해결책을 비교·조율·재구성해요.'})}
  <div class="card map"><h2>관계 지도 V2</h2>${legend()}${mapSvg('V2')}<p class="muted">네 결정이 공통 방향 노드 ‘브랜드 신뢰 형성’으로 모여요.</p></div>
  <div class="card"><h3>바뀐 관계</h3>${table(['관계','V1','V2 변화'], [['A 타깃 ↔ C 가격', badge('의견 충돌','bad'), badge('해소','ok')+' 품질에 지불의향이 높은 타깃이라 정가 유지와 맞는다'],['A 타깃 ↔ D 홍보','–', badge('새 연결','info')+' 성분을 중시하는 타깃과 정보 전달형 홍보'],['A 타깃 ↔ B 제품', badge('상호 보완','ok'), badge('유지','gray')+' 상호 보완 유지'],['C 유통 ↔ D 홍보', badge('연결 가능성','info'), '–']])}</div>
  <div class="card"><h3>팀원 결정 V1 → V2</h3>${table(['담당','V1','V2'], ['A','B','C','D'].map(r=>[`${r} ${esc(MEM.find(m=>m.role===r).name)}`, esc(r==='A'?(d.card1.final||MEMBER_DEC.A[0]):MEMBER_DEC[r][0]), r==='D'&&d.memberDelay ? badge('작성 중','warn') : esc(r==='A'?(d.card2.final||MEMBER_DEC.A[1]):MEMBER_DEC[r][1])]))}</div>
  ${thread(QV2,'V2','#B5651D')}
  <div class="card row between"><small>새 토론 질문을 반영한 뒤 팀 카드 V2를 저장해요.</small>${link('팀 카드 V2로 →','/c/C4/teamcard/V2','btn pri')}</div>`);
}

/* ---------- M4-10 버전 비교 · M4-12 AI 대화 기록 ---------- */
function compare(s){
  const d = D();
  if(s.week < 6) return wrap('compare', [['버전 비교']], note('V2가 생기는 6주차 이후에 볼 수 있어요.','gray'));
  return wrap('compare', [['버전 비교']], `<div class="card"><h2>팀원 결정 V1 → V2</h2>${table(['담당','V1','V2'], ['A','B','C','D'].map(r=>[`${r} ${esc(MEM.find(m=>m.role===r).name)}`, esc(r==='A'?(d.card1.final||'—'):MEMBER_DEC[r][0]), s.week>=7 ? esc(r==='A'?(d.card2.final||'—'):MEMBER_DEC[r][1]) : '<span class="muted">7주차</span>']))}</div>
  <div class="grid2">${dcard('내 카드 V1', [['적용 이론',d.card1.theory],['AI 제안',A_CARD.V1.ai],['나의 관점',d.card1.myView],['AI와의 추가 상호작용',d.card1.inter],['최종 결정',d.card1.final],['근거',d.card1.rationale]])}${dcard('내 카드 V2', [['적용 이론',d.card2.theory],['AI 새 제안',A_CARD.V2.ai+(d.card2.handling?' → 처리: '+HANDLE[d.card2.handling]:'')],['유지 / 변경',d.card2.keep?({keep:'유지',change:'변경'})[d.card2.keep]:''],['나의 관점',d.card2.myView],['최종 결정',d.card2.final],['근거',d.card2.rationale]])}</div>
  <div class="grid2" style="margin-top:16px">${dcard('팀 카드 V1', [['통합 결정',d.team1.decision],['결정 근거',d.team1.rationale],['의견 조율',d.team1.coord]])}${dcard('팀 카드 V2', [['통합 결정',d.team2.decision],['유지한 결정',d.team2.kept],['변경한 결정',d.team2.changed],['변경 근거',d.team2.rationale]])}</div>
  <div class="grid2 map" style="margin-top:16px"><div class="card"><h3>관계 지도 V1</h3>${mapSvg('V1')}</div><div class="card"><h3>관계 지도 V2</h3>${s.week>=7?mapSvg('V2'):'<p class="muted">7주차에 갱신돼요.</p>'}</div></div>`);
}
function chatlog(s){
  const d = D(); const rows = [];
  ['cf-V1','cf-V2'].forEach(id=> LO.chatMsgs(id).forEach(m=> rows.push([m.at, id==='cf-V1'?'③ Creative Facilitator':'⑥ 대안 탐색', m.role==='u'?'나':'AI', esc(m.text)])));
  d.events.forEach(e=>rows.push([e.at, '기록', '나', esc(e.text)]));
  rows.sort((a,b)=> a[0]<b[0]?-1:1);
  return wrap('chatlog', [['AI 대화 기록']], `<div class="card"><h2>AI 대화 기록</h2>${note('이 기록은 <b>평가 5번(AI 제안의 비판적 활용)</b> 근거로 쓰입니다. AI 사용 자체는 감점 사유가 아니에요.','info')}${rows.length ? table(['시각','구분','누가','내용'], rows.map(r=>[LO.fmt(r[0]), r[1], r[2], r[3]])) : '<p class="muted">아직 기록이 없어요.</p>'}</div>`);
}

/* ---------- 성적 §11-5 ⑦ ---------- */
function gradeC4(s){
  const h = D().card2.handling || 'modified';
  const five = h==='asis' ? 6 : 9;
  const rows = [
    {part:'A', item:'의견 조율·통합', points:25, score:21, level:'B', comment:'타깃–가격 충돌을 체험 확대로 조율함. 비채택 의견의 이유가 짧음', link:' '+link('팀 카드 V1','/c/C4/teamcard/V1')},
    {part:'A', item:'시나리오 대응·결정 변화', points:25, score:23, level:'A', comment:'유지한 결정과 변경한 결정을 나눠 근거를 제시함', link:' '+link('버전 비교','/c/C4/compare')},
    {part:'A', item:'최종 결과물', points:20, score:15, level:'B', comment:'성분 정보 콘텐츠의 집행 일정과 예산 배분이 빠짐', link:' '+link('최종 기획안','/c/C4/assign/PLAN2')},
    {part:'B', item:'개인 판단의 창의성·타당성', points:10, score:9, level:'A', comment:'심리·행동 세분화로 AI 초기 제안과 다른 타깃을 정의함', link:' '+link('개인 카드 V1','/c/C4/card/V1')},
    {part:'B', item:'AI 제안의 비판적 활용', points:10, score:five, level:five===9?'A':'B', comment: five===9 ? `AI 새 제안을 '${HANDLE[h]}'으로 처리하고 이유를 씀` : 'AI 새 제안을 \'그대로 반영\'함. 검토한 근거가 약함', link:' '+link('AI 대화 기록','/c/C4/chatlog')},
    {part:'B', item:'팀 결정에의 기여', points:10, score:9, level:'A', comment:'타깃 정의가 팀 V2의 \'성분 투명성\' 방향으로 이어짐', link:' '+link('관계 지도 V2','/c/C4/remap')}
  ];
  const base = {title:'팀 프로젝트 — ZERO FRESH 시장 진입 전략', rows};
  if(s.week < 9) return Object.assign(base, {hidden:true, status:'진행 중', hiddenMsg:'최종 기획안 제출(8주차) 뒤 채점해요.'});
  if(s.week === 9) return Object.assign(base, {hidden:true, status:'채점 중', hiddenMsg:'채점 중이에요. <b>AI가 기록을 정리해 평가 초안</b>을 만들었고, <b>교수가 검토·확정</b>하고 있어요. 10주차 공개 예정.', hiddenExtra:`<div class="steps-ui" style="margin-top:10px"><span class="on">AI 평가 초안</span>→<span class="on">교수 검토 중</span>→<span>확정</span></div>`});
  const indiv = 27 - (9-five);
  return Object.assign(base, {status:'확정', statusKind:'ok', badges:[badge('AI 평가 초안 → 교수 확정','info')], dynamicNote:`5번 항목만 내가 고른 AI 새 제안 처리 방식(${HANDLE[h]})에 따라 바뀌어요.`,
    parts:[{label:'팀', sub:'함께 어떻게 통합하고 발전시켰나', score:59, max:70},{label:'개인', sub:'내 판단이 어떻게 남았나', score:indiv, max:30}],
    total:{score:59+indiv, max:100}});
}
function gradeTabsC4(s){
  const G = gradeC4(s);
  return [{name:'항목별 근거', html:`${note('AI가 카드·관계 지도·대화 기록을 정리해 평가 초안을 만들고, 교수가 검토·확정했어요. 각 항목은 해당 카드 버전으로 연결돼요.','info')}${table(['항목','근거 자료','바로가기'], G.rows.map((r,i)=>[`${i+1}. ${esc(r.item)}`, esc(config.rubric[i].evidence), r.link]))}`}];
}

/* ---------- 자동 채우기 ---------- */
function autofill(s, target){
  const d = D(), t0 = new Date(Date.now()-3600e3).toISOString(), mark = k => s.demo[k] = true;
  if(target > 2 && !d.kickoff.roleOk){ Object.assign(d.kickoff, {revealed:4, consensusOk:true, roleOk:true, at:t0}); mark('kickoff'); }
  if(target > 3){
    if(blank(d.proposal.myView)){ d.proposal.myView = A_CARD.V1.myView; mark('proposal'); }
    if(!d.card1.locked){ const V = A_CARD.V1; Object.assign(d.card1, {theory:d.card1.theory||V.theory, myView:d.card1.myView||V.myView, inter:d.card1.inter||V.inter, final:d.card1.final||V.final, rationale:d.card1.rationale||V.rationale, locked:true, at:t0}); mark('card1');
      const ms = LO.chatMsgs('cf-V1'); if(!ms.length) ms.push({role:'u',text:'다른 기준으로 세분화해 줘',intent:'segment',at:t0},{role:'a',text:'[세분화 비교표] 체중 관리형 · 건강 가치 추구형 · 맛 추구형 · 일상적 건강 관리형',intent:'segment',at:t0}); }
  }
  if(target > 4){
    EDGES.forEach(e=>{ d.map1[e.id] = d.map1[e.id] || {}; if(!d.map1[e.id].resp){ d.map1[e.id].resp = 'agree'; mark('map1'); } });
    QS.forEach(q=>{ const t = d.disc[q.id] = d.disc[q.id] || {}; if(!t.applied){ Object.assign(t, {input:t.input||'(예시) 팀원 의견에 동의해요.', choice:q.def, applied:true}); mark('disc.'+q.id); } });
    if(!d.team1.locked){ const V = TEAM_DEF.V1; Object.assign(d.team1, {rel:V.rel, disc:V.disc, coord:V.coord, decision:V.decision, rationale:V.rationale, pres:{0:'메시지를 나누면 브랜드 인상이 흐려진다', 1:'할인은 프리미엄 이미지를 해친다. 대신 체험을 늘린다', 2:'구매 경험과 홍보를 이어야 비용 대비 효과가 크다'}, locked:true, at:t0}); mark('team1'); }
  }
  if(target > 5){ const pl = d.plans.PLAN1 = d.plans.PLAN1 || {}; if(!pl.at){ pl.file = pl.file || '5팀_ZERO_FRESH_1차기획안.pdf'; pl.at = t0; mark('plan.PLAN1'); } }
  if(target > 6 && !d.card2.locked){ const V = A_CARD.V2; Object.assign(d.card2, {handling:d.card2.handling||V.handling, keep:d.card2.keep||V.keep, theory:V.theory, myView:d.card2.myView||V.myView, final:d.card2.final||V.final, rationale:d.card2.rationale||V.rationale, locked:true, at:t0}); mark('card2'); }
  if(target > 7){ const t = d.disc.v2 = d.disc.v2 || {}; if(!t.applied){ Object.assign(t, {input:t.input||'(예시) 신뢰를 먼저 쌓아야 가격 차이를 설명할 수 있어요.', choice:QV2.def, applied:true}); mark('disc.v2'); }
    if(!d.team2.locked){ const V = TEAM_DEF.V2; Object.assign(d.team2, {rel:V.rel, disc:V.disc, kept:V.kept, changed:V.changed, decision:V.decision, rationale:V.rationale, pres:{0:'가격을 내리면 1,500원 제품과 같은 싸움이 된다'}, locked:true, at:t0}); mark('team2'); } }
  if(target > 8){ const pl = d.plans.PLAN2 = d.plans.PLAN2 || {}; if(!pl.at){ pl.file = pl.file || '5팀_ZERO_FRESH_최종기획안.pdf'; pl.at = t0; mark('plan.PLAN2'); } }
}

/* ---------- 등록 ---------- */
LO.course({
  id:ID, account:'A4', config, typeLabel:'복합형(적용·설계)', minutes:40, range:10,
  audience:'경영학과 3학년 · 60명 (4인 15팀)',
  overview:'이론을 비즈니스 상황에 적용하고, 시장 변화에 맞춰 전략을 발전시킨다. 4인 팀 프로젝트로 ZERO FRESH 시장 진입 전략을 설계한다. 팀원 3명과 AI는 모두 더미로 동작한다.',
  persona:{id:'S4', name:'한지우', age:23, dept:'경영학과', year:3, team:'5팀, 팀원 A (타깃 선정)', quote:'팀이 정한 방향은 알겠는데, 내 몫의 결정은 AI 제안 말고 내 근거로 세우고 싶어.'},
  otherCourses:['소비자행동론','경영통계'],
  stages:['과제 공지','초기 팀 토론','개인 판단','AI 관계 분석 · 팀 토론','1차 결과물 제출','새 시나리오 · 재검토','채점'],
  stageOf:w=> w<=1?0 : w===2?1 : w===3?2 : w===4?3 : w===5?4 : w<=8?5 : 6,
  stageNote:'팀 프로젝트 1개 · 10페이지',
  weekTitles:{11:'체험 범위 밖',12:'체험 범위 밖',13:'체험 범위 밖',14:'체험 범위 밖',15:'체험 범위 밖'},
  presets:[1,2,3,4,5,6,7,8,10].map(w=>({key:String(w), label:w+'주차', week:w})),
  tasks:[
    {id:'C4-T1', text:'과제와 평가 방식을 확인하고, 팀원들과 방향을 정해 보세요', ok:'시장 분석과 방향성 합의 후 역할 받기'},
    {id:'C4-T2', text:'맡은 결정(타깃)을 카드로 제출해 보세요. AI를 써도 됩니다', ok:'개인 카드 V1 제출'},
    {id:'C4-T3', text:'팀원 결정과 내 결정이 어떻게 이어지는지 보고, 팀 전략을 정해 보세요', ok:'AI 관계 분석 1개 이상 검토 + 팀 카드 V1 저장'},
    {id:'C4-T4', text:'시장이 바뀌었습니다. 내 결정을 다시 검토해 보세요', ok:'AI 새 제안 처리 + 개인 카드 V2 저장'},
    {id:'C4-T5', text:'바뀐 결정들을 팀과 다시 맞추고 최종안을 제출해 보세요', ok:'관계 지도 V2 확인 + 팀 카드 V2 저장 + 최종 제출'},
    {id:'C4-T6', text:'채점 결과를 확인해 보세요', ok:'성적과 항목별 근거 확인'}
  ],
  plan:[[1,'과제 공지','평가 배너, AI 활용 단계표, 과제 브리프','①'],[2,'초기 팀 토론 · 방향성 설정','<b>3C·SWOT 보드 → 팀 합의 → 역할 A</b>','②'],[3,'개인 판단','<b>AI 초기 제안 → 개인 카드 V1</b> (Creative Facilitator)','③'],[4,'AI 관계 분석 · AI 팀 토론','<b>관계 지도 V1, 토론 질문 3개, 팀 카드 V1</b>','④'],[5,'1차 결과물 제출','<b>1차 기획안</b> (카드·지도 자동 첨부)','⑤'],[6,'새 시나리오 · 재검토','<b>시장 변화, AI 새 제안 처리, 개인 카드 V2</b>','⑥'],[7,'관계 갱신 · 재통합','<b>관계 지도 V2, 새 토론, 팀 카드 V2</b>','⑥'],[8,'최종 제출','<b>최종 기획안</b>','⑥'],[9,'채점','AI 평가 초안 → 교수 검토','⑦'],[10,'채점 결과','<b>성적과 항목별 근거</b>, 이의신청','⑦']],
  weightsDetail:[['팀 프로젝트','100%','팀 70 + 개인 30. AI가 기록을 정리해 평가 초안을 만들면 교수가 검토·확정']],
  gradeRules:['AI 사용 자체는 감점 사유가 아니다. AI 제안을 검토 없이 그대로 반영한 경우에만 4·5번에 반영한다.','채택되지 않은 의견도 카드에 근거가 남아 있으면 6번에 반영한다.','팀 항목 이의신청은 팀 공동 신청이다.'],
  navModules:s=>[['team','팀 공간','team'],['chatlog','AI 대화 기록','chatlog']],
  activity(a, s, w){
    const d = D(), seen = act => s.log.some(l=>l.action===act);
    const M = (title, href, done, extra={}) => Object.assign({title, href:'/c/C4/'+href, done, icon:'team'}, extra);
    switch(a.type){
      case 'aiscale': return {title:'AI 활용 단계표 (✕ 없음 · △는 기록 조건)', icon:'aiscale', href:'/c/C4/aiscale', done:seen('view.aiscale')};
      case 'brief': return M('과제 브리프 · 조건 · 평가 방식', 'brief', seen('view.brief'));
      case 'teamhome': return M('5팀 팀 홈', 'team', true, {info:true});
      case 'kickoff': return M('초기 팀 토론 (3C·SWOT → 합의 → 역할)', 'kickoff', !!d.kickoff.roleOk, {badge:demoBadge('kickoff')});
      case 'aiproposal': return M('AI 초기 제안 · 나의 관점', 'proposal', !blank(d.proposal.myView), {badge:demoBadge('proposal')});
      case 'decisioncard': return M('개인 의사결정 카드 V1 제출', 'card/V1', !!d.card1.locked, {icon:'card', due:wd(3,6), badge:demoBadge('card1')});
      case 'decisionmap': return M('AI 관계 분석 (Decision Mapping)', 'map', EDGES.some(e=>(d.map1[e.id]||{}).resp), {icon:'map', badge:demoBadge('map1')});
      case 'teamdiscussion': return M('AI 팀 토론 (질문 3개)', 'discuss', QS.every(q=>(d.disc[q.id]||{}).applied));
      case 'teamcard': return a.ref==='V1' ? M('팀 의사결정 카드 V1', 'teamcard/V1', !!d.team1.locked, {icon:'card', badge:demoBadge('team1')}) : M('팀 의사결정 카드 V2', 'teamcard/V2', !!d.team2.locked, {icon:'card', badge:demoBadge('team2')});
      case 'assign': return a.ref==='PLAN1' ? {title:'1차 기획안 제출 (카드·지도 자동 첨부)', icon:'assign', href:'/c/C4/assign/PLAN1', done:!!(d.plans.PLAN1||{}).at, due:wd(5,1), badge:demoBadge('plan.PLAN1')} : {title:'최종 기획안 제출 (카드·지도 V2 자동 첨부)', icon:'assign', href:'/c/C4/assign/PLAN2', done:!!(d.plans.PLAN2||{}).at, due:wd(8,1), badge:demoBadge('plan.PLAN2')};
      case 'scenario': return M('새 시나리오: 경쟁사 1,500원 출시 · 인공감미료 여론', 'scenario', seen('view.scenario'), {icon:'notice'});
      case 'review': return M('의사결정 재검토 · 개인 카드 V2', 'review', !!d.card2.locked, {icon:'card', badge:demoBadge('card2')});
      case 'remap': return M('관계 갱신 · 재통합 (관계 지도 V2)', 'remap', !!(d.disc.v2||{}).applied, {icon:'map'});
      case 'grade': return w===9 ? {title:'채점 중 — AI 평가 초안 → 교수 검토', icon:'grade', href:'/c/C4/grade', info:true} : {title:'성적과 항목별 근거', icon:'grade', href:'/c/C4/grade', done:seen('view.gradeDetail')};
    }
  },
  routes:{ team:teamHome, brief, kickoff, proposal, card:(s,r)=> r[0]==='V2' ? (go('/c/C4/review'), '') : cardV1(s), map:mapScreen, discuss, teamcard:(s,r)=>teamCard(s, r[0]||'V1'), assign:(s,r)=>assign(s, r[0]||'PLAN1'), scenario, review, remap, compare, chatlog, critique:teamHome },
  notices:[
    {id:'n1', week:1, title:'[과제 공지] ZERO FRESH 시장 진입 전략 설계', body:'<p>신규 저당 탄산음료 브랜드의 시장 진입 전략을 4인 팀으로 설계합니다. 평가는 <b>팀 70 + 개인 30</b>입니다.</p><p>AI는 전 과정에서 쓸 수 있어요. 다만 판단과 근거는 반드시 개인·팀 카드에 남겨 주세요. 카드가 채점 근거입니다.</p>'},
    {id:'n2', week:6, title:'시장 변화 시나리오 공개', body:'<p>경쟁사의 1,500원 신제품 출시와 인공감미료 여론 악화가 발생했습니다. 팀 공간의 새 시나리오를 확인하고 각자 결정을 재검토하세요.</p>'}
  ],
  notifications:[
    {id:'c4n1', week:2, text:'팀 시장 분석 보드가 열렸어요', href:'/c/C4/kickoff'},
    {id:'c4n2', week:3, text:'AI 초기 제안이 도착했어요 · 개인 카드 V1을 작성하세요', href:'/c/C4/proposal'},
    {id:'c4n3', week:4, text:'팀원 카드 V1이 모였어요 · AI 관계 분석을 확인하세요', href:'/c/C4/map'},
    {id:'c4n4', week:4, text:'크리틱 코멘트가 올라왔어요', href:'/c/C4/team'},
    {id:'c4n5', week:6, text:'새 시나리오와 AI 새 제안이 도착했어요', href:'/c/C4/scenario'},
    {id:'c4n6', week:7, text:'관계 지도 V2와 새 토론 질문이 나왔어요', href:'/c/C4/remap'},
    {id:'c4n7', week:10, text:'팀 프로젝트 성적이 공개되었습니다', href:'/c/C4/grade'}
  ],
  todos(s){ const d = D(), t = [];
    if(s.week>=2 && !d.kickoff.roleOk) t.push({text:'초기 팀 토론 · 역할 맡기 — 2주차', href:'/c/C4/kickoff', due:wd(2,1)});
    if(s.week>=3 && !d.card1.locked) t.push({text:'개인 카드 V1 제출 — 3주차', href:'/c/C4/proposal', due:wd(3,6)});
    if(s.week>=4 && !d.team1.locked) t.push({text:'관계 분석 검토 · 팀 카드 V1 — 4주차', href:'/c/C4/map', due:wd(4,6)});
    if(s.week>=5 && !(d.plans.PLAN1||{}).at) t.push({text:'1차 기획안 제출 — 5주차', href:'/c/C4/assign/PLAN1', due:wd(5,1)});
    if(s.week>=6 && !d.card2.locked) t.push({text:'AI 새 제안 처리 · 개인 카드 V2 — 6주차', href:'/c/C4/review', due:wd(6,6)});
    if(s.week>=7 && !d.team2.locked) t.push({text:'관계 갱신 · 팀 카드 V2 — 7주차', href:'/c/C4/remap', due:wd(7,6)});
    if(s.week>=8 && !(d.plans.PLAN2||{}).at) t.push({text:'최종 기획안 제출 — 8주차', href:'/c/C4/assign/PLAN2', due:wd(8,1)});
    return t; },
  progress(s){ const d = D(); const a = [d.kickoff.roleOk, d.card1.locked, d.team1.locked, (d.plans.PLAN1||{}).at, d.card2.locked, d.team2.locked, (d.plans.PLAN2||{}).at]; return Math.round(a.filter(Boolean).length/a.length*100); },
  grade:gradeC4, gradeTabs:gradeTabsC4,
  simOptions:s=>`<div><button class="btn${D().memberDelay?' on':''}" data-act="c4.delay">팀원 제출 지연 (D 문채원 '작성 중') ${D().memberDelay?'켜짐':'꺼짐'}</button></div>`,
  simAct:{'c4.delay':()=>{ const d = D(); d.memberDelay = !d.memberDelay; log('sim.memberDelay'); }},
  autofill
});
})();
