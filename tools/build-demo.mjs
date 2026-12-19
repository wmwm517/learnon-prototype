// 수업별 데모 파일(아래 FILES)을 수업 고르기 화면이 있는 demo.html 한 장으로 묶는다.
// 실행: node tools/build-demo.mjs   (저장소 어디서 실행해도 된다)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// 카드에만 쓰는 정보 (기능명세서 §1-2 과목 한눈에 비교). 나머지는 각 데모 파일에서 읽는다.
const META = {
  C1: { scores: [['정답', 50], ['풀이·이해', 50]], ai: '개념 설명·단계 힌트 튜터 · 풀이 대행 ✕, 시험 ✕', check: '핵심 풀이 단계 체크리스트 · 선별된 학생만 3분 구두 확인' },
  C2: { scores: [['결과물', 50], ['판단·설명', 50]], ai: '반론·허점·놓친 대목을 던지는 피드백 상대 · 관점 설정 ✕', check: '디벨롭 로그 · 전원 10분 구술 디펜스' },
  C3: { scores: [['팀 검증', 60], ['개인 적용', 40]], ai: '자료 분석 ○ · 비교안 검토 △ · 예측·해석·개인 적용 ✕', check: '한 번뿐인 추가 검증 · AI 없는 개인 2단계 응답' },
  C4: { scores: [['팀', 70], ['개인', 30]], ai: '전 과정 허용 · 제안·질문·분석·토론으로 돕고, 근거는 내가 직접', check: '개인·팀 카드 V1→V2 · 관계 지도 · 안 고른 의견과 이유' }
};

// 수업별로 묶을 데모 파일. 새 버전을 만들면 여기만 바꾸면 된다.
const FILES = { C1: 'demo-C1.html', C2: 'demo-C2.html', C3: 'demo-C3.html', C4: 'demo-C4_ver2.html' };

function grab(html, re, what, id){
  const m = html.match(re);
  if (!m) throw new Error(`${FILES[id]}에서 ${what}을(를) 찾지 못했어요`);
  return m[1].trim();
}

const demos = {};
for (const id of Object.keys(META)){
  const file = join(root, FILES[id]);
  const html = readFileSync(file, 'utf8');
  const [title, type] = grab(html, /<div class="top-sub">([^<]+)<\/div>/, '과목명·유형(top-sub)', id).split(' · ');
  const [who, what, time] = grab(html, /<div class="cvt">[\s\S]*?<p>([^<]+)<\/p>/, '표지 소개 문구', id).split(' · ');
  const cut = who.lastIndexOf(' ');
  demos[id] = {
    ...META[id],
    title, type, what, time,
    persona: who.slice(cut + 1).replace(/\(\d+\)$/, ''), // '김지민(22)' → '김지민'
    dept: who.slice(0, cut),
    c: grab(html, /--c:(#[0-9A-Fa-f]{6})/, '과목 색(--c)', id),
    cs: grab(html, /--c-soft:(#[0-9A-Fa-f]{6})/, '과목 보조색(--c-soft)', id),
    avBg: grab(html, /\.av\{[^}]*?background:(#[0-9A-Fa-f]{6})/, '캐릭터 배경색', id),
    avatar: grab(html, /const AVATAR = `([\s\S]*?)`;/, '캐릭터 SVG', id),
    html
  };
  console.log(`${id} ${title} · ${type} · ${demos[id].persona} · ${time} · ${(html.length / 1024).toFixed(0)}KB`);
}

// <script> 안에 안전하게 넣기 위해 '<'와 줄 구분 문자를 이스케이프한다
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const json = JSON.stringify(demos).replace(/</g, '\\u003c').split(LS).join('\\u2028').split(PS).join('\\u2029');
const tpl = readFileSync(join(root, 'tools', 'demo.template.html'), 'utf8');
const MARK = '/*__DEMOS__*/null';
if (tpl.split(MARK).length !== 2) throw new Error(`템플릿에 ${MARK} 자리가 정확히 한 번 있어야 해요`);
const out = tpl.replace(MARK, () => json);
writeFileSync(join(root, 'demo.html'), out);
console.log(`demo.html 생성 · ${(out.length / 1024).toFixed(0)}KB`);
