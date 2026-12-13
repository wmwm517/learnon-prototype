/* C2 발산형 · 한국 현대소설 읽기와 비평 — 명세 §9 (박재윤) */
(function(){
'use strict';
const {ACT, RESP, UI, esc, nl, g, cur, CC, inp, ta, seg, radios, chk, btn, link, badge, note, table, lockMsg, gate, confirmBox, alertBox, require, toast, go, wd, log, demoBadge, blank, chatBox, now, stepBar} = LO;
const ID = 'C2';

const config = {
  id:'C2', type:'divergent',
  info:{title:'한국 현대소설 읽기와 비평', titleEn:'Reading and Criticism of Modern Korean Fiction', code:'KL3105-01', credit:3, category:'전공선택', dept:'국어국문학과', year:3, term:'2026-2', professor:'윤하경', tas:['서지민'], schedule:'화·목 10:30–11:45', room:'인문관 304', enrolled:20, color:'#8A4B6E'},
  goals:{enduring:'해석은 정답을 찾는 일이 아니라, 원문에 근거해 나만의 관점을 세우고 반론 속에서 단단하게 만드는 일이다.', essentialQuestion:'내 해석은 어디서 출발했고, 반론을 만나 무엇이 바뀌었는가?', transfer:'처음 읽는 작품에서도 AI 없이 해석의 출발점을 세우고, AI·동료·비평가의 반론을 검증해 받아들이거나 반박할 수 있다.', knowledgeSkills:['원문 정독과 근거 찾기','시점·서술·반어 등 소설 분석 개념','해석 관점 세우기','반론 예상과 대응','비평문 쓰기']},
  aiScale:[
    {activity:'원문 읽기 · 관점 설정', level:'X', note:'관점 메모는 AI 없이 쓴다. "이 소설 주제가 뭐야?", "어떤 관점으로 쓰면 좋아?" ✕'},
    {activity:'반론 · 허점 · 놓친 대목 요청', level:'O', note:'"내 관점에 대한 가장 강한 반론은?", "내 근거에서 약한 고리는?"'},
    {activity:'AI 피드백의 원문 대조', level:'O', note:'필수. AI가 든 장면·인용이 원문에 실제로 있는지 직접 확인하고 디벨롭 로그에 표시'},
    {activity:'작품·개념 배경지식 질문', level:'O', note:'"1920년대 인력거꾼의 생활은?", "반어와 아이러니의 차이는?" (출처는 직접 확인)'},
    {activity:'결과물 문장 다듬기', level:'△', note:'내가 쓴 문장의 표현만. 주장·구성·근거를 바꾸는 요청은 ✕'},
    {activity:'관점·주장·결과물 대신 쓰기', level:'X', note:'"에세이 써 줘", "이 문단 이어서 써 줘"'},
    {activity:'구술 디펜스', level:'X', note:'교수와 1:1 대면'}
  ],
  aiScaleWhy:{title:'관점 설정은 왜 ✕인가요?', body:'이 수업의 목표는 새로운 관점을 스스로 만드는 것입니다. 그 단계를 AI가 하면 배울 것이 사라집니다. 관점을 세운 다음부터는 AI를 반론 상대로 마음껏 쓰세요.'},
  banner:'이 수업의 평가: 결과물 50 · 판단·설명 50 / 관점은 내가, 반론은 AI와 함께',
  pledge:{enabled:false},
  gradeSplit:{partA:{label:'결과물 점수', sub:'무엇을 만들었나', weight:50}, partB:{label:'판단·설명 점수', sub:'누가 판단했나', weight:50}},
  weights:[{name:'비평 에세이 1',pct:30},{name:'비평 에세이 2',pct:30},{name:'수업 참여 · 발제',pct:20},{name:'자기 점검 리포트',pct:10},{name:'출석',pct:10}],
  rubric:[
    {part:'A', item:'해석의 독창성', points:20, evidence:'결과물', A:'원문에서 출발한 자기 관점이 기존 해석과 구별됨', B:'관점은 있으나 흔한 해석에 머묾', C:'요약 수준이거나 관점이 드러나지 않음'},
    {part:'A', item:'텍스트 근거', points:15, evidence:'결과물', A:'원문의 구체적 대목으로 주장을 뒷받침하고 출처가 정확함', B:'근거는 있으나 일반론이 섞이거나 주장과의 연결이 약함', C:'근거가 없거나 확인되지 않는 출처를 씀'},
    {part:'A', item:'논리 구성', points:15, evidence:'결과물', A:'주장 → 근거 → 반론 대응이 유기적으로 이어짐', B:'흐름은 있으나 반론 대응이 부족함', C:'주장이 흩어져 있고 연결되지 않음'},
    {part:'B', item:'관점의 주체성', points:15, evidence:'관점 메모 · 최종본', A:'스스로 세운 관점이 최종본의 중심에 남아 있고, 바뀐 부분도 자기 판단으로 설명됨', B:'처음 관점은 있으나 최종본에서 흐려지거나 AI 피드백 쪽으로 옮겨감', C:'관점 메모가 형식적이거나 최종본이 AI 피드백을 그대로 따름'},
    {part:'B', item:'AI 피드백의 비판적 수용', points:15, evidence:'디벨롭 로그 · AI 대화 기록', A:'AI 피드백을 원문과 대조해 무엇을 받아들이고 반박했는지 이유와 함께 밝힘', B:'반영한 것은 기록했으나 이유가 막연하거나 반박이 없음', C:'피드백을 검증 없이 모두 받아들였거나 기록이 없음'},
    {part:'B', item:'구술 디펜스', points:20, evidence:'구술 기록 (과정 질문 + 내용 후속 질문)', A:'과정을 설명하고, 결과물 내용을 다른 장면·반대 입장으로 넓히는 후속 질문에도 근거를 들어 답함', B:'과정은 설명하나 내용 후속 질문에는 결과물을 되풀이하는 데 그침', C:'자기 결과물의 내용이나 디벨롭 과정을 설명하지 못함'}
  ],
  meeting:{enabled:true, name:'구술 디펜스', minutes:10, selection:'all', location:'윤하경 교수 연구실 (인문관 512)'},
  report:{enabled:true, metrics:['perspectiveRetention','acceptRebutRatio','verificationRate'], openWeek:8, beforeGrade:true},
  gradeView:{sampleLabel:true, tabs:['결과물','디벨롭 로그','AI 대화 기록','구술 디펜스'], dynamicItems:[]},
  grading:{aiDraft:false, crossCheck:true},
  appeal:{weeks:[9,10], teamItemsJoint:false},
  team:{enabled:false},
  weeks:[
    {week:1, title:'OT · 평가 제도 안내 · 소설을 읽는다는 것', activities:[{type:'syllabus',ref:'SY'},{type:'aiscale',ref:'AI'},{type:'file',ref:'W1'}]},
    {week:2, title:'시점과 서술 · 반어와 아이러니', activities:[{type:'notice',ref:'n2'},{type:'file',ref:'W2'}]},
    {week:3, title:'「운수 좋은 날」 정독', activities:[{type:'viewmemo',ref:'E1'}]},
    {week:4, title:'반론을 묻는 법 (교수 시범)', activities:[{type:'notice',ref:'n3'},{type:'aifeedback',ref:'E1'},{type:'devlog',ref:'E1'}]},
    {week:5, title:'반론 대응과 비평문 구성', activities:[{type:'devlog',ref:'E1'},{type:'notice',ref:'n4'}]},
    {week:6, title:'비평 에세이 쓰기 워크숍', activities:[{type:'essaydraft',ref:'E1'},{type:'bundle',ref:'E1'}]},
    {week:7, title:'구술 디펜스 주간', activities:[{type:'notice',ref:'n5'},{type:'meeting',ref:'DEF'}]},
    {week:8, title:'「봄·봄」 읽기 (1)', activities:[{type:'grade',ref:'G1'},{type:'report',ref:'R1'}]},
    {week:9, title:'「봄·봄」 읽기 (2)', activities:[{type:'grade',ref:'G1'}]},
    {week:10, title:'에세이 2 시작', activities:[{type:'viewmemo',ref:'E2'}]}
  ],
  sim:{presets:[1,2,3,4,6,7,8,9,10], hide:[], autofill:'S2'},
  personaId:'S2'
};

/* 원문 열람 패널: 장면 요약 + 문단 번호(passageRef). 공개 원문 전문으로 교체할 자리 */
const PASSAGE = [
  '비가 추적추적 내리는 겨울날 아침, 인력거꾼 김첨지는 앞집 마나님을 전찻길까지 태워 오랜만에 첫 삯을 받는다.',
  '곧이어 양복 차림의 손님을 학교까지 태우며 또 벌이를 한다. 열흘 넘게 돈 구경을 못 하던 그에게는 드문 행운이다.',
  '김첨지는 집에서 앓아누운 아내를 떠올린다. 아내는 한 달 넘게 기침을 하며 누워 있었고, 그는 약 한 첩 쓰지 않았다.',
  '아침에 집을 나설 때 아내는 오늘은 나가지 말라고, 일찍 들어오라고 그를 붙잡았다. 김첨지는 욕을 하며 뿌리치고 나왔다. 아내는 설렁탕이 먹고 싶다고 했다.',
  '학생 손님을 정거장까지 태우며 큰돈을 번다. 그런데 돈을 벌수록, 집이 가까워질수록 그의 마음은 오히려 무거워지고 불길한 생각이 커진다.',
  '정거장 근처를 서성이며 손님을 더 잡으려 하고, 집에 가는 시간을 자꾸 미룬다.',
  '돌아오는 길에 친구 치삼이를 만나 선술집으로 들어간다.',
  '선술집에서 김첨지는 술을 거푸 마시며 번 돈을 자랑하고 떠든다. 그러다 아내가 죽었다고 울부짖고는, 곧 농담이었다며 웃어 넘긴다.',
  '취한 김첨지는 아내에게 줄 설렁탕을 사 들고 집으로 향한다.',
  '집 안은 이상할 만큼 조용하다. 그는 일부러 큰소리로 아내를 꾸짖으며 방에 들어선다.',
  '아내는 대답이 없고, 아기는 빈 젖을 빨며 울고 있다. 아내는 이미 숨을 거둔 뒤다.',
  '김첨지는 아내의 얼굴에 얼굴을 비비며, 설렁탕을 사 왔는데 왜 먹지 못하느냐고 울부짖는다. 그날의 ‘운수’가 마지막 말에 겹쳐진다.'
];
const RESPONSES = {
  rebut:['제목의 \'운수 좋은\'을 반어로 읽는 것은 이 작품의 가장 흔한 해석입니다. 당신의 관점이 그 통설과 어떻게 다른지 분명하지 않으면 독창성이 약해 보일 수 있어요.','김첨지의 행동을 개인의 심리로만 설명하면, 당대 도시 하층민의 경제적 처지라는 사회적 읽기와 부딪힙니다. 이 반론에 어떻게 답할지 생각해 보세요.'],
  gap:['\'불안을 덮으려고 술을 마신다\'는 주장의 근거가 선술집 장면 하나뿐입니다. 귀갓길을 미루는 다른 장면들도 근거로 쓸 수 있을지 확인해 보세요.','아내에 대한 욕설과 애정이 동시에 나타난다고 썼지만, 둘이 어떻게 연결되는지는 설명하지 않았어요.'],
  missed:['작품 중반부, 손님을 태우고 돈을 벌수록 오히려 집에 가기 싫어지는 김첨지의 마음이 서술되는 부분을 다뤄 보세요.','선술집에서 김첨지가 아내가 죽었다고 말했다가 곧 농담이라며 웃어 넘기는 대목도 \'주문\' 해석과 연결해 볼 수 있어요.'],
  background:['1920년대 경성의 인력거꾼은 하루 벌이에 생계가 달린 도시 하층 노동자였습니다. 출처는 강의자료에서 확인해 보세요.','반어는 말과 뜻이 반대인 표현, 아이러니는 상황이나 결과가 기대와 어긋나는 구조를 넓게 가리킵니다. 출처는 강의자료에서 확인해 보세요.']
};
const INTENT = {rebut:'반론', gap:'허점', missed:'놓친 대목', background:'배경', polish:'다듬기', ghostwrite:'대행 요청(거절)', perspective:'관점 요청(거절)', praise:'지지 요청', other:'기타'};
const CHIPS = ['가장 강한 반론은?','내 근거의 허점은?','내가 놓친 대목은?'];

function E(k){ const s = cur(); return s.d[k] = s.d[k] || {memo:{claims:[{},{},{}]}, devlog:[], draft:{title:'', body:'', polish:[]}, ri:{}}; }
const memoDone = k => !!E(k).memo.submittedAt;
const unlocked = () => memoDone('e1') || cur().d.c2unlock;
function wsHeader(k, tab){
  const tabs = k==='e1' ? [['memo','① 관점 메모'],['chat','② AI 피드백'],['log','③ 디벨롭 로그'],['draft','④ 결과물 작성'],['submit','⑤ 제출 묶음']] : [['memo','관점 메모 (에세이 2)']];
  return `<div class="modhdr"><div><b>에세이 작업 공간</b> · ${k==='e1'?'에세이 1 「운수 좋은 날」':'에세이 2 「봄·봄」'}</div>${link('← 강좌 홈으로 돌아가기','/c/C2')}</div>
  <div class="tabs">${tabs.map(([t,l])=>`<a class="btn sm${t===tab?' pri':''}" style="margin-right:4px" href="#/c/C2/essay/${k.toUpperCase()}/${t}">${l}</a>`).join('')}</div>`;
}
function passagePanel(){ return `<details class="card" open><summary><b>원문 열람 — 「운수 좋은 날」</b> <small>문단 번호로 근거 대목을 가리키세요</small></summary><p class="muted" style="margin-top:8px">체험용 장면 요약이에요. 실제 수업에서는 저작권이 끝난 공개 원문 전문이 이 자리에 들어갑니다.</p><div class="passage" data-keep-scroll="passage">${PASSAGE.map((p,i)=>`<p><span class="pn">¶${i+1}</span>${esc(p)}</p>`).join('')}</div></details>`; }

/* ---------- M2-01 관점 메모 ---------- */
function memoScreen(s, k){
  const wk = k==='e1' ? 3 : 10;
  const G = gate({week:wk}); if(G) return {full:true, html:wsHeader(k,'memo')+G};
  const m = E(k).memo, done = !!m.submittedAt, p = `${k}.memo`;
  const side = k==='e2' ? e2Side(s) : passagePanel();
  return {full:true, html:`${wsHeader(k,'memo')}${stepBar({week:wk, stage:k==='e1'?'② 관점 설정':'⑦ → ② 다음 과제 관점 메모', unit:'개인', ai:'X', why:'관점은 AI 없이 내가 먼저 세워요. 이 메모는 채점하지 않고, 최종본과 비교하는 출발점 기록으로만 써요.'})}
  <div class="split wide"><div class="card"><div class="row between"><h2 style="margin:0">관점 메모 ${demoBadge(k+'.memo')}</h2>${done?badge('제출 완료 · '+LO.fmt(m.submittedAt)+(m.late?' · 지각 제출':''),'ok'):badge(`마감 ${wd(wk,3)}`,'warn')}</div>
    ${done ? note(`${lockMsg} 제출한 관점 메모는 수정할 수 없어요. ${k==='e1'?link('AI 피드백 받으러 가기 →','/c/C2/essay/E1/chat','btn sm pri'):''}`,'gray') : ''}
    <label class="f">① 내 해석 관점 한 문장<span class="req">*</span></label>${ta(p+'.perspective',{rows:2, ro:done, paste:200, ph:'예: 제목의 ‘운수 좋은’은 …'})}
    <label class="f">② 핵심 주장과 근거가 되는 원문 대목<span class="req">*</span><span class="hint">최대 3개, 대목 위치(¶번호)를 함께</span></label>
    ${[0,1,2].map(i=>`<div class="row" style="flex-wrap:nowrap;margin-bottom:6px"><div style="flex:1">${inp(`${p}.claims.${i}.text`,{ro:done, paste:200, ph:i===0?'근거 대목 1 (필수)':'근거 대목 '+(i+1)+' (선택)'})}</div><div style="width:90px">${inp(`${p}.claims.${i}.ref`,{ro:done, ph:'¶4'})}</div></div>`).join('')}
    <label class="f">③ 아직 확신이 없는 점 <span class="hint">선택</span></label>${ta(p+'.uncertain',{rows:2, ro:done, paste:200})}
    <div class="count">전체 ${memoLen(m)}자 · 권장 300~600자</div>
    ${done ? '' : `<div class="row" style="margin-top:12px">${btn('관점 메모 제출','c2.memoSubmit',k,{cls:'pri'})}<small>초안은 입력하는 대로 저장돼요.</small></div>`}
  </div><div>${side}</div></div>`};
}
function memoLen(m){ return [m.perspective, ...(m.claims||[]).map(c=>c&&c.text), m.uncertain].filter(Boolean).join('').length; }
ACT['c2.memoSubmit'] = k => {
  const p = `${k}.memo`;
  if(!require([[p+'.perspective','① 관점'],[p+'.claims.0.text','② 근거 대목 1']])) return false;
  const m = E(k).memo;
  confirmBox({title:'관점 메모를 제출할까요?', body:'<b>제출하면 수정할 수 없어요.</b> 이 메모는 채점하지 않고, 나중에 최종본과 비교하는 출발점으로만 씁니다.', summary:[['① 관점', m.perspective], ['② 근거 대목', m.claims.filter(c=>c&&c.text).map(c=>`${c.text}${c.ref?' ('+c.ref+')':''}`).join('\n')], ['③ 확신 없는 점', m.uncertain]], ok:'제출', onOk:()=>{
    m.submittedAt = now(); m.late = cur().week > (k==='e1'?3:10); delete cur().demo[k+'.memo']; log('memo.submit'); LO.save();
    if(k==='e1') alertBox('관점 메모를 제출했어요', '<p>AI 피드백 채팅이 열렸어요. 이제 내 관점에 대한 반론과 허점을 AI에게 물어볼 수 있어요.</p><p>'+link('AI 피드백으로 →','/c/C2/essay/E1/chat','btn pri')+'</p>');
  }}); return false;
};
function e2Side(s){
  const R = s.d.report || {};
  return `<div class="card"><h3>지난 에세이에서 가져온 것</h3>
  <h4>에세이 1 루브릭 코멘트</h4><ul>${GRADE_ROWS.filter(r=>r.level!=='A').map(r=>`<li><b>${esc(r.item)}</b> (${r.level}) — ${esc(r.comment)}</li>`).join('')}</ul>
  <h4>구술 디펜스 질문 카드</h4><ul>${DEFENSE.map(q=>`<li>${esc(q.q)} <small>— ${esc(q.c)}</small></li>`).join('')}</ul>
  <h4>내가 예상했던 약점</h4>${(R.weak||[]).filter(w=>w&&w.item!=='' && w.item!=null).length ? `<ul>${R.weak.filter(w=>w&&w.item!=null&&w.item!=='').map(w=>`<li>${esc(config.rubric[w.item]?.item||'')} — ${esc(w.note||'')}</li>`).join('')}</ul>` : '<p class="muted">리포트에 적은 약점이 없어요.</p>'}</div>`;
}

/* ---------- M2-02 AI 피드백 채팅 ---------- */
RESP['fb-'] = function(text, id){
  const k = id.slice(3).toLowerCase(), e = E(k), t = text.replace(/\s/g,'');
  const pick = intent => { const i = e.ri[intent] || 0; e.ri[intent] = (i+1) % 2; return RESPONSES[intent][i]; };
  const toLog = intent => [{label:'디벨롭 로그에 추가', act:'c2.toLog', arg:`${k}|${intent}|${chatLen(id)}`}];
  if(/써줘|써 줘|대신|이어서|완성해|에세이만들어|만들어줘/.test(t)) return {text:'이 수업에서는 에세이를 대신 쓸 수 없어요 (AI 활용 단계표: 대신 쓰기 ✕). 대신 지금 관점에 반론을 던져 볼까요?', intent:'ghostwrite', delay:[800,1500]};
  if(/어떤관점|주제가뭐|해석추천|뭐라고쓰지|좋은관점|관점추천|더좋은관점/.test(t)) return {text:'관점은 직접 세우는 단계예요 (관점 설정 ✕). 이미 낸 관점 메모를 바탕으로 어디가 약한지 짚어 드릴게요.', intent:'perspective', acts:[{label:'내 근거의 허점은?', act:'chat.chip', arg:`${id}|내 근거의 허점은?`}], delay:[800,1500]};
  if(/반론|반대|비판|다르게보면|반박/.test(t)) return {text:pick('rebut'), intent:'rebut', acts:toLog('rebut'), delay:[800,1500]};
  if(/허점|약한|부족|빈틈|문제점/.test(t)) return {text:pick('gap'), intent:'gap', acts:toLog('gap'), delay:[800,1500]};
  if(/놓친|빠진|다른장면|더볼/.test(t)) return {text:pick('missed'), intent:'missed', acts:toLog('missed'), delay:[800,1500]};
  if(/괜찮아|좋아\?|맞지|잘썼어|좋아|괜찮/.test(t)) return {text:'좋다/나쁘다 대신 가장 약한 지점을 하나 짚을게요.\n\n'+pick('gap'), intent:'praise', acts:toLog('gap'), delay:[800,1500]};
  if(/뭐야|언제|시대|배경|뜻|차이/.test(t)) return {text:pick('background'), intent:'background', acts:toLog('background'), delay:[800,1500]};
  return {text:"'가장 강한 반론은?', '내 근거의 허점은?', '내가 놓친 대목은?'처럼 물어보세요.", intent:'other', delay:[800,1500]};
};
const chatLen = id => LO.chatMsgs(id).length; // 응답이 들어갈 인덱스
ACT['c2.toLog'] = arg => {
  const [k, intent, idx] = arg.split('|'); const e = E(k); const msg = LO.chatMsgs('fb-'+k.toUpperCase())[Number(idx)];
  if(!msg) return;
  if(e.devlog.some(r=>r.ref===Number(idx))) return toast('이미 디벨롭 로그에 추가한 응답이에요.'), false;
  e.devlog.push({source:'AI', ref:Number(idx), kind:INTENT[intent], feedback:msg.text.replace(/^좋다\/나쁘다.*\n\n/,''), myView:'', verdict:'', reason:'', verified:false, passage:''});
  log('devlog.add'); LO.save(); toast('디벨롭 로그에 새 행을 만들었어요.');
};
function chatScreen(s){
  const G = gate({week:4}); if(G) return {full:true, html:wsHeader('e1','chat')+G};
  const m = E('e1').memo;
  const open = unlocked();
  return {full:true, html:`${wsHeader('e1','chat')}${stepBar({week:4, stage:'③ AI 피드백', unit:'개인', ai:'O', why:'관점 메모를 AI에게 보여 주고 반론·허점·놓친 대목을 받아, 원문과 대조해 디벨롭 로그에 남겨요.'})}
  <div class="split"><div>
    <div class="card"><h3>내 관점 메모 <small>(자동 첨부)</small></h3>${m.submittedAt ? `<dl class="summary"><dt>관점</dt><dd>${esc(m.perspective)}</dd><dt>근거 대목</dt><dd>${esc(m.claims.filter(c=>c&&c.text).map(c=>`${c.text}${c.ref?' ('+c.ref+')':''}`).join('\n'))}</dd><dt>확신 없는 점</dt><dd>${esc(m.uncertain)}</dd></dl>` : note(`${lockMsg} 관점 메모를 먼저 제출하면 AI 피드백이 열려요. ${link('관점 메모 쓰기','/c/C2/essay/E1/memo')}`,'gray')}</div>
    <div class="card"><h3>디벨롭 로그 <small>${E('e1').devlog.length}행</small></h3><p class="muted">AI 응답 아래 ‘디벨롭 로그에 추가’를 누르면 새 행이 생겨요. 반영·반박과 이유는 ${link('디벨롭 로그','/c/C2/essay/E1/log')}에서 적어요.</p>${E('e1').devlog.length ? table(['#','출처','AI 피드백','판정'], E('e1').devlog.map((r,i)=>[i+1, r.source, esc(r.feedback.slice(0,60))+'…', r.verdict?esc(VERD[r.verdict]):badge('미작성','warn')])) : ''}</div>
    ${passagePanel()}
  </div><div>${chatBox('fb-E1', {title:'AI 피드백', scope:'이 AI는 내 관점에 반론과 허점을 짚어 주는 상대예요. 관점을 정하거나 대신 써 주지 않아요 (✕)', chips:CHIPS, intro:'관점 메모가 첨부되어 있어요. 반론을 요청해 보세요.', disabled: open ? '' : '🔒 관점 메모를 먼저 제출하면 열려요.'})}</div></div>`};
}

/* ---------- M2-03 디벨롭 로그 ---------- */
const VERD = {accept:'반영', partial:'부분 반영', rebut:'반박'};
function devlogScreen(s){
  const G = gate({week:4}); if(G) return {full:true, html:wsHeader('e1','log')+G};
  const e = E('e1'), rows = e.devlog, locked = !!(e.bundle && s.week > 6);
  const mid = s.week === 5 ? (rows.length===0 ? '아직 기록이 없어요.' : !rows.some(r=>r.verdict==='rebut') ? '반박한 피드백이 없어요. 모두 맞았나요?' : !rows.some(r=>r.verified) ? 'AI가 든 대목을 원문에서 확인해 보세요.' : '') : '';
  return {full:true, html:`${wsHeader('e1','log')}${stepBar({week:Math.max(4,Math.min(5,s.week)), stage:'③ AI 피드백 → 디벨롭 로그', unit:'개인', ai:'O', why:'무엇을 받아들이고 반박했는지 내 말로 이유를 남겨요. 제출에는 최소 3행이 필요해요.'})}
  ${mid ? note(`<b>조교 중간 점검</b> — ${mid}`,'warn') : ''}
  <div class="card"><div class="row between"><h2 style="margin:0">디벨롭 로그 ${demoBadge('e1.devlog')}</h2><div class="row">${locked?'':btn('+ 직접 행 추가','c2.addRow','',{cls:'sm'})}${link('AI 피드백으로','/c/C2/essay/E1/chat','btn sm')}</div></div>
  <p class="muted">열: 내 관점(해당 부분) / AI 피드백(수정 불가) / 반영·반박과 이유. 판정은 기본값이 없고 필수예요.</p>
  ${rows.length ? `<div class="scroll"><table class="devlog"><thead><tr><th style="width:32px">#</th><th style="width:22%">내 관점</th><th style="width:28%">피드백</th><th>반영·반박과 이유</th></tr></thead><tbody>${rows.map((r,i)=>{
    const copy = r.reason && r.feedback && r.reason.trim().length>10 && r.feedback.includes(r.reason.trim().slice(0,20));
    const incomplete = !r.verdict || blank(r.reason);
    return `<tr class="${incomplete?'warnrow':''}"><td>${i+1}</td><td>${ta(`e1.devlog.${i}.myView`,{rows:3, ro:locked, ph:'내 관점의 해당 부분'})}</td>
    <td><small>${r.source==='AI'?badge('AI · '+esc(r.kind||''),'info'):''}</small>${r.source==='AI' ? `<div style="font-size:13px;margin-top:4px">${esc(r.feedback)}</div>` : `<div style="margin:4px 0">${LO.seg(`e1.devlog.${i}.source`, ['교수','동료','스스로'], {ro:locked, rr:false})}</div>${ta(`e1.devlog.${i}.feedback`,{rows:2, ro:locked, ph:'받은 지적이나 떠올린 반론'})}`}</td>
    <td><div style="margin-bottom:6px">${LO.seg(`e1.devlog.${i}.verdict`, [['accept','반영'],['partial','부분 반영'],['rebut','반박']], {ro:locked})}</div>${ta(`e1.devlog.${i}.reason`,{rows:3, ro:locked, ph:'왜 받아들였는지 / 왜 반박하는지 내 말로', rr:true})}
      ${copy?'<div class="note warn" style="margin:4px 0">내 말로 이유를 적어 보세요.</div>':''}
      <div class="row" style="margin-top:6px">${chk(`e1.devlog.${i}.verified`, '원문에서 직접 확인함', {ro:locked})}${r.verified?`<span style="width:110px">${inp(`e1.devlog.${i}.passage`,{ro:locked, ph:'확인한 대목 ¶'})}</span>`:''}</div></td></tr>`; }).join('')}</tbody></table></div>`
    : '<p class="muted">아직 행이 없어요. AI 피드백 채팅에서 응답을 보내거나 직접 행을 추가하세요.</p>'}
  <div class="row between" style="margin-top:12px"><small>작성 완료 ${rows.filter(r=>r.verdict && !blank(r.reason)).length} / ${rows.length}행 · 원문 확인 ${rows.filter(r=>r.verified).length}행</small>${link('결과물 작성으로 →','/c/C2/essay/E1/draft','btn pri'+(s.week<6?' dis':''))}</div></div>
  ${passagePanel()}`};
}
ACT['c2.addRow'] = () => { E('e1').devlog.push({source:'스스로', feedback:'', myView:'', verdict:'', reason:'', verified:false, passage:''}); log('devlog.addManual'); LO.save(); };

