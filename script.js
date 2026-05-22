const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

const today = new Date();
const addDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};
const toDateInput = (date) => date.toISOString().slice(0, 10);
const todayKey = toDateInput(today);

const STORAGE_KEY = "haru-japanese-app-v1";

const WORDS = [
  { word:"頑張る", kana:"がんばる", type:"동사", meaning:"노력하다, 버티다", pronunciation:"간바루", example:"試験まで毎日少しずつ頑張ります。", translation:"시험까지 매일 조금씩 열심히 하겠습니다.", level:"N2" },
  { word:"先行き", kana:"さきゆき", type:"명사", meaning:"앞날, 장래, 전망", pronunciation:"사키유키", example:"会社の先行きが不安だ。", translation:"회사의 장래가 불안하다.", level:"N2" },
  { word:"差し支える", kana:"さしつかえる", type:"동사", meaning:"지장이 있다, 방해가 되다", pronunciation:"사시츠카에루", example:"明日の会議に差し支えます。", translation:"내일 회의에 지장이 있습니다.", level:"N2" },
  { word:"伴う", kana:"ともなう", type:"동사", meaning:"동반하다, 수반하다", pronunciation:"토모나우", example:"成長に伴って責任も増える。", translation:"성장에 따라 책임도 늘어난다.", level:"N2" },
  { word:"見直す", kana:"みなおす", type:"동사", meaning:"다시 보다, 재검토하다", pronunciation:"미나오스", example:"計画をもう一度見直した。", translation:"계획을 다시 한 번 검토했다.", level:"N2" },
  { word:"取り組む", kana:"とりくむ", type:"동사", meaning:"몰두하다, 임하다", pronunciation:"토리쿠무", example:"彼は研究に真剣に取り組んでいる。", translation:"그는 연구에 진지하게 임하고 있다.", level:"N2" },
  { word:"励ます", kana:"はげます", type:"동사", meaning:"격려하다", pronunciation:"하게마스", example:"友人を励ました。", translation:"친구를 격려했다.", level:"N2" },
  { word:"限る", kana:"かぎる", type:"동사", meaning:"한정하다, 최고다", pronunciation:"카기루", example:"疲れた時は寝るに限る。", translation:"피곤할 때는 자는 게 최고다.", level:"N2" },
  { word:"備える", kana:"そなえる", type:"동사", meaning:"대비하다, 갖추다", pronunciation:"소나에루", example:"試験に備えて勉強する。", translation:"시험에 대비해 공부하다.", level:"N2" },
  { word:"補う", kana:"おぎなう", type:"동사", meaning:"보충하다, 메우다", pronunciation:"오기나우", example:"不足を補う必要がある。", translation:"부족한 것을 보충할 필요가 있다.", level:"N2" },
  { word:"著しい", kana:"いちじるしい", type:"형용사", meaning:"현저하다, 두드러지다", pronunciation:"이치지루시이", example:"成績が著しく上がった。", translation:"성적이 현저히 올랐다.", level:"N2" },
  { word:"曖昧", kana:"あいまい", type:"형용동사", meaning:"애매함", pronunciation:"아이마이", example:"曖昧な返事は困る。", translation:"애매한 대답은 곤란하다.", level:"N2" },
  { word:"快適", kana:"かいてき", type:"형용동사", meaning:"쾌적함", pronunciation:"카이테키", example:"快適な生活を送りたい。", translation:"쾌적한 생활을 하고 싶다.", level:"N2" },
  { word:"極端", kana:"きょくたん", type:"형용동사", meaning:"극단적임", pronunciation:"쿄쿠탄", example:"極端な考え方は避けよう。", translation:"극단적인 사고방식은 피하자.", level:"N2" },
  { word:"慎重", kana:"しんちょう", type:"형용동사", meaning:"신중함", pronunciation:"신쵸오", example:"慎重に判断してください。", translation:"신중히 판단해 주세요.", level:"N2" },
  { word:"妥当", kana:"だとう", type:"형용동사", meaning:"타당함", pronunciation:"다토오", example:"それは妥当な意見だ。", translation:"그것은 타당한 의견이다.", level:"N2" },
  { word:"納得", kana:"なっとく", type:"명사/동사", meaning:"납득", pronunciation:"낫토쿠", example:"説明を聞いて納得した。", translation:"설명을 듣고 납득했다.", level:"N2" },
  { word:"把握", kana:"はあく", type:"명사/동사", meaning:"파악", pronunciation:"하아쿠", example:"状況を把握する。", translation:"상황을 파악하다.", level:"N2" },
  { word:"反映", kana:"はんえい", type:"명사/동사", meaning:"반영", pronunciation:"한에이", example:"意見を計画に反映する。", translation:"의견을 계획에 반영하다.", level:"N2" },
  { word:"普及", kana:"ふきゅう", type:"명사/동사", meaning:"보급", pronunciation:"후큐우", example:"スマホが普及している。", translation:"스마트폰이 보급되어 있다.", level:"N2" },
  { word:"促す", kana:"うながす", type:"동사", meaning:"촉구하다, 재촉하다", pronunciation:"우나가스", example:"参加を促すメールを送った。", translation:"참가를 촉구하는 메일을 보냈다.", level:"N1" },
  { word:"覆す", kana:"くつがえす", type:"동사", meaning:"뒤집다, 번복하다", pronunciation:"쿠츠가에스", example:"予想を覆す結果になった。", translation:"예상을 뒤집는 결과가 되었다.", level:"N1" },
  { word:"滞る", kana:"とどこおる", type:"동사", meaning:"밀리다, 정체되다", pronunciation:"토도코오루", example:"作業が滞っている。", translation:"작업이 정체되어 있다.", level:"N1" },
  { word:"紛らわしい", kana:"まぎらわしい", type:"형용사", meaning:"헷갈리기 쉽다", pronunciation:"마기라와시이", example:"紛らわしい表現に注意する。", translation:"헷갈리는 표현에 주의하다.", level:"N1" },
  { word:"煩わしい", kana:"わずらわしい", type:"형용사", meaning:"번거롭다, 귀찮다", pronunciation:"와즈라와시이", example:"手続きが煩わしい。", translation:"절차가 번거롭다.", level:"N1" },
  { word:"切実", kana:"せつじつ", type:"형용동사", meaning:"절실함", pronunciation:"세츠지츠", example:"切実な問題だ。", translation:"절실한 문제다.", level:"N1" },
  { word:"顕著", kana:"けんちょ", type:"형용동사", meaning:"현저함", pronunciation:"켄초", example:"効果が顕著に表れた。", translation:"효과가 현저히 나타났다.", level:"N1" },
  { word:"緩和", kana:"かんわ", type:"명사/동사", meaning:"완화", pronunciation:"칸와", example:"規制を緩和する。", translation:"규제를 완화하다.", level:"N1" },
  { word:"是正", kana:"ぜせい", type:"명사/동사", meaning:"시정", pronunciation:"제세이", example:"誤りを是正する。", translation:"오류를 시정하다.", level:"N1" },
  { word:"一概に", kana:"いちがいに", type:"부사", meaning:"일률적으로", pronunciation:"이치가이니", example:"一概に悪いとは言えない。", translation:"일률적으로 나쁘다고는 할 수 없다.", level:"N1" }
];