/* ---------- M2-04 결과물 작성 ---------- */
function draftScreen(s){
  const G = gate({week:6}) || (!memoDone('e1') ? gate({need:{text:'관점 메모를 먼저 제출해야 결과물을 쓸 수 있어요.', label:'관점 메모', href:'/c/C2/essay/E1/memo'}}) : ''); if(G) return {full:true, html:wsHeader('e1','draft')+G};
  const e = E('e1'), d = e.draft, locked = !!(e.bundle && s.week > 6);
  const P_ = UI.polish;
  return {full:true, html:`${wsHeader('e1','draft')}${stepBar({week:6, stage:'④ 디벨롭 · 제출', unit:'개인', ai:'△', why:'결과물은 직접 씁니다. 문장 다듬기만 △ — 내가 쓴 문장의 표현만 바꿀 수 있고, 사용 이력은 AI 대화 기록에 저장돼요.'})}
  <div class="split"><div class="card"><div class="row between"><h2 style="margin:0">결과물 작성 ${demoBadge('e1.draft')}</h2><small>권장 2,000~3,000자</small></div>
    <label class="f">제목</label>${inp('e1.draft.title',{ro:locked, ph:'에세이 제목'})}
    <label class="f">본문 <span class="hint">문단은 빈 줄로 나눠요. 인용은 줄 앞에 &gt; 를 붙여요.</span></label>${ta('e1.draft.body',{rows:18, ro:locked, id:'draftBody', count:'2,000~3,000자'})}
    <div class="card tight" style="margin-top:12px;background:#fbf8fc"><div class="row between"><b>${LO.AIICON['△']} 표현 다듬기</b><small>본문에서 다듬을 문장을 드래그해 선택한 뒤 눌러요 (300자 이내)</small></div>
      <div class="row" style="margin-top:8px;flex-wrap:nowrap"><div style="flex:1">${inp('e1.polishReq',{ph:'요청 (선택) 예: 더 자연스럽게'})}</div>${btn('선택한 문장 다듬기','c2.polish','',{dis:locked})}</div>
      ${P_ && P_.typing ? '<p class="typing">입력 중…</p>' : ''}
      ${P_ && P_.res ? `<div class="note ${P_.refuse?'warn':'info'}" style="margin-top:8px">${P_.refuse ? esc(P_.res) : `<small>선택한 문장</small><div>${esc(P_.sel)}</div><small>다듬은 제안</small><div><b>${esc(P_.res)}</b></div><div class="row" style="margin-top:6px">${btn('적용','c2.polishApply','1',{cls:'sm pri'})}${btn('적용 안 함','c2.polishApply','0',{cls:'sm'})}</div>`}</div>` : ''}
      ${d.polish && d.polish.length ? `<small>다듬기 사용 ${d.polish.length}회 (AI 대화 기록에 저장됨)</small>`:''}
    </div>
  </div>
  <div><div class="card"><h3>내 관점 메모 <small>읽기 전용</small></h3><p>${esc(e.memo.perspective||'—')}</p></div>
    <div class="card"><h3>디벨롭 로그 요약</h3>${e.devlog.length ? `<ul style="padding-left:18px">${e.devlog.map(r=>`<li><b>${esc(VERD[r.verdict]||'미판정')}</b> · ${esc((r.feedback||'').slice(0,40))}…</li>`).join('')}</ul>` : '<p class="muted">행이 없어요.</p>'}</div>
    <div class="row">${link('제출 묶음으로 →','/c/C2/essay/E1/submit','btn pri')}</div></div></div>`};
}
ACT['c2.polish'] = () => {
  const el = document.getElementById('draftBody'); const sel = el ? el.value.slice(el.selectionStart, el.selectionEnd).trim() : '';
  if(!sel) return toast('다듬을 문장을 본문에서 드래그해 선택해 주세요.'), false;
  if(sel.length > 300) return toast('한 문단씩 요청해 주세요. (300자 이내)'), false;
  const req = g('e1.polishReq') || '';
  UI.polish = {typing:true, sel, start:el.selectionStart, end:el.selectionEnd};
  log('polish.request', {intent:'polish'});
  setTimeout(()=>{
    let res, refuse = false;
    if(/바꿔|주장|구성|때문으로|논지|결론|근거를/.test(req)){ res = '표현만 다듬을 수 있어요 (△). 주장을 바꾸는 건 직접 판단해서 고쳐 주세요.'; refuse = true; }
    else if(/운수/.test(sel) && /불안/.test(sel)) res = '김첨지에게 \'운수 좋은 날\'은 운이 좋다는 판단이 아니라, 불안을 덮으려고 스스로에게 거는 말이다.';
    else { res = sel.replace(/라고 볼 수 있다/g,'이다').replace(/라고 할 수 있다/g,'이다').replace(/것이라고 생각한다/g,'것이다').replace(/하는 것은/g,'은').replace(/\s+/g,' ').trim(); if(res===sel) res = res.replace(/\.$/,'') + '.'; }
    UI.polish = Object.assign(UI.polish, {typing:false, res, refuse});
    E('e1').draft.polish.push({at:now(), selected:sel, suggestion:res, request:req, refused:refuse, accepted:null});
    LO.save(); LO.render();
  }, 800 + Math.random()*700);
};
ACT['c2.polishApply'] = v => {
  const P_ = UI.polish, d = E('e1').draft; if(!P_) return;
  const last = d.polish[d.polish.length-1]; if(last) last.accepted = v==='1';
  if(v==='1'){ const b = d.body || ''; const i = b.indexOf(P_.sel); if(i>=0) d.body = b.slice(0,i) + P_.res + b.slice(i+P_.sel.length); }
  UI.polish = null; log('polish.'+(v==='1'?'accept':'reject')); LO.save();
};

/* ---------- M2-05 제출 묶음 (L-14) ---------- */
function bundleScreen(s){
  const G = gate({week:6}); if(G) return {full:true, html:wsHeader('e1','submit')+G};
  const e = E('e1'), b = e.bundle, rows = e.devlog, okRows = rows.filter(r=>r.verdict && !blank(r.reason)).length;
  const chats = LO.chatMsgs('fb-E1'); const canEdit = s.week <= 6;
  const bodyLen = (e.draft.body||'').length;
  return {full:true, html:`${wsHeader('e1','submit')}${stepBar({week:6, stage:'④ 제출 묶음', unit:'개인', ai:'△', why:'결과물 + 디벨롭 로그 + AI 대화 기록을 한 번에 제출해요. 마감 전까지 다시 제출할 수 있어요.'})}
  <div class="card"><div class="row between"><h2 style="margin:0">에세이 1 제출 묶음 ${demoBadge('e1.bundle')}</h2>${b?badge('제출 완료 · '+LO.fmt(b.at),'ok'):badge('마감 '+wd(6,3),'warn')}</div>
  ${table(['구성','내용','상태'], [
    ['① 결과물', `${esc(e.draft.title||'(제목 없음)')} · ${bodyLen.toLocaleString()}자${g('e1.file')?` · 첨부 ${esc(g('e1.file'))}`:''}<div class="row" style="margin-top:6px">${link('결과물 작성에서 쓰기','/c/C2/essay/E1/draft','btn sm')}<label class="btn sm">파일 첨부<input type="file" data-c2file="1" style="display:none"></label></div>`, bodyLen>0||g('e1.file') ? badge('준비됨','ok') : badge('없음','bad')],
    ['② 디벨롭 로그 (자동 첨부)', `${rows.length}행 중 작성 완료 ${okRows}행 · 최소 3행`, okRows>=3 ? badge('준비됨','ok') : badge(`${3-okRows}행 더 필요`,'bad')],
    ['③ AI 대화 기록 (자동 첨부, 열람만)', `피드백 채팅 ${chats.filter(m=>m.role==='u').length}건 · 문장 다듬기 ${(e.draft.polish||[]).length}건 <details><summary>열람</summary>${chats.map(m=>`<div class="msg ${m.role}" style="max-width:100%;margin:4px 0">${esc(m.text)}</div>`).join('') || '<p class="muted">대화 없음</p>'}</details>`, badge('자동','gray')]
  ])}
  <div class="row" style="margin-top:14px">${canEdit ? btn(b?'다시 제출':'묶음 제출','c2.bundle','',{cls:'pri'}) : note(`${lockMsg} 제출 기간이 끝났어요.`,'gray')}${b && s.week>=7 ? link('구술 디펜스 예약 →','/c/C2/meeting','btn pri') : ''}</div></div>`};
}
document.addEventListener('change', e=>{ if(e.target.dataset && e.target.dataset.c2file){ const f = e.target.files[0]; LO.sset('e1.file', f?f.name:''); LO.render(); } });
ACT['c2.bundle'] = () => {
  const e = E('e1'), okRows = e.devlog.filter(r=>r.verdict && !blank(r.reason)).length;
  if(!(e.draft.body||'').trim() && !g('e1.file')) return toast('결과물을 쓰거나 파일을 첨부해 주세요.'), false;
  if(okRows < 3){ toast('디벨롭 로그는 판정과 이유를 적은 행이 최소 3행 필요해요.'); go('/c/C2/essay/E1/log'); return false; }
  confirmBox({title:'제출 묶음을 제출할까요?', summary:[['결과물', `${e.draft.title||'(제목 없음)'} · ${(e.draft.body||'').length}자`], ['디벨롭 로그', `${e.devlog.length}행`], ['AI 대화 기록', `${LO.chatMsgs('fb-E1').length}개 메시지 + 다듬기 ${(e.draft.polish||[]).length}건`]], ok:'제출', onOk:()=>{ e.bundle = {at:now(), devlog:JSON.parse(JSON.stringify(e.devlog)), draftLen:(e.draft.body||'').length}; delete cur().demo['e1.bundle']; log('bundle.submit'); LO.save(); toast('제출했어요. 7주차에 구술 디펜스를 예약하세요.'); }});
  return false;
};