const GRAMMARS = [
  { pattern:"〜に伴って", meaning:"~에 따라, ~와 함께", example:"人口の増加に伴って、住宅も増えた。", translation:"인구 증가에 따라 주택도 늘었다.", level:"N2" },
  { pattern:"〜をめぐって", meaning:"~을 둘러싸고", example:"新制度をめぐって議論が続いている。", translation:"새 제도를 둘러싸고 논의가 계속되고 있다.", level:"N2" },
  { pattern:"〜に限らず", meaning:"~에 한하지 않고", example:"若者に限らず、多くの人が利用している。", translation:"젊은이에 한하지 않고 많은 사람이 이용하고 있다.", level:"N2" },
  { pattern:"〜わけではない", meaning:"반드시 ~인 것은 아니다", example:"日本語が嫌いなわけではない。", translation:"일본어가 싫은 것은 아니다.", level:"N2" },
  { pattern:"〜からといって", meaning:"~라고 해서", example:"安いからといって買うべきではない。", translation:"싸다고 해서 사야 하는 것은 아니다.", level:"N2" },
  { pattern:"〜一方で", meaning:"~하는 한편", example:"便利になる一方で、問題も増えている。", translation:"편리해지는 한편 문제도 늘고 있다.", level:"N2" },
  { pattern:"〜上で", meaning:"~하는 데 있어서", example:"計画を立てる上で大切な点だ。", translation:"계획을 세우는 데 중요한 점이다.", level:"N2" },
  { pattern:"〜かねない", meaning:"~할지도 모른다, 나쁜 결과 우려", example:"このままでは失敗しかねない。", translation:"이대로라면 실패할지도 모른다.", level:"N2" },
  { pattern:"〜に違いない", meaning:"틀림없이 ~이다", example:"彼は合格するに違いない。", translation:"그는 틀림없이 합격할 것이다.", level:"N2" },
  { pattern:"〜ものの", meaning:"~하긴 했지만", example:"申し込んだものの、まだ始めていない。", translation:"신청하긴 했지만 아직 시작하지 않았다.", level:"N2" },
  { pattern:"〜とあって", meaning:"~라는 이유로", example:"連休とあって、駅は混雑している。", translation:"연휴라서 역은 혼잡하다.", level:"N1" },
  { pattern:"〜を余儀なくされる", meaning:"~을 어쩔 수 없이 하게 되다", example:"計画の変更を余儀なくされた。", translation:"계획 변경을 어쩔 수 없이 하게 되었다.", level:"N1" },
  { pattern:"〜にたえる", meaning:"~할 만하다", example:"この本は読むにたえる作品だ。", translation:"이 책은 읽을 만한 작품이다.", level:"N1" },
  { pattern:"〜ずにはおかない", meaning:"반드시 ~하게 만들다", example:"その映画は観客を感動させずにはおかない。", translation:"그 영화는 관객을 반드시 감동하게 만든다.", level:"N1" },
  { pattern:"〜ともなく", meaning:"딱히 ~하려는 것도 없이", example:"見るともなく空を見ていた。", translation:"딱히 보려는 것도 없이 하늘을 보고 있었다.", level:"N1" }
];

const READING_PASSAGES = [
  {
    title:"習慣の力",
    text:"勉強を続けるために必要なのは、強い意志だけではない。むしろ、毎日同じ時間に机に向かう仕組みを作ることが重要だ。小さな行動でも、繰り返せば大きな成果につながる。",
    question:"筆者が最も伝えたいことは何か。",
    options:["意志が強ければ必ず成功する","小さな習慣を続ける仕組みが重要だ","長時間勉強するほど効果がある","毎日違う勉強法を試すべきだ"],
    answer:1,
    explain:"강한 의지보다 반복 가능한 작은 습관의 시스템이 중요하다는 내용입니다."
  },
  {
    title:"情報との付き合い方",
    text:"現代では多くの情報が簡単に手に入る。しかし、情報が多いほど判断が簡単になるとは限らない。大切なのは、目的に合った情報を選び、自分で考える時間を持つことだ。",
    question:"本文の内容に合うものはどれか。",
    options:["情報は多いほど判断しやすい","情報を集める必要はない","目的に合う情報を選ぶことが大切だ","他人の意見だけを信じればよい"],
    answer:2,
    explain:"정보의 양보다 목적에 맞는 정보 선택과 사고 시간이 중요하다고 말합니다."
  },
  {
    title:"試験前の不安",
    text:"試験が近づくと、不安を感じる人は少なくない。不安そのものを消そうとするより、今日できることを具体的に決めて実行する方が現実的である。",
    question:"筆者は不安に対してどうすべきだと言っているか。",
    options:["完全に消すべきだ","気にしないふりをすべきだ","今日できる行動を決めるべきだ","試験を避けるべきだ"],
    answer:2,
    explain:"불안을 없애려 하기보다 오늘 할 일을 구체화해 실행하라고 합니다."
  },
  {
    title:"復習の意味",
    text:"一度覚えた言葉でも、時間がたてば忘れてしまう。だからこそ復習は、記憶力が弱い人だけに必要なものではなく、誰にとっても自然な学習過程である。",
    question:"復習について筆者はどう考えているか。",
    options:["記憶力が弱い人だけに必要だ","誰にとっても必要な学習過程だ","一度覚えれば不要だ","試験直前だけすればよい"],
    answer:1,
    explain:"복습은 누구에게나 자연스럽고 필요한 학습 과정이라고 합니다."
  },
  {
    title:"音声学習",
    text:"聴解力を伸ばすには、長い教材を一度に聞くより、短い音声を繰り返し聞き、表現の使われ方に注意することが効果的な場合がある。",
    question:"聴解力を伸ばす方法として本文に合うものはどれか。",
    options:["短い音声を繰り返し聞く","音声は聞かず文字だけ読む","一度だけ長時間聞く","知らない表現を無視する"],
    answer:0,
    explain:"짧은 음성을 반복해서 듣는 방법을 말합니다."
  }
];