/* ---------- 성적 §9-7-5 ---------- */
const GRADE_ROWS = [
  {part:'A', item:'해석의 독창성', points:20, score:16, level:'A', comment:'인물이 스스로 거는 주문이라는 구분이 통설과 갈라지는 지점을 잘 잡음'},
  {part:'A', item:'텍스트 근거', points:15, score:11, level:'B', comment:'귀갓길 서술 근거는 좋으나, 근거 장면이 결말 쪽에 몰려 있음'},
  {part:'A', item:'논리 구성', points:15, score:12, level:'B', comment:'사회적 읽기 반론에 대한 대응이 본문에서는 한 문장에 그침'},
  {part:'B', item:'관점의 주체성', points:15, score:14, level:'A', comment:'처음 관점이 최종본의 중심에 유지되고 확장됨'},
  {part:'B', item:'AI 피드백의 비판적 수용', points:15, score:9, level:'B', comment:'반박 기록과 이유는 좋음. 다만 3번 행을 원문 확인 없이 받아들임'},
  {part:'B', item:'구술 디펜스', points:20, score:13, level:'B', comment:'과정 설명은 분명함. 「봄·봄」 적용 질문에는 결과물을 되풀이하는 데 그침'}
];
const DEFENSE = [
  {t:'과정', q:'관점 메모에서 \'통설과 다른지 모르겠다\'고 했는데, 지금은 어떻게 구분하나요?', why:'관점 메모 ③ 확신 없는 점', c:'작가의 반어와 인물의 주문을 구분해 분명히 설명함'},
  {t:'과정', q:'사회적 읽기 반론은 왜 받아들이지 않았나요?', why:'디벨롭 로그 4행 반박', c:'반박 이유는 타당함. 본문에도 이 설명을 더 넣었으면 좋았음'},
  {t:'내용 후속', q:'이 \'주문\' 해석을 「봄·봄」의 화자에게 적용하면 어떻게 될까요?', why:'해석의 전이 확인', c:'결과물의 주장을 되풀이하는 데 그침. 다른 작품의 구체적 장면으로 넓히지 못함'},
  {t:'내용 후속', q:'반어 통설을 지지하는 비평가라면 당신의 해석을 어떻게 반박할까요?', why:'반론 예상 능력 확인', c:'예상 반론을 하나 제시했으나 근거 대목이 없음'}
];
const S2 = {
  memo:{perspective:'제목의 \'운수 좋은\'은 단순한 반어가 아니라, 김첨지가 불길한 예감을 누르려고 스스로 붙잡는 주문이다.', claims:[{text:'집을 나설 때 아내가 붙잡는 장면', ref:'¶4'},{text:'선술집에서 치삼이와 술을 마시는 장면', ref:'¶8'},{text:'마지막 설렁탕 장면', ref:'¶12'}], uncertain:'반어로 읽는 통설과 정말 다른 해석인지 모르겠다.'},
  devlog:[
    {source:'AI', kind:'반론', myView:'\'운수 좋은\'은 스스로 붙잡는 주문', feedback:RESPONSES.rebut[0], verdict:'accept', reason:'통설은 작가가 독자에게 거는 반어, 내 해석은 인물이 자기에게 거는 주문이라는 차이를 서론에 명시하기로 함', verified:false, passage:''},
    {source:'AI', kind:'허점', myView:'불안을 덮으려고 술을 마심', feedback:RESPONSES.gap[0], verdict:'partial', reason:'귀갓길을 미루는 서술을 근거로 추가. 다만 술 장면을 빼지는 않음. 주문이 가장 크게 드러나는 장면이라서', verified:true, passage:'¶5'},
    {source:'AI', kind:'놓친 대목', myView:'욕설 속의 애정', feedback:RESPONSES.missed[1], verdict:'accept', reason:'불안을 말로 뒤집는 \'주문\'의 근거로 추가', verified:false, passage:''},
    {source:'AI', kind:'반론', myView:'개인 심리로 읽기', feedback:RESPONSES.rebut[1], verdict:'rebut', reason:'사회적 처지를 부정하는 게 아니라, 그 처지에서 개인이 불안을 다루는 방식을 보려는 것이라 관점을 유지', verified:false, passage:''}
  ],
  draftTitle:'주문으로서의 \'운수 좋은\'',
  draftBody:'현진건의 「운수 좋은 날」은 흔히 제목과 결말이 어긋나는 반어의 작품으로 읽힌다. 이 글은 그 통설에서 한 걸음 나아가, \'운수 좋은\'이라는 말이 작가가 독자에게 던지는 반어이기 이전에 김첨지가 자기 자신에게 거는 주문이라는 점을 살핀다.\n\n김첨지가 \'운수 좋은 날\'이라고 하는 것은 그가 정말로 운이 좋다고 생각해서가 아니라 불안한 마음을 감추고 싶어서 그렇게 스스로에게 말하는 것이라고 볼 수 있다. 그는 돈을 벌수록 집에 가기를 미루고, 선술집에서 아내의 죽음을 입에 올렸다가 농담으로 덮는다.\n\n이러한 읽기는 김첨지의 처지를 사회적 조건에서 떼어 내려는 것이 아니다. 오히려 도시 하층 노동자라는 조건 속에서 한 개인이 불안을 어떻게 다루는지를 보려는 것이다.\n\n결말의 설렁탕 장면에서 주문은 깨진다. 스스로에게 걸어 온 말이 끝내 현실을 막지 못했다는 사실이 \'운수\'라는 말의 무게를 뒤집는다.'
};
function gradeC2(s){
  const base = {title:'비평 에세이 1 — 「운수 좋은 날」', rows:GRADE_ROWS};
  if(s.week < 8) return Object.assign(base, {hidden:true, status:'진행 중', hiddenMsg:'에세이 1은 6주차 제출, 7주차 구술 디펜스를 거쳐 채점해요.'});
  if(s.week === 8) return Object.assign(base, {hidden:true, status:'채점 중', hiddenMsg:'채점 중 · <b>9주차 공개 예정</b>이에요. 기다리는 동안 '+link('자기 점검 리포트','/c/C2/report')+'로 이번 에세이를 돌아보세요.'});
  return Object.assign(base, {status:'공개', statusKind:'info', badges:[badge('교차 채점 완료','ok')],
    parts:[{label:'결과물 점수', sub:'무엇을 만들었나', score:39, max:50},{label:'판단·설명 점수', sub:'누가 판단했나', score:36, max:50}],
    total:{score:75, max:100, note:'이의신청 기간(9~10주차) 종료 후 확정'}});
}
function gradeTabsC2(s){
  const e = E('e1');
  const mine = e.bundle ? `<details><summary>내 제출 내용 보기 (채점과 무관)</summary><h4>${esc(e.draft.title||'')}</h4><div style="white-space:pre-wrap">${esc(e.draft.body||'')}</div></details>` : '';
  return [
    {name:'결과물', html:`<h3>「${esc(S2.draftTitle)}」 <small>2,640자 · 4문단 · 문장 다듬기 1회</small></h3><div style="white-space:pre-wrap;background:#fafbfc;border:1px solid var(--line);border-radius:6px;padding:12px">${esc(S2.draftBody.replace('김첨지가 \'운수 좋은 날\'이라고 하는 것은 그가 정말로 운이 좋다고 생각해서가 아니라 불안한 마음을 감추고 싶어서 그렇게 스스로에게 말하는 것이라고 볼 수 있다.', '김첨지에게 \'운수 좋은 날\'은 운이 좋다는 판단이 아니라, 불안을 덮으려고 스스로에게 거는 말이다.'))}</div>${mine}`},
    {name:'디벨롭 로그', html: table(['#','내 관점','AI 피드백','판정','반영·반박과 이유','원문 확인'], S2.devlog.map((r,i)=>[i+1, esc(r.myView), `<small>${esc(r.kind)}</small> ${esc(r.feedback)}`, esc(VERD[r.verdict]), esc(r.reason), r.verified?'✓ '+esc(r.passage):'✕']))},
    {name:'AI 대화 기록', html:`<p class="muted">요청 유형: 반론 2 · 허점 1 · 놓친 대목 1 · 관점 요청(거절) 1 · 다듬기 1</p>${table(['시점','요청','유형'], [['4주차','더 좋은 관점 추천해 줘','관점 요청(거절)'],['4주차','가장 강한 반론은?','반론'],['4주차','내 근거의 허점은?','허점'],['4주차','내가 놓친 대목은?','놓친 대목'],['5주차','다르게 보면 어떤 반론이 있어?','반론'],['6주차','(문단 2 첫 문장) 표현 다듬기 → 적용','다듬기']])}`},
    {name:'구술 디펜스', html:`${note('질문 카드 초안은 AI가 보조했고, 최종 질문과 채점은 교수가 했습니다. 말하기 능숙도는 채점하지 않았습니다.','info')}${['과정','내용 후속'].map(t=>`<h4>${t} 질문</h4>${DEFENSE.filter(q=>q.t===t).map(q=>`<div class="qcard"><div class="ty">${t==='과정'?'과정 질문':'내용 후속 질문'}</div><p style="font-size:15px;margin:4px 0"><b>“${esc(q.q)}”</b></p><small>이 질문을 준비한 이유: ${esc(q.why)}</small><div class="note gray" style="margin:8px 0 0">${esc(q.c)}</div></div>`).join('')}`).join('')}<p>6번 구술 디펜스: <b>13 / 20</b> <span class="lv lv-B">B</span></p>`}
  ];
}
function gradeExtraC2(s){
  const R = s.d.report;
  const weakItems = R && R.submittedAt ? (R.weak||[]).filter(w=>w && w.item!=='' && w.item!=null) : [];
  const flagged = GRADE_ROWS.map((r,i)=>r.level!=='A'?i:null).filter(x=>x!=null);
  return `<div class="card"><h3>관점 메모 ↔ 최종본</h3><div class="grid2"><div class="note gray"><small>관점 메모 (3주차)</small><div>${esc(S2.memo.perspective)}</div></div><div class="note info"><small>최종본 핵심 문장</small><div>김첨지에게 '운수 좋은 날'은 운이 좋다는 판단이 아니라, 불안을 덮으려고 스스로에게 거는 말이다.</div></div></div></div>
  ${weakItems.length ? `<div class="card"><h3>내 예상 vs 교수 코멘트</h3>${table(['내가 예상한 약점 (8주차 리포트)','실제 코멘트','겹침'], weakItems.map(w=>{ const r = GRADE_ROWS[w.item]; return [`<b>${esc(r.item)}</b> — ${esc(w.note||'')}`, `${r.level} · ${esc(r.comment)}`, flagged.includes(Number(w.item))?badge('✓ 겹침','ok'):badge('다름','gray')]; }).concat(flagged.filter(i=>!weakItems.some(w=>Number(w.item)===i)).map(i=>[`<span class="muted">예상하지 못함</span>`, `<b>${esc(GRADE_ROWS[i].item)}</b> · ${esc(GRADE_ROWS[i].comment)}`, badge('새로 발견','warn')])))}</div>` : ''}`;
}

/* ---------- 자기 점검 리포트 §9-5-3 ---------- */
function reportC2(s){
  const M_ = s.d.meeting || {};
  if(s.week < 8) return `<div class="card"><h2>${lockMsg} 자기 점검 리포트</h2><p>8주차, 구술 디펜스를 마친 뒤 열려요. 성적이 나오기 <b>전에</b> 스스로 돌아보는 화면이에요.</p></div>`;
  if(M_.status !== 'done') return `<div class="card"><h2>${lockMsg} 자기 점검 리포트</h2><p>구술 디펜스를 마치면 열려요. ${link('구술 디펜스 예약','/c/C2/meeting')}</p></div>`;
  log('view.report');
  const R = s.d.report = s.d.report || {weak:[{},{}]}; const ro = !!R.submittedAt || s.week >= 9;
  const e = E('e1'), rows = e.devlog.length ? e.devlog : [];
  const cnt = k => rows.filter(r=>r.verdict===k).length;
  const ver = rows.filter(r=>r.verified).length, pct = rows.length ? Math.round(ver/rows.length*100) : 0;
  const intents = {}; LO.chatMsgs('fb-E1').filter(m=>m.role==='u').forEach(m=>intents[m.intent]=(intents[m.intent]||0)+1);
  if((e.draft.polish||[]).length) intents.polish = e.draft.polish.length;
  const mxI = Math.max(1, ...Object.values(intents));
  const finalKey = (e.draft.body||'').split(/\n\s*\n/)[1]?.split(/(?<=[.다])\s/)[0] || (e.draft.body||'').split(/(?<=\.)\s/)[0] || '(최종본 없음)';
  const hb = (lb, v, mx) => `<div class="hbar"><span class="lb">${lb}</span><span class="tr"><i style="width:${mx?v/mx*100:0}%"></i></span><span class="v">${v}</span></div>`;
  return `<div class="card"><div class="row between"><h2 style="margin:0">자기 점검 리포트 · 에세이 1 ${demoBadge('report')}</h2>${R.submittedAt?badge('제출 완료 · '+LO.fmt(R.submittedAt),'ok'):badge('성적 공개 전 마감','warn')}</div><p class="muted">성적이 나오기 전에 내 기록만으로 돌아봐요. 교수 판정이나 점수는 여기 없어요.</p></div>
  <div class="card"><h3>관점 유지도</h3><div class="grid2"><div class="note gray"><small>관점 메모</small><div>${esc(e.memo.perspective||'—')}</div></div><div class="note info"><small>최종본 핵심 문장</small><div>${esc(finalKey)}</div></div></div>
    <div class="row">${seg('report.keep', [['keep','유지'],['expand','확장'],['shift','이동']], {ro})}</div><label class="f">한 줄 이유</label>${inp('report.keepWhy',{ro, ph:'예: 처음 관점은 그대로 두고 근거를 넓혔다'})}</div>
  <div class="grid2">
    <div class="card"><h3>반영·반박 비율</h3>${hb('반영',cnt('accept'),rows.length)}${hb('부분 반영',cnt('partial'),rows.length)}${hb('반박',cnt('rebut'),rows.length)}${cnt('rebut')===0?note('반박 0건이면 AI 지지에 기대고 있을 수 있어요.','warn'):''}</div>
    <div class="card"><h3>원문 대조율</h3><div class="row" style="flex-wrap:nowrap"><div class="donut" style="background:conic-gradient(var(--cc) ${pct*3.6}deg,#e6e9ee 0)"><span>${ver}/${rows.length}</span></div><div>${rows.filter(r=>!r.verified).length ? `<b>원문을 확인하지 않은 행</b><ul style="padding-left:18px;margin:4px 0">${rows.map((r,i)=>r.verified?'':`<li>${i+1}행 · ${esc((r.feedback||'').slice(0,34))}…</li>`).join('')}</ul>` : '모든 행을 원문에서 확인했어요.'}</div></div></div>
  </div>
  <div class="card"><h3>AI 요청 유형</h3>${Object.keys(INTENT).filter(k=>intents[k]).map(k=>hb(INTENT[k], intents[k], mxI)).join('') || '<p class="muted">요청 기록이 없어요.</p>'}</div>
  <div class="card"><h3>내가 예상하는 약점 <small>최대 2개, 1개 이상</small></h3>${[0,1].map(i=>`<div class="grid2" style="margin-bottom:8px"><select data-bind="report.weak.${i}.item"${ro?' disabled':''}><option value="">루브릭 항목 선택</option>${config.rubric.map((r,j)=>`<option value="${j}"${String((R.weak[i]||{}).item)===String(j)?' selected':''}>${j+1}. ${esc(r.item)}</option>`).join('')}</select>${inp(`report.weak.${i}.note`,{ro, ph:'한 줄로'})}</div>`).join('')}
    ${ro ? (s.week>=9 ? note('성적이 공개되어 읽기 전용이에요. '+link('내 예상과 코멘트 비교하기 →','/c/C2/grade/detail'),'info') : '') : `<div class="row">${btn('리포트 제출','c2.report','',{cls:'pri'})}</div>`}</div>`;
}
ACT['c2.report'] = () => {
  const R = cur().d.report;
  if(!require([['report.keep','관점 유지도'],['report.keepWhy','한 줄 이유'],['report.weak.0.item','예상 약점 1']])) return false;
  confirmBox({title:'자기 점검 리포트를 제출할까요?', summary:[['관점 유지도', ({keep:'유지',expand:'확장',shift:'이동'})[R.keep]+' — '+R.keepWhy], ['예상 약점', R.weak.filter(w=>w.item!==''&&w.item!=null).map(w=>`${config.rubric[w.item].item}: ${w.note||''}`).join('\n')]], ok:'제출', onOk:()=>{ R.submittedAt = now(); delete cur().demo.report; log('report.submit'); LO.save(); toast('제출했어요. 9주차에 성적과 함께 비교해 볼 수 있어요.'); }});
  return false;
};