const LISTENING_ITEMS = [
  {
    audio:"明日のテスト、全部は無理でも、単語だけは見直しておこう。",
    question:"話し手は何をしようとしているか。",
    options:["単語だけでも復習する","テストを受けない","文法だけ勉強する","友達に任せる"],
    answer:0,
    explain:"전부는 어렵지만 단어만이라도 복습하겠다는 내용입니다."
  },
  {
    audio:"今日は疲れたから、最低限の復習だけして寝ることにした。",
    question:"話し手は今日どうするつもりか。",
    options:["何もしない","最低限の復習をする","徹夜で勉強する","模試を受ける"],
    answer:1,
    explain:"피곤해서 최소한의 복습만 하고 자겠다고 합니다."
  },
  {
    audio:"読解は苦手だけど、一日一つなら続けられそうだ。",
    question:"話し手は読解についてどう思っているか。",
    options:["得意だと思っている","毎日多く解きたい","一日一つなら続けられそうだ","やめたいと思っている"],
    answer:2,
    explain:"하루 하나라면 계속할 수 있을 것 같다고 합니다."
  }
];

const ROUTINE_META = {
  words:{ label:"단어", icon:"📖", unit:"개", color:"bg-green", min:15, steadyMax:45, cramMax:80, time:0.45 },
  grammar:{ label:"문법", icon:"✏️", unit:"개", color:"bg-yellow", min:1, steadyMax:5, cramMax:8, time:7 },
  reading:{ label:"독해", icon:"📚", unit:"지문", color:"bg-pink", min:1, steadyMax:3, cramMax:5, time:18 },
  listening:{ label:"청해", icon:"🎧", unit:"분", color:"bg-blue", min:10, steadyMax:30, cramMax:45, time:1 },
  wrong:{ label:"오답 복습", icon:"📝", unit:"개", color:"bg-beige", min:8, steadyMax:35, cramMax:55, time:.8 }
};

const BASE_BACKLOG = {
  N2:{ words:920, grammar:86, reading:42, listening:380, wrong:120 },
  N1:{ words:1400, grammar:120, reading:58, listening:520, wrong:160 }
};

const state = loadState();

let runtime = {
  activeTab:"dashboard",
  wordIndex:0,
  grammarIndex:0,
  readingIndex:0,
  listeningIndex:0,
  dictionaryQuery:"頑張る",
  currentMock:null,
  quizLocked:false,
  answerVisible:false
};

function defaultState(){
  return {
    settings:{
      level:"N2",
      examDate:toDateInput(addDays(today,38)),
      dailyMinutes:60,
      mode:"auto"
    },
    completedByDate:{},
    wrongNotes:[
      { id:Date.now()-1, tag:"단어", title:"先行き", desc:"앞날, 장래, 전망", due:"D-1", source:"단어 퀴즈", createdAt:todayKey },
      { id:Date.now()-2, tag:"문법", title:"〜に伴って", desc:"~에 따라, ~와 함께", due:"D-2", source:"문법 노트", createdAt:todayKey },
      { id:Date.now()-3, tag:"독해", title:"접속 표현", desc:"문장 흐름과 연결어 구분", due:"D-3", source:"독해 공부", createdAt:todayKey }
    ],
    stats:{
      totalMinutes:755,
      completedTotal:18,
      quizSolved:0,
      quizCorrect:0,
      streak:12,
      exp:120,
      weekly:[55,80,60,95,70,85,45]
    }
  };
}

function loadState(){
  try{
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? mergeDeep(defaultState(), saved) : defaultState();
  }catch(e){
    return defaultState();
  }
}
function saveState(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function mergeDeep(target, source){
  for(const key in source){
    if(source[key] && typeof source[key] === "object" && !Array.isArray(source[key])){
      target[key] = mergeDeep(target[key] || {}, source[key]);
    }else{
      target[key] = source[key];
    }
  }
  return target;
}

function daysLeft(){
  const target = new Date(state.settings.examDate + "T00:00:00");
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.ceil((target - todayMid) / 86400000));
}
function clamp(n,min,max){ return Math.max(min, Math.min(max,n)); }
function getMode(){
  const d = daysLeft();
  if(state.settings.mode !== "auto") return state.settings.mode;
  return d <= 21 ? "cram" : "steady";
}
function getModeLabel(mode = getMode()){
  if(mode === "cram") return "벼락치기 모드";
  if(mode === "steady") return "꾸준히 공부 모드";
  return "최소 유지 모드";
}
function calcRoutine(){
  const d = Math.max(1, daysLeft());
  const mode = getMode();
  const base = BASE_BACKLOG[state.settings.level];
  const mult = mode === "light" ? .68 : mode === "cram" ? 1.35 : 1;
  const result = {};
  Object.keys(ROUTINE_META).forEach(key=>{
    const m = ROUTINE_META[key];
    result[key] = clamp(Math.ceil((base[key] / d) * mult), m.min, mode === "cram" ? m.cramMax : m.steadyMax);
  });
  return result;
}
function calcRoutineMinutes(routine = calcRoutine()){
  return Math.round(Object.keys(routine).reduce((sum,key)=> sum + routine[key] * ROUTINE_META[key].time, 0));
}
function completedToday(){
  return state.completedByDate[todayKey] || [];
}
function progress(){
  const base = 54;
  return clamp(base + completedToday().length * 3 + Math.floor(state.stats.completedTotal / 20), 0, 100);
}
function dog(className=""){
  return `<div class="haru ${className}">
    <div class="face"><span class="nose"></span><span class="mouth"></span></div>
    <div class="body"></div>
    <div class="book"></div>
    <div class="headphone"></div>
  </div>`;
}