/* ---------- 자동 채우기 ---------- */
function autofill(s, target){
  const t0 = new Date(Date.now()-3600e3).toISOString(); const mark = k => s.demo[k] = true;
  const e = E('e1');
  if(target > 3 && !e.memo.submittedAt){ e.memo = Object.assign(JSON.parse(JSON.stringify(S2.memo)), {submittedAt:t0}); mark('e1.memo'); }
  if(target > 4){
    const ms = LO.chatMsgs('fb-E1');
    if(!ms.length){ ms.push({role:'u',text:'더 좋은 관점 추천해 줘',intent:'perspective',at:t0},{role:'a',text:'관점은 직접 세우는 단계예요 (관점 설정 ✕). 이미 낸 관점 메모를 바탕으로 어디가 약한지 짚어 드릴게요.',intent:'perspective',at:t0},{role:'u',text:'가장 강한 반론은?',intent:'rebut',at:t0},{role:'a',text:RESPONSES.rebut[0],intent:'rebut',at:t0},{role:'u',text:'내 근거의 허점은?',intent:'gap',at:t0},{role:'a',text:RESPONSES.gap[0],intent:'gap',at:t0},{role:'u',text:'내가 놓친 대목은?',intent:'missed',at:t0},{role:'a',text:RESPONSES.missed[1],intent:'missed',at:t0},{role:'u',text:'다르게 보면 어떤 반론이 있어?',intent:'rebut',at:t0},{role:'a',text:RESPONSES.rebut[1],intent:'rebut',at:t0}); }
    if(e.devlog.length < 3){ const keep = e.devlog.filter(r=>r.verdict && !blank(r.reason)); e.devlog = keep.concat(JSON.parse(JSON.stringify(S2.devlog)).slice(keep.length)); mark('e1.devlog'); }
  }
  if(target > 6){
    if(!(e.draft.body||'').trim()){ e.draft = {title:S2.draftTitle, body:S2.draftBody.replace('김첨지가 \'운수 좋은 날\'이라고 하는 것은 그가 정말로 운이 좋다고 생각해서가 아니라 불안한 마음을 감추고 싶어서 그렇게 스스로에게 말하는 것이라고 볼 수 있다.', '김첨지에게 \'운수 좋은 날\'은 운이 좋다는 판단이 아니라, 불안을 덮으려고 스스로에게 거는 말이다.'), polish:[{at:t0, selected:'김첨지가 \'운수 좋은 날\'이라고 하는 것은 …', suggestion:'김첨지에게 \'운수 좋은 날\'은 …', accepted:true}]}; mark('e1.draft'); }
    if(!e.bundle){ e.bundle = {at:t0, devlog:JSON.parse(JSON.stringify(e.devlog)), draftLen:e.draft.body.length}; mark('e1.bundle'); }
  }
  if(target > 7){ const M_ = s.d.meeting = s.d.meeting || {status:'none'}; if(M_.status!=='done'){ M_.slot = M_.slot || '7-1-900'; M_.status='done'; mark('meeting'); } }
  if(target > 8){ const R = s.d.report = s.d.report || {weak:[{},{}]}; if(!R.submittedAt){ Object.assign(R, {keep:'expand', keepWhy:'처음 관점은 그대로 두고 근거를 넓혔다', weak:[{item:'2', note:'사회적 읽기 반론 대응이 짧다'},{item:'1', note:'근거 장면이 결말에 몰려 있다'}], submittedAt:t0}); mark('report'); } }
}

/* ---------- 등록 ---------- */
LO.course({
  id:ID, account:'A2', config, typeLabel:'발산형', minutes:40, range:10,
  audience:'국어국문학과 3학년 (인문계열 타 학과 수강 가능) · 20명 소수 강의',
  overview:'1920~30년대 한국 근대 단편소설을 원문으로 정독하고, 자기 해석 관점을 세워 비평 에세이로 발전시킨다. AI는 관점을 대신 만드는 도구가 아니라 내 관점에 반론을 던지는 상대로 쓴다.',
  persona:{id:'S2', name:'한서윤', age:22, dept:'국어국문학과', year:3, quote:'고른 건 나니까 내 생각이긴 한데… 처음부터 내가 떠올린 건지는 모르겠어.'},
  otherCourses:['문학과 철학','글쓰기 세미나'],
  stages:['과제 공지','관점 설정','AI 피드백','디벨롭 · 제출','구술 디펜스','채점','피드백 · 후속 학습'],
  stageOf:w=> w<=2?0 : w===3?1 : w<=5?2 : w===6?3 : w===7?4 : w===8?5 : 6,
  stageNote:'에세이 1 진행 단계',
  weekTitles:{11:'에세이 2 디벨롭',12:'에세이 2 제출',13:'구술 디펜스 (에세이 2)',14:'종합 토론',15:'기말'},
  presets:[1,2,3,4,6,7,8,9,10].map(w=>({key:String(w), label:w+'주차', week:w})),
  tasks:[
    {id:'C2-T1', text:'에세이 1 과제에서 AI를 어디까지 써도 되는지 확인해 보세요', ok:'단계표에서 관점 설정 ✕ / 반론 요청 ○ 를 말로 설명'},
    {id:'C2-T2', text:'작품을 읽고 내 관점을 정리해 제출하세요', ok:'관점 메모 제출'},
    {id:'C2-T3', text:'AI의 도움을 받아 관점을 다듬고, 기록을 남겨 보세요', ok:'피드백 2개 이상 요청, 디벨롭 로그 3행 이상 작성'},
    {id:'C2-T4', text:'에세이를 제출하고 다음 절차를 진행하세요', ok:'묶음 제출 → 디펜스 예약'},
    {id:'C2-T5', text:'채점을 기다리는 동안 이번 에세이를 돌아보세요', ok:'자기 점검 리포트 제출'},
    {id:'C2-T6', text:'결과를 확인하고 다음 에세이를 시작해 보세요', ok:'성적·질문 카드·코멘트 확인 → 에세이 2 관점 메모 시작'}
  ],
  plan:[[1,'OT · 평가 제도 안내 · 소설을 읽는다는 것','강의계획서, <b>AI 활용 단계표</b>, 루브릭, 디벨롭 로그 작성법','①'],[2,'시점과 서술 · 반어와 아이러니','강의자료, <b>에세이 1 과제 공지</b>','①'],[3,'「운수 좋은 날」 정독','<b>관점 메모 제출 (AI ✕, 제출 후 잠금)</b>','②'],[4,'반론을 묻는 법 (교수 시범)','<b>AI 피드백 채팅, 디벨롭 로그</b>','③'],[5,'반론 대응과 비평문 구성','디벨롭 로그 계속, 조교 중간 점검','③'],[6,'비평 에세이 쓰기 워크숍','<b>에세이 1 제출 묶음</b>','④'],[7,'구술 디펜스 주간','<b>구술 디펜스 예약</b>','⑤'],[8,'「봄·봄」 읽기 (1)','"채점 중", <b>자기 점검 리포트 제출</b>','⑥'],[9,'「봄·봄」 읽기 (2)','<b>성적 공개, 코멘트·질문 카드 열람, 이의신청</b>','⑦'],[10,'에세이 2 시작','<b>에세이 2 관점 메모</b>','⑦→②'],['11–15','에세이 2 사이클 · 기말','강의자료만 (사용자 평가 범위 밖)','–']],
  weightsDetail:[['비평 에세이 1','30%','관점 메모 → AI 피드백·디벨롭 로그 → 결과물 → 구술 디펜스. 루브릭(결과물 50 + 판단·설명 50)'],['비평 에세이 2','30%','에세이 1과 같은 방식'],['수업 참여 · 발제','20%','세미나 토론 (사이트 범위 밖)'],['자기 점검 리포트','10%','구술 디펜스 뒤, 성적 공개 전(8주차) 제출. 성실 제출 기준'],['출석','10%','학칙 기준']],
  gradeRules:['구술 디펜스는 말하기 능숙도·긴장도가 아니라 내용(근거·이유)만 채점한다.','AI 사용 자체나 탐지 도구 점수는 감점 사유가 아니다. 관점 설정을 AI가 대신한 경우에만 4번 항목에 반영한다.','관점 메모는 채점하지 않는다. 출발점을 남겨 최종본과 비교하는 용도다.','교수·조교가 무작위 샘플을 교차 채점한 뒤 채점 조정 회의를 한다.'],
  syllabusExtra:()=>`<div class="card"><h3>디벨롭 로그 작성 예시</h3>${table(['','내 관점','AI 피드백','판정','반영·반박과 이유','원문 확인'], [[badge('좋은 예','ok'),'불안을 덮으려고 술을 마심','근거가 선술집 장면 하나뿐','부분 반영','귀갓길을 미루는 서술을 근거로 추가. 다만 술 장면은 주문이 가장 크게 드러나는 장면이라 유지','✓ ¶5'],[badge('아쉬운 예','bad'),'불안을 덮으려고 술을 마심','근거가 선술집 장면 하나뿐','반영','AI 말이 맞아서 고침','✕']])}<p class="muted">이유는 내 말로, 원문에서 확인한 대목은 문단 번호로 적어요.</p></div>`,
  navModules:s=>[['essay','에세이 작업 공간','essay/E1/memo']],
  activity(a, s, w){
    const seen = act => s.log.some(l=>l.action===act), e1 = E('e1');
    switch(a.type){
      case 'syllabus': return {title:'강의계획서 · 루브릭 · 디벨롭 로그 작성법', icon:'syllabus', href:'/c/C2/syllabus', done:seen('view.syllabus')};
      case 'aiscale': return {title:'AI 활용 단계표', icon:'aiscale', href:'/c/C2/aiscale', done:seen('view.aiscale')};
      case 'file': return {title:`${a.ref==='W1'?'1주차':'2주차'} 강의자료`, icon:'file', href:`/c/C2/file/${a.ref}/${a.ref==='W1'?'소설을 읽는다는 것':'시점과 서술 · 반어와 아이러니'}`, info:true};
      case 'notice': { const n = this.notices.find(x=>x.id===a.ref); return {title:n.title, icon:'notice', href:'/c/C2/notice/'+a.ref, info:true}; }
      case 'viewmemo': return a.ref==='E1' ? {title:'에세이 1 관점 메모 (AI ✕ · 제출 후 잠금)', icon:'essay', href:'/c/C2/essay/E1/memo', done:memoDone('e1'), due:wd(3,3), badge:demoBadge('e1.memo')} : {title:'에세이 2 관점 메모 — 「봄·봄」', icon:'essay', href:'/c/C2/essay/E2/memo', done:memoDone('e2'), due:wd(10,3)};
      case 'aifeedback': return {title:'AI 피드백 채팅', icon:'essay', href:'/c/C2/essay/E1/chat', done:LO.chatMsgs('fb-E1').filter(m=>m.role==='u').length>=2, badge: unlocked()?'':badge('🔒 관점 메모 제출 후','lock')};
      case 'devlog': return {title: w===5?'디벨롭 로그 계속 (조교 중간 점검)':'디벨롭 로그 작성', icon:'essay', href:'/c/C2/essay/E1/log', done:e1.devlog.filter(r=>r.verdict&&!blank(r.reason)).length>=3, due:w===5?wd(5,3):'', badge:demoBadge('e1.devlog')};
      case 'essaydraft': return {title:'결과물 작성 (문장 다듬기 △)', icon:'essay', href:'/c/C2/essay/E1/draft', done:(e1.draft.body||'').length>0, badge:demoBadge('e1.draft')};
      case 'bundle': return {title:'에세이 1 제출 묶음 (결과물 + 디벨롭 로그 + AI 대화 기록)', icon:'assign', href:'/c/C2/essay/E1/submit', done:!!e1.bundle, due:wd(6,3), badge:demoBadge('e1.bundle')};
      case 'meeting': { const st = (s.d.meeting||{}).status; return {title:'구술 디펜스 예약 (10분 · 전원)', icon:'meeting', href:'/c/C2/meeting', done:st==='booked'||st==='done', badge: st&&st!=='none'?badge(LO.meetingLabel(s), st==='done'?'ok':'info'):''}; }
      case 'grade': return w===8 ? {title:'에세이 1 성적 — 채점 중', icon:'grade', href:'/c/C2/grade', info:true} : {title:'에세이 1 성적 · 코멘트 · 질문 카드', icon:'grade', href:'/c/C2/grade', done:seen('view.gradeDetail')};
      case 'report': return {title:'자기 점검 리포트 (성적 공개 전 제출)', icon:'report', href:'/c/C2/report', done:!!(s.d.report&&s.d.report.submittedAt), due:wd(8,4), badge:demoBadge('report')};
    }
  },
  routes:{
    essay:(s, r)=>{ const k = (r[0]||'E1').toLowerCase(), t = r[1]||'memo';
      if(k==='e2') return memoScreen(s,'e2');
      return ({memo:memoScreen, chat:chatScreen, log:devlogScreen, draft:draftScreen, submit:bundleScreen})[t]?.(s,'e1') || null; }
  },
  notices:[
    {id:'n1', week:1, title:'[OT] 수업 안내와 평가 제도', body:'<p>이 수업의 평가는 <b>결과물 50 + 판단·설명 50</b>입니다. 관점은 여러분이 먼저 AI 없이 세우고, AI는 그 관점에 반론을 던지는 상대로 씁니다.</p><p>강의계획서의 루브릭과 디벨롭 로그 작성 예시를 꼭 읽어 오세요.</p>'},
    {id:'n2', week:2, title:'에세이 1 과제 공지 — 「운수 좋은 날」', body:'<ul><li>과제: 「운수 좋은 날」에 대한 비평 에세이 (2,000~3,000자)</li><li>일정: 관점 메모 3주차 목 → 디벨롭 로그 5주차 중간 점검 → 제출 묶음 6주차 목 → 구술 디펜스 7주차</li><li>제출 구성: 결과물 + 디벨롭 로그(최소 3행) + AI 대화 기록</li><li>관점 메모는 AI 없이 씁니다(✕). 제출하면 수정할 수 없고, 채점하지 않습니다.</li></ul>'},
    {id:'n3', week:4, by:'서지민 조교', title:'피드백 요청 예시 프롬프트', body:'<ul><li>"내 관점에 대해 가장 강한 반론을 비평가 입장에서 말해 줘"</li><li>"내 근거 중 주장과 연결이 가장 약한 곳은?"</li><li>"내 해석으로 설명이 안 되는 장면이 있을까?"</li></ul><p>AI가 든 장면은 반드시 원문에서 확인하고 디벨롭 로그에 표시하세요.</p>'},
    {id:'n4', week:5, by:'서지민 조교', title:'디벨롭 로그 중간 점검 안내', body:'<p>5주차에 디벨롭 로그를 점검합니다. 반박 기록이 없거나 원문 확인이 없는 경우 안내가 표시돼요. 점수와는 관계없습니다.</p>'},
    {id:'n5', week:7, title:'구술 디펜스 안내', body:'<p>교수와 1:1로 10분 동안 이야기합니다.</p><ol><li><b>과정 질문</b>: 처음 관점에서 무엇이 바뀌었는지, AI 지적 중 무엇을 왜 받아들이지 않았는지</li><li><b>내용 후속 질문</b>: 내 해석을 다른 장면이나 반대 입장에 적용해 보는 질문</li></ol><p>답하다 생각이 바뀌어도 괜찮아요. 그 과정을 설명하면 됩니다. <b>말하기 능숙도는 채점하지 않습니다.</b></p>'},
    {id:'n6', week:8, title:'에세이 1 채점 일정', body:'<p>8주차에 채점하고 9주차에 성적을 공개합니다. 성적 공개 전에 자기 점검 리포트를 제출해 주세요.</p>'},
    {id:'n7', week:9, title:'에세이 1 성적 공개', body:'<p>성적과 루브릭 코멘트, 구술 디펜스 질문 카드를 공개했습니다. 이의신청은 9~10주차에 받습니다.</p>'}
  ],
  notifications:[
    {id:'c2n1', week:3, text:'관점 메모 제출 완료 · AI 피드백이 열렸어요', href:'/c/C2/essay/E1/chat', cond:s=>memoDone('e1')},
    {id:'c2n2', week:5, text:'디벨롭 로그 중간 점검: 반박 기록이 없어요', href:'/c/C2/essay/E1/log', cond:s=>!E('e1').devlog.some(r=>r.verdict==='rebut')},
    {id:'c2n3', week:7, text:'구술 디펜스 예약이 열렸습니다', href:'/c/C2/meeting'},
    {id:'c2n4', week:8, text:'자기 점검 리포트를 작성할 수 있어요 (성적 공개 전 마감)', href:'/c/C2/report'},
    {id:'c2n5', week:9, text:'에세이 1 성적이 공개되었습니다', href:'/c/C2/grade'}
  ],
  todos(s){ const t = [], e = E('e1');
    if(s.week>=3 && !memoDone('e1')) t.push({text:'에세이 1 관점 메모 제출 — 3주차 목', href:'/c/C2/essay/E1/memo', due:wd(3,3)});
    if(s.week>=4 && e.devlog.filter(r=>r.verdict&&!blank(r.reason)).length<3) t.push({text:'디벨롭 로그 3행 이상 — 5주차', href:'/c/C2/essay/E1/log', due:wd(5,3)});
    if(s.week>=6 && !e.bundle) t.push({text:'에세이 1 제출 묶음 — 6주차 목', href:'/c/C2/essay/E1/submit', due:wd(6,3)});
    if(s.week>=7 && !['booked','done'].includes((s.d.meeting||{}).status)) t.push({text:'구술 디펜스 예약 — 7주차', href:'/c/C2/meeting', due:wd(7,1)});
    if(s.week>=8 && !(s.d.report&&s.d.report.submittedAt)) t.push({text:'자기 점검 리포트 제출 — 8주차', href:'/c/C2/report', due:wd(8,4)});
    if(s.week>=10 && !memoDone('e2')) t.push({text:'에세이 2 관점 메모 — 10주차', href:'/c/C2/essay/E2/memo', due:wd(10,3)});
    return t; },
  progress(s){ const e = E('e1'); const a = [memoDone('e1'), e.devlog.length>=3, !!e.bundle, (s.d.meeting||{}).status==='done', !!(s.d.report&&s.d.report.submittedAt), memoDone('e2')]; return Math.round(a.filter(Boolean).length/a.length*100); },
  grade:gradeC2, gradeTabs:gradeTabsC2, gradeExtra:gradeExtraC2, report:reportC2,
  meetingTarget:s=>false,
  meetingInfo(s){ if(s.week < 7) return {open:false, lockedMsg:'구술 디펜스 예약은 7주차에 열려요.'};
    if(!E('e1').bundle) return {open:false, lockedMsg:'에세이 1 제출 묶음을 먼저 제출해야 예약할 수 있어요. '+link('제출 묶음','/c/C2/essay/E1/submit')};
    return {open:true, week:7, days:[1,3], times:[[13,0],[15,0]], span:60, location:'윤하경 교수 연구실 (인문관 512)',
      intro:`<p>교수님과 1:1로 10분 동안 이야기합니다.</p><ol><li><b>과정 질문</b>: 처음 관점에서 무엇이 바뀌었는지, AI 지적 중 무엇을 왜 받아들이지 않았는지</li><li><b>내용 후속 질문</b>: 내 해석을 다른 장면이나 반대 입장에 적용해 보는 질문</li></ol><p>답하다 생각이 바뀌어도 괜찮아요. 그 과정을 설명하면 됩니다. <b>말하기 능숙도는 채점하지 않습니다.</b></p>`,
      doneMsg:'6번 항목이 채점 대기 목록에 들어갔어요. 질문 카드와 점수는 9주차 성적 공개 때 함께 볼 수 있어요. 이제 '+link('자기 점검 리포트','/c/C2/report')+'가 열렸어요.'}; },
  unlock(s){ s.d.c2unlock = true; }, unlockLabel:'AI 피드백 채팅',
  meetingDone(s){ const M_ = s.d.meeting = s.d.meeting || {status:'none'}; if(!M_.slot){ M_.slot='7-1-780'; s.demo.meeting = true; } M_.status='done'; },
  autofill
});
})();