function render(){
  const routine = calcRoutine();
  const mode = getMode();
  $("#profileGoal").textContent = `${state.settings.level} 목표`;
  $("#pageTitle").textContent = pageTitle(runtime.activeTab);

  $$(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === runtime.activeTab));

  $("#quickStatus").innerHTML = `
    <span class="status-pill green">추천: ${getModeLabel(mode)}</span>
    <span class="status-pill yellow">시험까지 D-${daysLeft()}</span>
    <span class="status-pill pink">오늘 예상 ${calcRoutineMinutes(routine)}분</span>
    <span class="status-pill blue">목표 달성률 ${progress()}%</span>
    <button class="btn light" data-action="resetToday">오늘 완료 초기화</button>
  `;

  const map = {
    dashboard: renderDashboard,
    routine: renderRoutine,
    words: renderWords,
    grammar: renderGrammar,
    reading: renderReading,
    listening: renderListening,
    wrong: renderWrong,
    mock: renderMock,
    dictionary: renderDictionary,
    stats: renderStats,
    settings: renderSettings
  };
  $("#content").innerHTML = (map[runtime.activeTab] || renderDashboard)();
  saveState();
}

function pageTitle(tab){
  const titles = {
    dashboard:"하루 일본어",
    routine:"오늘 루틴",
    words:"단어장",
    grammar:"문법 노트",
    reading:"독해 공부",
    listening:"청해 공부",
    wrong:"오답노트",
    mock:"모의고사",
    dictionary:"사전",
    stats:"통계",
    settings:"설정"
  };
  return titles[tab] || "하루 일본어";
}

function renderDashboard(){
  const r = calcRoutine();
  const done = completedToday();
  const p = progress();
  return `
    <div class="grid grid-3">
      <article class="card paper">
        <span class="small-label">${state.settings.level} 시험까지</span>
        <div class="d-day">D-${daysLeft()}</div>
        <div class="input-row">
          <select class="select" data-change="level">
            <option ${state.settings.level==="N2"?"selected":""}>N2</option>
            <option ${state.settings.level==="N1"?"selected":""}>N1</option>
          </select>
          <input class="input" type="date" value="${state.settings.examDate}" data-change="examDate">
        </div>
        <div style="height:18px"></div>
        <div class="progress"><span style="width:${p}%"></span></div>
        <p class="meta" style="text-align:right">전체 목표 달성률 ${p}%</p>
        <div style="position:absolute;right:20px;bottom:28px;opacity:.95">${dog("sleep")}</div>
      </article>

      <article class="card">
        <span class="small-label">오늘 완료</span>
        <h3 class="card-title">${done.length} / 5 완료</h3>
        <p class="card-desc">카드를 누르면 완료 처리되고 통계에 자동 반영돼요.</p>
        <div style="height:20px"></div>
        <div class="progress-row">
          <div class="progress"><span style="width:${done.length*20}%"></span></div>
          <strong>${done.length*20}%</strong>
        </div>
        <div style="height:18px"></div>
        <div class="info-box bg-yellow">
          <h4>오늘 예상 학습 시간</h4>
          <p>${calcRoutineMinutes(r)}분</p>
        </div>
      </article>

      ${renderModeCard()}
    </div>

    <div class="section-head">
      <div>
        <h3>오늘의 압축 루틴</h3>
        <p class="card-desc">시험 날짜와 목표 등급에 맞춰 자동으로 나눈 공부량이에요.</p>
      </div>
      <button class="text-btn" data-tab-jump="routine">전체 루틴 보기 →</button>
    </div>

    ${renderRoutineCards(r)}

    <div class="grid grid-side" style="margin-top:18px">
      <article class="card">
        <h3 class="card-title">오늘의 미션</h3>
        <p class="card-desc">루틴 5개를 모두 완료하면 경험치와 연속 학습일이 올라가요.</p>
        <div style="height:16px"></div>
        <div class="progress"><span style="width:${done.length*20}%"></span></div>
        <p class="meta">현재 ${done.length}/5 완료 · 경험치 +${done.length*20}xp</p>
      </article>
      <article class="card" style="display:flex;gap:12px;align-items:center">
        ${dog("mini sleep")}
        <div>
          <span class="small-label">오늘의 한마디</span>
          <h3 class="card-title" style="font-size:26px">작은 실천이 합격을 만든다!</h3>
          <p class="card-desc">귀찮아도 오늘 하루만 같이 해보자.</p>
        </div>
      </article>
    </div>
  `;
}

function renderModeCard(){
  const mode = getMode();
  const modeBtns = [
    ["auto","자동 추천",`남은 기간 기준으로 꾸준히/벼락치기를 자동 선택`,"steady"],
    ["steady","꾸준히 공부 모드","여유 기간일 때 매일 부담 없이 유지","steady"],
    ["cram","벼락치기 모드","시험이 가까울 때 부족 진도 집중 공략","cram"],
    ["light","최소 유지 모드","너무 귀찮은 날에도 흐름만 유지","light"]
  ];
  return `
    <article class="card">
      <span class="small-label">시험일까지 남은 기간 기반</span>
      <h3 class="card-title">오늘의 추천 학습 모드</h3>
      <div class="mode-list">
        ${modeBtns.map(([value,title,desc,cls])=>`
          <button class="mode-btn ${state.settings.mode===value || (value==="auto" && state.settings.mode==="auto") ? "active "+cls : ""}" data-mode="${value}">
            <span><strong>${title}</strong><small>${desc}</small></span>
            <span class="check"></span>
          </button>
        `).join("")}
      </div>
      <p class="meta">현재 적용: ${getModeLabel(mode)}</p>
    </article>
  `;
}

function renderRoutineCards(routine){
  const done = completedToday();
  return `
    <div class="grid grid-5">
      ${Object.keys(ROUTINE_META).map(key=>{
        const m = ROUTINE_META[key];
        const isDone = done.includes(key);
        return `
          <button class="routine-card ${m.color} ${isDone?"done":""}" data-complete="${key}">
            <div class="top">
              <span class="ico">${m.icon}</span>
              <span>${isDone?"✅":"○"}</span>
            </div>
            <h4>${m.label}</h4>
            <p class="amount">${routine[key]}<small>${m.unit}</small></p>
            <p class="time">약 ${Math.max(5, Math.round(routine[key]*m.time))}분</p>
            <span class="start">${isDone?"완료됨":"시작하기"}</span>
            ${dog(key==="listening" ? "listen" : key==="wrong" ? "mini" : "")}
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function renderRoutine(){
  const r = calcRoutine();
  const done = completedToday();
  return `
    <div class="card">
      <h2 class="card-title">오늘 루틴</h2>
      <p class="card-desc">계획을 직접 짜지 않아도 목표와 시험 날짜 기준으로 오늘 분량이 자동 계산됩니다.</p>
    </div>
    <div style="height:18px"></div>
    <div class="list">
      ${Object.keys(ROUTINE_META).map(key=>{
        const m = ROUTINE_META[key];
        const isDone = done.includes(key);
        return `
          <button class="list-item" data-complete="${key}">
            <div class="list-item-head">
              <div>
                <span class="tag">${m.icon} ${m.label}</span>
                <h3 class="item-title">${m.label} ${r[key]}${m.unit}</h3>
                <p class="item-desc">예상 ${Math.max(5, Math.round(r[key]*m.time))}분 · 오늘 자동 배정된 압축 루틴</p>
              </div>
              <strong>${isDone?"✅ 완료":"○ 대기"}</strong>
            </div>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function renderWords(){
  const list = WORDS.filter(w => state.settings.level === "N1" || w.level === "N2");
  const item = list[runtime.wordIndex % list.length];
  return `
    <div class="study-layout">
      <article class="card flash-card">
        <div>
          <span class="small-label">${item.level} 단어 카드 · ${runtime.wordIndex+1} / 계속 반복</span>
          <div class="flash-main">
            <div>
              <h2 class="big-word">${item.word}</h2>
              <p class="kana">${item.kana}</p>
              <p class="card-desc">뜻을 떠올린 뒤 정답 보기를 눌러 확인해보세요.</p>
            </div>
            ${dog()}
          </div>
          ${runtime.answerVisible ? `
            <div class="answer-panel">
              <p><strong>뜻</strong> · ${item.meaning}</p>
              <p><strong>발음</strong> · ${item.pronunciation}</p>
              <p><strong>예문</strong> · ${item.example}</p>
              <p><strong>해석</strong> · ${item.translation}</p>
            </div>` : ""}
        </div>
        <div class="input-row">
          <button class="btn" data-action="toggleAnswer">${runtime.answerVisible ? "뜻 숨기기" : "정답 보기"}</button>
          <button class="btn light" data-action="nextWord">다음 단어</button>
          <button class="btn green" data-add-wrong="word:${item.word}">헷갈려요</button>
          <button class="btn light" data-action="speakWord" data-text="${item.word}">발음 듣기</button>
        </div>
      </article>

      <aside class="card">
        <h3 class="card-title">계속 풀기</h3>
        <p class="card-desc">마지막 단어까지 가도 다시 섞여서 계속 반복됩니다.</p>
        <div style="height:18px"></div>
        <div class="info-box bg-green">
          <h4>현재 단어 수</h4>
          <p>${list.length}개</p>
        </div>
        <div style="height:12px"></div>
        <div class="info-box bg-yellow">
          <h4>오답 저장</h4>
          <p>헷갈려요를 누르면 오답노트에 자동 추가</p>
        </div>
      </aside>
    </div>
  `;
}

function renderGrammar(){
  const list = GRAMMARS.filter(g => state.settings.level === "N1" || g.level === "N2");
  const item = list[runtime.grammarIndex % list.length];
  return `
    <div class="study-layout">
      <article class="card flash-card">
        <div>
          <span class="small-label">${item.level} 문법 노트 · ${runtime.grammarIndex+1} / 계속 반복</span>
          <h2 class="big-word">${item.pattern}</h2>
          <p class="card-desc">의미를 먼저 떠올리고 예문을 확인하세요.</p>
          <div class="answer-panel">
            <p><strong>의미</strong> · ${item.meaning}</p>
            <p><strong>예문</strong> · ${item.example}</p>
            <p><strong>해석</strong> · ${item.translation}</p>
          </div>
        </div>
        <div class="input-row">
          <button class="btn" data-action="nextGrammar">다음 문법</button>
          <button class="btn green" data-add-wrong="grammar:${item.pattern}">헷갈려요</button>
        </div>
      </article>
      <aside class="card">
        ${dog()}
        <h3 class="card-title">문법은 비슷한 표현 구분이 핵심!</h3>
        <p class="card-desc">틀리거나 헷갈린 문법은 자동으로 오답노트에 들어갑니다.</p>
      </aside>
    </div>
  `;
}

function renderReading(){
  const item = READING_PASSAGES[runtime.readingIndex % READING_PASSAGES.length];
  return `
    <div class="grid grid-side">
      <article class="card">
        <span class="small-label">독해 공부 · ${runtime.readingIndex+1} / 계속 반복</span>
        <h2 class="card-title">${item.title}</h2>
        <div class="quiz-card">
          <p class="item-desc" style="font-size:16px">${item.text}</p>
          <h3 class="quiz-question">${item.question}</h3>
          ${item.options.map((op,i)=>`<button class="option" data-reading-answer="${i}"><span class="num">${i+1}</span>${op}</button>`).join("")}
          <div id="readingResult"></div>
        </div>
        <div class="input-row">
          <button class="btn light" data-action="nextReading">다음 지문</button>
        </div>
      </article>
      <aside class="card">
        ${dog()}
        <h3 class="card-title">독해는 하루 1지문부터</h3>
        <p class="card-desc">틀린 문제는 오답노트에 자동 저장됩니다.</p>
      </aside>
    </div>
  `;
}

function renderListening(){
  const item = LISTENING_ITEMS[runtime.listeningIndex % LISTENING_ITEMS.length];
  return `
    <div class="grid grid-side">
      <article class="card">
        <span class="small-label">청해 공부 · ${runtime.listeningIndex+1} / 계속 반복</span>
        <h2 class="card-title">짧은 문장 듣고 고르기</h2>
        <div class="quiz-card">
          <button class="btn" data-action="playListening">▶ 일본어 음성 듣기</button>
          <p class="meta">브라우저 음성 합성 기능을 사용합니다. 지원되지 않는 환경에서는 문장이 보일 수 있어요.</p>
          <h3 class="quiz-question">${item.question}</h3>
          ${item.options.map((op,i)=>`<button class="option" data-listening-answer="${i}"><span class="num">${i+1}</span>${op}</button>`).join("")}
          <div id="listeningResult"></div>
        </div>
        <div class="input-row">
          <button class="btn light" data-action="showListeningText">스크립트 보기</button>
          <button class="btn light" data-action="nextListening">다음 청해</button>
        </div>
        <div id="listeningText"></div>
      </article>
      <aside class="card">
        ${dog("listen")}
        <h3 class="card-title">청해는 밀리기 쉬워요</h3>
        <p class="card-desc">그래서 루틴에서 매일 짧게 자동 배정됩니다.</p>
      </aside>
    </div>
  `;
}

function renderWrong(){
  const notes = state.wrongNotes;
  return `
    <div class="grid grid-side">
      <article class="card">
        <div class="section-head" style="margin-top:0">
          <div>
            <h2 class="card-title">오답노트</h2>
            <p class="card-desc">틀린 문제와 헷갈린 단어가 자동으로 들어옵니다.</p>
          </div>
          <button class="btn" data-action="addSampleWrong">오답 자동 수집 테스트</button>
        </div>
        <div class="list">
          ${notes.length ? notes.map(note=>`
            <div class="list-item">
              <div class="list-item-head">
                <div>
                  <span class="tag">${note.tag}</span>
                  <h3 class="item-title">${note.title}</h3>
                  <p class="item-desc">${note.desc}</p>
                  <p class="meta">출처: ${note.source} · 저장일 ${note.createdAt || todayKey}</p>
                </div>
                <span class="due">복습 ${note.due}</span>
              </div>
            </div>
          `).join("") : `<div class="empty">아직 저장된 오답이 없어요.</div>`}
        </div>
      </article>
      <aside class="card">
        ${dog("mini")}
        <h3 class="card-title">오답은 자동 복습</h3>
        <p class="card-desc">계속 틀린 항목은 더 자주 복습하도록 표시합니다.</p>
        <div style="height:14px"></div>
        <button class="btn full" data-action="clearWrong">오답노트 비우기</button>
      </aside>
    </div>
  `;
}

function renderMock(){
  if(!runtime.currentMock) runtime.currentMock = makeMockQuestion();
  const q = runtime.currentMock;
  return `
    <div class="grid grid-side">
      <article class="card">
        <span class="small-label">간단한 모의고사 / 퀴즈</span>
        <h2 class="card-title">${q.title}</h2>
        <div class="progress"><span style="width:${Math.min(100, state.stats.quizSolved % 20 * 5)}%"></span></div>
        <div style="height:18px"></div>
        <div class="quiz-card">
          <p class="quiz-question">${q.question}</p>
          ${q.options.map((op,i)=>`<button class="option" data-mock-answer="${i}"><span class="num">${i+1}</span>${op}</button>`).join("")}
          <div id="mockResult"></div>
        </div>
        <div class="input-row">
          <button class="btn light" data-action="nextMock">다음 문제</button>
        </div>
      </article>
      <aside class="card">
        ${dog()}
        <h3 class="card-title">계속 풀 수 있어요</h3>
        <p class="card-desc">문제 은행에서 계속 랜덤으로 출제됩니다. 틀리면 오답노트에 저장돼요.</p>
        <div style="height:14px"></div>
        <div class="info-box bg-green"><h4>정답률</h4><p>${state.stats.quizSolved ? Math.round(state.stats.quizCorrect / state.stats.quizSolved * 100) : 0}%</p></div>
      </aside>
    </div>
  `;
}

function makeMockQuestion(){
  const pool = [];
  WORDS.forEach(w=>{
    const others = shuffle(WORDS.filter(x=>x.word!==w.word)).slice(0,3).map(x=>x.meaning);
    pool.push({
      title:`${w.level} 단어 문제`,
      question:`「${w.word}」의 뜻으로 가장 알맞은 것은?`,
      answer:0,
      options:shuffleWithAnswer([w.meaning, ...others], w.meaning),
      correctText:w.meaning,
      wrongTitle:w.word,
      wrongDesc:w.meaning,
      tag:"단어"
    });
  });
  GRAMMARS.forEach(g=>{
    const others = shuffle(GRAMMARS.filter(x=>x.pattern!==g.pattern)).slice(0,3).map(x=>x.meaning);
    pool.push({
      title:`${g.level} 문법 문제`,
      question:`「${g.pattern}」의 의미로 가장 알맞은 것은?`,
      answer:0,
      options:shuffleWithAnswer([g.meaning, ...others], g.meaning),
      correctText:g.meaning,
      wrongTitle:g.pattern,
      wrongDesc:g.meaning,
      tag:"문법"
    });
  });
  const picked = pool[Math.floor(Math.random()*pool.length)];
  picked.answer = picked.options.indexOf(picked.correctText);
  return picked;
}
function shuffleWithAnswer(arr){ return shuffle(arr); }
function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function renderDictionary(){
  const keyword = runtime.dictionaryQuery.trim();
  const data = findDict(keyword) || WORDS[0];
  return `
    <div class="grid grid-wide">
      <article class="card">
        <h2 class="card-title">사전 연동</h2>
        <p class="card-desc">단어를 검색하면 뜻, 예문, 발음, 예시를 한 번에 정리합니다.</p>
        <div style="height:16px"></div>
        <div class="search-row">
          <input class="input" id="dictInput" value="${runtime.dictionaryQuery}" placeholder="예: 頑張る, 先行き, 伴う">
          <button class="btn" data-action="searchDict">검색</button>
        </div>
        <p class="meta">실제 서비스에서는 사전 API 또는 검색 연동 권한이 필요합니다. 현재는 앱 내부 단어 데이터로 연동 흐름을 구현했습니다.</p>
        <div class="chips" style="margin-top:14px">
          ${WORDS.slice(0,12).map(w=>`<button class="chip" data-dict-word="${w.word}">${w.word}</button>`).join("")}
        </div>
      </article>

      <article class="card">
        <span class="small-label">${data.type} · ${data.level}</span>
        <h2 class="big-word">${data.word}</h2>
        <p class="kana">${data.kana}</p>
        <div class="input-row">
          <button class="btn light" data-action="speakWord" data-text="${data.word}">발음 듣기</button>
          <button class="btn green" data-add-wrong="word:${data.word}">헷갈려요</button>
        </div>
        <div style="height:18px"></div>
        <div class="dictionary-grid">
          <div class="info-box bg-green"><h4>뜻</h4><p>${data.meaning}</p></div>
          <div class="info-box bg-yellow"><h4>발음</h4><p>${data.pronunciation}</p></div>
          <div class="info-box bg-pink" style="grid-column:1/-1"><h4>예문</h4><p>${data.example}<br><small>${data.translation}</small></p></div>
        </div>
      </article>
    </div>
  `;
}
function findDict(keyword){
  if(!keyword) return WORDS[0];
  return WORDS.find(w => w.word === keyword || w.kana === keyword)
      || WORDS.find(w => w.word.includes(keyword) || w.kana.includes(keyword) || w.meaning.includes(keyword));
}

function renderStats(){
  const done = completedToday().length;
  const correctRate = state.stats.quizSolved ? Math.round(state.stats.quizCorrect / state.stats.quizSolved * 100) : 0;
  return `
    <div class="stats-grid">
      <div class="stat-box bg-yellow"><span class="small-label">이번 주 학습 시간</span><strong>${Math.floor(state.stats.totalMinutes/60)}시간 ${state.stats.totalMinutes%60}분</strong></div>
      <div class="stat-box bg-green"><span class="small-label">오늘 완료율</span><strong>${done*20}%</strong></div>
      <div class="stat-box bg-pink"><span class="small-label">목표 달성률</span><strong>${progress()}%</strong></div>
      <div class="stat-box bg-blue"><span class="small-label">퀴즈 정답률</span><strong>${correctRate}%</strong></div>
    </div>
    <div style="height:18px"></div>
    <div class="grid grid-2">
      <article class="card">
        <h2 class="card-title">주간 학습 그래프</h2>
        <div class="bar-chart">
          ${state.stats.weekly.map((h,i)=>`<div class="bar"><span style="height:${h}%"></span><small>${["월","화","수","목","금","토","일"][i]}</small></div>`).join("")}
        </div>
      </article>
      <article class="card">
        <h2 class="card-title">영역별 학습 비율</h2>
        <div class="donut"></div>
        <div class="chips">
          <span class="chip">단어 35%</span>
          <span class="chip">문법 20%</span>
          <span class="chip">독해 20%</span>
          <span class="chip">청해 15%</span>
          <span class="chip">오답 10%</span>
        </div>
      </article>
    </div>
  `;
}

function renderSettings(){
  return `
    <div class="grid grid-side">
      <article class="card">
        <h2 class="card-title">목표 설정</h2>
        <p class="card-desc">목표 시험과 시험 날짜만 입력하면 하루가 공부량을 자동으로 나눠줍니다.</p>
        <div class="grid grid-2" style="margin-top:18px">
          <label class="info-box bg-yellow">
            <h4>목표 시험</h4>
            <select class="select" style="width:100%" data-change="level">
              <option ${state.settings.level==="N2"?"selected":""}>N2</option>
              <option ${state.settings.level==="N1"?"selected":""}>N1</option>
            </select>
          </label>
          <label class="info-box bg-green">
            <h4>시험 날짜</h4>
            <input class="input" style="width:100%" type="date" value="${state.settings.examDate}" data-change="examDate">
          </label>
          <label class="info-box bg-blue">
            <h4>하루 가능 시간</h4>
            <input class="input" style="width:100%" type="number" min="10" max="300" value="${state.settings.dailyMinutes}" data-change="dailyMinutes">
          </label>
          <label class="info-box bg-pink">
            <h4>모드</h4>
            <select class="select" style="width:100%" data-change="mode">
              <option value="auto" ${state.settings.mode==="auto"?"selected":""}>자동 추천</option>
              <option value="steady" ${state.settings.mode==="steady"?"selected":""}>꾸준히 공부 모드</option>
              <option value="cram" ${state.settings.mode==="cram"?"selected":""}>벼락치기 모드</option>
              <option value="light" ${state.settings.mode==="light"?"selected":""}>최소 유지 모드</option>
            </select>
          </label>
        </div>
        <div class="input-row">
          <button class="btn" data-action="saveSettings">저장하기</button>
          <button class="btn light" data-action="resetAll">전체 초기화</button>
        </div>
      </article>
      <aside class="card">
        ${dog()}
        <h3 class="card-title">하루가 자동으로 나눠줄게</h3>
        <p class="card-desc">시험까지 D-${daysLeft()}, 현재 추천은 ${getModeLabel()}입니다.</p>
      </aside>
    </div>
  `;
}

document.addEventListener("click", (e)=>{
  const nav = e.target.closest(".nav-btn");
  if(nav){
    runtime.activeTab = nav.dataset.tab;
    closeSidebar();
    runtime.answerVisible = false;
    render();
    return;
  }
  const jump = e.target.closest("[data-tab-jump]");
  if(jump){
    runtime.activeTab = jump.dataset.tabJump;
    render();
    return;
  }
  const complete = e.target.closest("[data-complete]");
  if(complete){
    toggleComplete(complete.dataset.complete);
    render();
    return;
  }
  const mode = e.target.closest("[data-mode]");
  if(mode){
    state.settings.mode = mode.dataset.mode;
    render();
    return;
  }
  const action = e.target.closest("[data-action]");
  if(action){
    handleAction(action.dataset.action, action);
    return;
  }
  const addWrongBtn = e.target.closest("[data-add-wrong]");
  if(addWrongBtn){
    const [type, value] = addWrongBtn.dataset.addWrong.split(":");
    addWrong(type, value);
    alert("오답노트에 저장했어!");
    render();
    return;
  }
  const dictWord = e.target.closest("[data-dict-word]");
  if(dictWord){
    runtime.dictionaryQuery = dictWord.dataset.dictWord;
    render();
    return;
  }
  const mock = e.target.closest("[data-mock-answer]");
  if(mock){
    checkMock(Number(mock.dataset.mockAnswer));
    return;
  }
  const reading = e.target.closest("[data-reading-answer]");
  if(reading){
    checkPassage("reading", Number(reading.dataset.readingAnswer));
    return;
  }
  const listening = e.target.closest("[data-listening-answer]");
  if(listening){
    checkPassage("listening", Number(listening.dataset.listeningAnswer));
    return;
  }
});

document.addEventListener("change", (e)=>{
  const name = e.target.dataset.change;
  if(!name) return;
  if(name === "level") state.settings.level = e.target.value;
  if(name === "examDate") state.settings.examDate = e.target.value;
  if(name === "dailyMinutes") state.settings.dailyMinutes = Number(e.target.value);
  if(name === "mode") state.settings.mode = e.target.value;
  render();
});

$("#hamburger").addEventListener("click", openSidebar);
$("#sidebarBackdrop").addEventListener("click", closeSidebar);

function openSidebar(){
  $("#sidebar").classList.add("open");
  $("#sidebarBackdrop").classList.add("show");
}
function closeSidebar(){
  $("#sidebar").classList.remove("open");
  $("#sidebarBackdrop").classList.remove("show");
}

function toggleComplete(key){
  const done = completedToday();
  const has = done.includes(key);
  state.completedByDate[todayKey] = has ? done.filter(x=>x!==key) : [...done, key];
  if(!has){
    state.stats.completedTotal += 1;
    state.stats.exp += 20;
    state.stats.totalMinutes += Math.max(5, Math.round(calcRoutine()[key]*ROUTINE_META[key].time));
    state.stats.weekly[new Date().getDay() === 0 ? 6 : new Date().getDay()-1] = clamp((state.stats.weekly[new Date().getDay() === 0 ? 6 : new Date().getDay()-1] || 0)+8, 0, 100);
  }
}

function handleAction(action, el){
  if(action === "resetToday"){
    state.completedByDate[todayKey] = [];
    render();
  }
  if(action === "toggleAnswer"){
    runtime.answerVisible = !runtime.answerVisible;
    render();
  }
  if(action === "nextWord"){
    runtime.wordIndex += 1;
    runtime.answerVisible = false;
    render();
  }
  if(action === "nextGrammar"){
    runtime.grammarIndex += 1;
    render();
  }
  if(action === "nextReading"){
    runtime.readingIndex += 1;
    render();
  }
  if(action === "nextListening"){
    runtime.listeningIndex += 1;
    render();
  }
  if(action === "playListening"){
    const item = LISTENING_ITEMS[runtime.listeningIndex % LISTENING_ITEMS.length];
    speak(item.audio, "ja-JP");
  }
  if(action === "showListeningText"){
    const item = LISTENING_ITEMS[runtime.listeningIndex % LISTENING_ITEMS.length];
    $("#listeningText").innerHTML = `<div class="answer-panel"><strong>스크립트</strong><p>${item.audio}</p><p>${item.explain}</p></div>`;
  }
  if(action === "speakWord"){
    speak(el.dataset.text, "ja-JP");
  }
  if(action === "searchDict"){
    runtime.dictionaryQuery = $("#dictInput").value.trim() || "頑張る";
    render();
  }
  if(action === "nextMock"){
    runtime.currentMock = makeMockQuestion();
    runtime.quizLocked = false;
    render();
  }
  if(action === "addSampleWrong"){
    const samples = [
      ["단어","差し支える","지장이 있다, 방해가 되다","단어 퀴즈"],
      ["문법","〜をめぐって","~을 둘러싸고","문법 노트"],
      ["청해","의도 파악 문제","마지막 말의 숨은 의미 구분","청해 공부"]
    ];
    const s = samples[Math.floor(Math.random()*samples.length)];
    addWrongManual(s[0],s[1],s[2],s[3]);
    render();
  }
  if(action === "clearWrong"){
    if(confirm("오답노트를 비울까요?")){
      state.wrongNotes = [];
      render();
    }
  }
  if(action === "saveSettings"){
    alert("설정 저장 완료!");
    render();
  }
  if(action === "resetAll"){
    if(confirm("모든 데이터를 초기화할까요?")){
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  }
}

function speak(text, lang="ja-JP"){
  if(!("speechSynthesis" in window)){
    alert("이 브라우저에서는 음성 재생을 지원하지 않아요.");
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = .86;
  window.speechSynthesis.speak(u);
}

function addWrong(type, value){
  if(type === "word"){
    const w = WORDS.find(x=>x.word===value) || WORDS[0];
    addWrongManual("단어", w.word, w.meaning, "단어장/사전");
  }
  if(type === "grammar"){
    const g = GRAMMARS.find(x=>x.pattern===value) || GRAMMARS[0];
    addWrongManual("문법", g.pattern, g.meaning, "문법 노트");
  }
}
function addWrongManual(tag,title,desc,source){
  state.wrongNotes.unshift({
    id:Date.now()+Math.random(),
    tag,title,desc,source,
    due:`D-${Math.floor(Math.random()*3)+1}`,
    createdAt:todayKey
  });
}

function checkMock(idx){
  if(runtime.quizLocked) return;
  runtime.quizLocked = true;
  const q = runtime.currentMock;
  const correct = idx === q.answer;
  state.stats.quizSolved += 1;
  if(correct) state.stats.quizCorrect += 1;
  else addWrongManual(q.tag, q.wrongTitle, q.wrongDesc, "모의고사 자동 저장");

  $$("[data-mock-answer]").forEach((btn,i)=>{
    if(i === q.answer) btn.classList.add("correct");
    if(i === idx && !correct) btn.classList.add("wrong");
    btn.disabled = true;
  });
  $("#mockResult").innerHTML = `<div class="result-message">${correct ? "정답! 하루가 박수치는 중 🐶" : `오답노트에 자동 저장했어. 정답은 ${q.options[q.answer]} 입니다.`}</div>`;
  saveState();
}

function checkPassage(type, idx){
  const isReading = type === "reading";
  const item = isReading ? READING_PASSAGES[runtime.readingIndex % READING_PASSAGES.length] : LISTENING_ITEMS[runtime.listeningIndex % LISTENING_ITEMS.length];
  const correct = idx === item.answer;
  const selector = isReading ? "[data-reading-answer]" : "[data-listening-answer]";
  const resultSel = isReading ? "#readingResult" : "#listeningResult";

  $$(selector).forEach((btn,i)=>{
    if(i === item.answer) btn.classList.add("correct");
    if(i === idx && !correct) btn.classList.add("wrong");
    btn.disabled = true;
  });
  if(!correct){
    addWrongManual(isReading ? "독해" : "청해", item.question, item.explain, isReading ? "독해 공부" : "청해 공부");
  }
  $(resultSel).innerHTML = `<div class="result-message">${correct ? "정답입니다!" : `틀린 문제를 오답노트에 저장했어요. ${item.explain}`}</div>`;
  state.stats.quizSolved += 1;
  if(correct) state.stats.quizCorrect += 1;
  saveState();
}

render();
