import { downloadQuestions, readQuestionsFile } from './questionBank.js'

const fields = [
  { id: 'news', name: '시사상식', aliases: ['시사'], card: `${import.meta.env.BASE_URL}assets/card-1.png`, accent: '#b0475a' },
  { id: 'science', name: '과학', card: `${import.meta.env.BASE_URL}assets/card-2.png`, accent: '#4aa4df' },
  { id: 'school', name: '학교', card: `${import.meta.env.BASE_URL}assets/card-3.png`, accent: '#d49a3a' },
]

const questions = {
  news: [
    ["2026 북중미 월드컵에서 우승한 나라는?",["아르헨티나","스페인","프랑스","브라질"],1,"유럽 나라예요. 결승전은 연장전까지 갔어요."],
    ["회사가 번 이익의 일부를 주주에게 나누어 주는 것은?",["이자","세금","월급","배당"],3,"이익을 나누어 준다는 뜻이에요."],
    ["우리나라 대형 기업 중심 시장의 대표 주가지수는?",["코스피","다우존스","코스닥","닛케이"],0,"삼성전자 같은 대형 기업이 많은 시장이에요"],
    ["밀라노·코르티나담페초 동계올림픽에서 한국 설상 종목 사상 첫 금메달을 딴 선수는?",["김길리","최민정","최가온","차준환"],2,"눈 위에서 보드를 타는 스노보드 선수예요."],
    ["2026년 6월 3일에 치러진 지방선거는 제 몇 회 전국동시지방선거일까요?",["제7회","제8회","제9회","제10회"],2,"2022년이 제8회였어요."],
    ["인천국제공항이 개항 25년 만에 달성한 기록은?",["누적 여객 10억 명","활주로 10개","연간 화물 1억 톤","취항 항공사 100곳"],0,"활주로나 화물과는 무관해요"],
    ["2026 노벨 평화상 수상자는?",["진 유사코흐","그레타 툰베리","앤 카슨","나비 필레이"],3,"남아프리카공화국 출신으로 유엔 인권 분야에서 일한 법률가예요."],
    ["2026년 10월 누리호 5차 발사에서 국내 최초로 한 번에 궤도에 올린 주탑재위성은?",["달 탐사선","초소형 군집위성","정지궤도 기상위성","화성 탐사선"],1,"위성 종류입니다."],
    ["2026년은 십이지로 무슨 동물의 해일까요?",["뱀","말","양","용"],1,"적토마"],
    ["2026 북중미 월드컵 결승에서 스페인이 1-0으로 이긴 상대는?",["프랑스","브라질","아르헨티나","독일"],2,"메시"],
    ["2026년 7월에 결정된, 2027년에 적용되는 최저임금은 시간당 얼마일까?",["9,860원","10,320원","10,700원","11,500원"],2,"2026년 최저임금은 10,320원이었어요"],
    ["2026년 7월 정부가 SNS 가입을 제한하는 방안을 검토한다고 밝힌 연령은?",["만 10세 미만","만 12세 미만","만 14세 미만","만 16세 미만"],2,"중학교에 입학할 때의 나이보다 높아요"],
    ["회사의 주식을 증권시장에서 사고팔 수 있게 하는 것은?",["상장","수주","배당","성장"],0,"시장 위에 올린다는 뜻"],
    ["2025년 12월, 세계 최초로 16세 미만 청소년의 SNS 이용을 법으로 금지한 나라는?",["영국","캐나다","호주","미국"],2,"캥거루와 코알라의 나라예요."],
    ["금융회사가 파산해도 1인당 한 금융회사에서 원금과 이자를 합해 보호받을 수 있는 예금 한도(2025년 9월부터)는?",["3천만원","5천만원","1억원","2억원"],2,"5천만원보다는 더 보장해줘요"],
    ["2025년 10월 말 아시아태평양경제협력체(APEC) 정상회의가 열린 우리나라 도시는?",["부산","제주","인천","경주"],3,"천년 고도"]
  ],
  science: [
    ["사람의 체세포 한 개에 들어 있는 염색체의 수는?",["23개","44개","46개","92개"],2,"23쌍이에요."],
    ["뜨거운 물체에 손이 닿자 순간적으로 손을 떼는 반응의 중추는?",["대뇌","소뇌","척수","연수"],2,"생각하기 전에 몸이 먼저 반응해요."],
    ["다음 사람의 세포로 이루어진 것 중 염색체 수가 다른 하나는?",["난원 세포","정자","표피 세포","신경"],1,"감수 분열을 거쳐 만들어진 세포예요."],
    ["순종 둥근 완두(RR)와 순종 주름진 완두(rr)를 교배해 얻은 잡종 1대(F1)의 모습은?",["모두 주름지다","둥근 것과 주름진 것이 1:1","모두 둥글다","둥근 것과 주름진 것이 3:1"],2,"둥근 형질이 우성이에요."],
    ["교과서 별과 우주 단원 첫머리에서 고흐의 「별이 빛나는 밤」과 함께 별이 담긴 작품으로 소개한 우리나라 문화유산은?",["수원 화성","고구려 덕흥리 고분 벽화","불국사 다보탑","경복궁 근정전"],1,"별자리가 그려진 그림이 있어요"],
    ["해마다 해수면이 조금씩 높아져 국토 전체가 침수될 위기에 놓인 태평양의 섬나라는?",["몽골","스위스","키리바시","네팔"],2,"바다가 없는 나라는 정답이 될 수 없어요."],
    ["세계 최초의 인공 강우 실험에서 구름 속에 뿌려 눈송이를 만든 물질은?",["소금분말","숯가루","밀가루","드라이아이스"],3,"아이스크림 포장"],
    ["2026 노벨 물리학상은 남극의 얼음 속에 거대한 관측소를 만들어 우주에서 날아온 어떤 입자를 찾아낸 연구에 주어졌다. 이 입자는?",["양성자","전자","중성미자","광자"],2,"다른 물질과 거의 반응하지 않아 '유령 입자'라고도 불려요."],
    ["소비 전력이 500 W인 전기난로를 4시간 사용했을 때의 전력량은?",["0.5 kWh","2 kWh","4 kWh","20 kWh"],1,"전력량 = 전력(kW) × 시간(h). 500 W = 0.5 kW예요."],
    ["공기 저항을 무시할 때, 자유 낙하하는 공의 운동 에너지 증가량과 같은 것은?",["위치 에너지 증가량","열에너지 발생량","위치 에너지 감소량","질량의 감소량"],2,"떨어지면 높이가 낮아져요."],
    ["우리 기술로 개발한 최초의 정지 궤도 위성으로, 기상 관측과 해양 관측, 통신 서비스를 함께 하는 위성은?",["아리랑","다누리","나로호","천리안"],3,"멀리 내다본다는 뜻의 이름이에요."],
    ["오리온자리에서 붉은색(적색)으로 보이는 별로 책에 소개된 것은?",["리겔","시리우스","베텔게우스","아르크투루스"],2,"리겔과 시리우스는 각각 푸른빛과 흰빛 별이에요."],
    ["빅뱅 우주론에서 보는 우주의 나이는 약 몇 년일까요?",["약 46억 년","약 138억 년","약 1,380억 년","약 13.8만 년"],1,"지구의 나이(약 46억 년)보다 훨씬 많아요."],
    ["태양이 빛과 열을 내는 에너지의 근원은?",["석탄의 연소","우라늄의 핵분열","수소 핵융합","마찰열"],2,"수소가 헬륨으로 바뀌어요."],
    ["북극성의 절대 등급은?",["-5.1","-3.7","0.2","1.2"],1,"0보다는 밝다."],
    ["뉴호라이즌스호가 지구를 출발해 명왕성에 가까이 접근하기까지 걸린 시간은?",["9개월","3년","9년","21년"],2,"10년보다는 짧아요."]
  ],
  school: [
    ["우리 학교 교표에서 월계관이 상징하는 것은?",["평화","우정","승리","도전"],2,"경기에서 우승한 선수가 머리에 쓰는 것이에요."],
    ["우리 학교 비전은 '함께 (    )하며 더 나은 미래를 만들어 가는 학교'입니다. 빈칸에 들어갈 말은?",["도전","성장","탐구","경쟁"],1,"몸도 마음도 커진다는 뜻이에요."],
    ["우리 학교 옆에 있는 서울사대부고 축제의 이름은?",["솔밭제","한결제","선농제","한마음제"],2,"풍년, 농사"],
    ["10월 22일 (중간고사 전날) 나온 급식 메뉴가 아닌 것은?",["두끼떡볶이","돈까스김밥","숙주탕수육","라비올라콘치즈만두튀김"],2,"분식집 메뉴"],
    ["우리 학교 교표에서 펜과 횃불이 상징하는 것은?",["지혜와 진리","지혜의 열쇠","진리의 탐구","굳은 절개"],2,"진리와 관련돼요"],
    ["생태전환교육의 하나로 운영하는 'Green 급식의 날'은 어떤 모습일까요?",["주 1회, 채식 식단","월 1회, 비건 식단","월 2회, 비건 식단","분기별 1회, 채식 식단"],2,"비건 식단을 운영해요"],
    ["고교학점제에서 한 과목을 이수하려면 학업성취율이 몇 % 이상이어야 할까요?",["20%","30%","40%","60%"],2,"60%보다 낮고, 20%는 너무 낮아요."],
    ["고교학점제에서 고등학교를 졸업하려면 3년 동안 최소 몇 학점을 이수해야 할까요?",["144학점","172학점","192학점","204학점"],2,"예전 단위제의 졸업 기준은 204단위였어요."],
    ["다음 중 9월에 열리는 교내 행사는?",["과학토론대회","영어 원서 골든벨","독서마라톤","과학발명품대회"],1,"3학년이 별로 참여를 안했어요"],
    ["이번 졸업식은 몇 월 몇 일?",["1월 8일","1월 9일","1월 11일","1월 12일"],2,"연기되었어요"],
    ["우리 학교 상담실 전화번호는?",["943-5811","943-5812","943-5782","943-5778"],3,"행정실(5811)·교무실(5812) 번호와는 달라요"],
    ["우리 학교가 '국립대학법인 서울대학교사범대학부설중학교'로 새롭게 출범한 해는?",["2001년","2008년","2014년","2020년"],2,"2010년대 중반이에요."],
    ["우리 학교 교장 선생님 이름이 아닌 것은?",["정문수 선생님","김태훈 선생님","김영연 선생님","이욱희 선생님"],0,"초대 교장선생님 성함이 김영연 선생님이에요."],
    ["우리 학교가 '과학교육 우수학교'로 교육감 표창을 받은 해는?",["2012년","2014년","2017년","2020년"],2,"정보교육 우수학교(2016년) 바로 다음 해예요."],
    ["2026학년도 우리 학교에서 개설된 동아리 총 개수(1,2,3학년 전체 합쳐서)",["41개","45개","48개","51개"],1,"40에서 50개 사이값"],
    ["우리 학교의 초대 교장 선생님이 취임한 해는?",["1946년","1948년","1950년","1953년"],1,"6·25 전쟁보다 앞서요."]
  ]
}

// 기본 문제를 보관해 두고, 선생님이 불러온 문제가 있으면 그것을 쓴다
const DEFAULT_QUESTIONS = JSON.parse(JSON.stringify(questions))
const CUSTOM_KEY = 'skillQuiz2.customQuestions'
let questionSource = { name: '기본 문제', savedAt: null }
try {
  const saved = JSON.parse(localStorage.getItem(CUSTOM_KEY) || 'null')
  if (saved?.questions) {
    Object.assign(questions, saved.questions)
    questionSource = { name: saved.name, savedAt: saved.savedAt }
  }
} catch {
  localStorage.removeItem(CUSTOM_KEY)
}

// 난이도별 배점: 분야마다 1·2·9·10번은 쉬움, 7·8·15·16번은 어려움
const EASY_NUMBERS = [1, 2, 9, 10]
const HARD_NUMBERS = [7, 8, 15, 16]
function questionLevel(key) {
  const number = Number(String(key).split('-')[1])
  if (EASY_NUMBERS.includes(number)) return { name: '쉬움', className: 'easy', points: 8 }
  if (HARD_NUMBERS.includes(number)) return { name: '어려움', className: 'hard', points: 12 }
  return { name: '보통', className: 'normal', points: 10 }
}

let teamCount = 6
let round = 1
let currentTeamIndex = 0
let selectionsInTeam = 0
// 이미 푼 문제는 브라우저에 저장해 두어, 같은 반의 두 번째 게임에서도 다시 고를 수 없게 한다
const USED_KEY = 'skillQuiz2.usedQuestions'
const used = new Set(JSON.parse(localStorage.getItem(USED_KEY) || '[]'))
function saveUsed() {
  localStorage.setItem(USED_KEY, JSON.stringify([...used]))
}
// 이번 라운드에 이미 문제를 푼 모둠 (한 라운드에 모둠당 1문제)
const answeredTeams = new Set()
const scores = Array(teamCount).fill(0)
const skillsUsed = new Set()
const teamSkills = Array(teamCount).fill('선택 안함')
const skillTargets = Array(teamCount).fill('')
let skillDecided = false
let lastResult = null
let activeQuestionKey = null
let judgeTeamIndex = -1 // 교사가 고른, 지금 답할 모둠 (-1: 아직 안 고름)
let teacherPanelOpen = false
let undoHistory = []
// 최근 점수 기록 (새로운 기록이 앞)
let scoreLog = []

function describeChanges(before, team) {
  const groups = new Map()
  scores.forEach((value, index) => {
    const diff = value - (before[index] ?? 0)
    if (diff === 0 && index !== team) return
    if (!groups.has(diff)) groups.set(diff, [])
    groups.get(diff).push(index)
  })
  const own = [...groups.entries()].find(([, teams]) => teams.includes(team))
  const rest = [...groups.entries()].filter(([diff]) => diff !== own?.[0])
  const format = ([diff, teams]) => `${teams.map((t) => t + 1).join('·')}조 ${diff > 0 ? '+' : diff < 0 ? '−' : '±'}${Math.abs(diff)}`
  return [own, ...rest].filter(Boolean).map(format).join(', ')
}

function scoreLogHtml() {
  if (scoreLog.length === 0) return '<p class="log-empty">아직 기록이 없어요.</p>'
  return `<ol>${scoreLog.slice(0, 12).map((entry) => `
    <li class="${entry.undone ? 'undone' : ''}">
      <span class="log-head">${entry.round}R · ${entry.team + 1}조${entry.skill !== '선택 안함' ? ` · ${entry.skill}` : ''} · ${entry.source}</span>
      <span class="log-body"><b class="${entry.correct ? 'good' : 'bad'}">${entry.correct ? '정답' : '오답'}</b> ${entry.changes}</span>
    </li>`).join('')}</ol>`
}

// 캐릭터(스킬) 선택: 라운드마다 6장의 카드를 섞어 놓고 모둠이 한 장씩 뒤집는다
const skillCards = [
  { name: '부활', img: 'skill-revive.webp' },
  { name: '흡수', img: 'skill-absorb.webp' },
  { name: '저격', img: 'skill-sniper.webp' },
  { name: '충격파', img: 'skill-shockwave.webp' },
  { name: '폭주', img: 'skill-rampage.webp' },
  { name: '현자의 속삭임', img: 'skill-sage.webp' },
]
const charRounds = {}
let charView = null // null: 퀴즈 화면, 0: 라운드 고르기, 1~4: 해당 라운드 카드
let justFlipped = null

function randomInt(max) {
  const buffer = new Uint32Array(1)
  crypto.getRandomValues(buffer)
  return buffer[0] % max
}

// 무작위로 섞되, 이전 라운드와 같은 자리에 같은 캐릭터가 오지 않게 한다
function shuffleCards(previousOrder) {
  const order = skillCards.map((_, index) => index)
  do {
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = randomInt(i + 1)
      ;[order[i], order[j]] = [order[j], order[i]]
    }
  } while (previousOrder && order.some((card, pos) => card === previousOrder[pos]))
  return order
}

function pickOrder(roundNumber) {
  const teams = Array.from({ length: teamCount }, (_, i) => i)
  return roundNumber % 2 === 1 ? teams : teams.reverse()
}

function charRound(roundNumber) {
  if (!charRounds[roundNumber]) {
    charRounds[roundNumber] = {
      order: shuffleCards(charRounds[roundNumber - 1]?.order),
      picks: Array(skillCards.length).fill(null),
    }
  }
  return charRounds[roundNumber]
}

function nextPicker(roundNumber) {
  const { picks } = charRound(roundNumber)
  return pickOrder(roundNumber).find((team) => !picks.includes(team))
}

function enterCharRound(roundNumber) {
  const isNew = !charRounds[roundNumber]
  charRound(roundNumber)
  if (round !== roundNumber) {
    round = roundNumber
    skillsUsed.clear()
    answeredTeams.clear()
    judgeTeamIndex = -1
  }
  if (isNew) {
    teamSkills.fill('선택 안함')
    skillTargets.fill('')
  }
  charView = roundNumber
  renderSelection()
}

function flipCard(position) {
  const state = charRound(charView)
  const team = nextPicker(charView)
  if (team === undefined || state.picks[position] !== null) return
  state.picks[position] = team
  teamSkills[team] = skillCards[state.order[position]].name
  skillTargets[team] = ''
  justFlipped = position
  renderSelection()
}

// 점수판에서 스킬을 바꾸면 이번 라운드 캐릭터 카드도 맞춘다
// - 아무도 안 고른 카드면: 원래 카드는 다시 덮고 새 카드를 그 모둠 것으로 뒤집는다
// - 다른 모둠이 가진 카드면: 두 모둠의 카드를 맞바꾼다
function syncCharPick(team, skillName) {
  const state = charRounds[round]
  if (!state) return
  const oldPos = state.picks.indexOf(team)
  if (oldPos >= 0) state.picks[oldPos] = null
  const cardIndex = skillCards.findIndex((card) => card.name === skillName)
  if (cardIndex < 0) return
  const newPos = state.order.indexOf(cardIndex)
  const holder = state.picks[newPos]
  if (holder !== null && holder !== team) {
    if (oldPos >= 0) {
      state.picks[oldPos] = holder
      teamSkills[holder] = skillCards[state.order[oldPos]].name
    } else {
      teamSkills[holder] = '선택 안함'
    }
    skillTargets[holder] = ''
  } else if (charView === round) {
    justFlipped = newPos
  }
  state.picks[newPos] = team
}

function reshuffleCharRound() {
  if (!window.confirm(`${charView}라운드 카드를 다시 섞고 선택을 처음부터 할까요?`)) return
  charRounds[charView] = {
    order: shuffleCards(charRounds[charView - 1]?.order),
    picks: Array(skillCards.length).fill(null),
  }
  teamSkills.fill('선택 안함')
  skillTargets.fill('')
  renderSelection()
}

function charScreenHtml() {
  const asset = (file) => `${import.meta.env.BASE_URL}assets/${file}`
  if (charView === 0) {
    return `
      <section class="char-screen" aria-label="캐릭터 선택">
        <div class="char-top">
          <button class="char-back" data-char-nav="quiz" type="button">← 퀴즈 화면</button>
          <h2>캐릭터 선택</h2>
          <span></span>
        </div>
        <div class="char-round-list">
          ${[1, 2, 3, 4].map((number) => {
            const picked = charRounds[number]?.picks.filter((team) => team !== null).length ?? 0
            const status = picked === 0 ? '선택 전' : picked >= teamCount ? '선택 완료' : `${picked}/${teamCount} 선택`
            return `<button class="char-round-button ${number === round ? 'now' : ''}" data-char-round="${number}" type="button"><b>${number}라운드</b><span>${status}</span></button>`
          }).join('')}
        </div>
      </section>`
  }

  const state = charRound(charView)
  const next = nextPicker(charView)
  return `
    <section class="char-screen" aria-label="${charView}라운드 캐릭터 선택">
      <div class="char-top">
        <button class="char-back" data-char-nav="rounds" type="button">← 라운드 고르기</button>
        <h2>${charView}라운드 · ${next === undefined ? '모든 모둠 선택 완료' : `<em>${next + 1}조</em> 차례`}</h2>
        <button class="char-back" data-char-nav="quiz" type="button">퀴즈 화면 →</button>
      </div>
      <div class="char-grid">
        ${state.order.map((cardIndex, position) => {
          const team = state.picks[position]
          const card = skillCards[cardIndex]
          const flipped = team !== null && position !== justFlipped
          return `
            <button class="flip-card ${flipped ? 'flipped' : ''} ${team !== null ? 'taken' : ''}" data-position="${position}" type="button" ${team !== null || next === undefined ? 'disabled' : ''} aria-label="${team !== null ? `${team + 1}조: ${card.name}` : '뒤집기 전 카드'}">
              <span class="flip-inner">
                <img class="flip-face flip-front" src="${asset('skill-back.webp')}" alt="">
                <img class="flip-face flip-back" src="${asset(card.img)}" alt="${team !== null ? card.name : ''}">
              </span>
              ${team !== null ? `<span class="pick-badge">${team + 1}조</span>` : ''}
            </button>`
        }).join('')}
      </div>
      <button class="char-reshuffle" type="button">이 라운드 다시 섞기</button>
    </section>`
}

function teamOrder() {
  if (round % 2 === 1) return Array.from({ length: teamCount }, (_, i) => i)
  return Array.from({ length: teamCount }, (_, i) => teamCount - 1 - i)
}

function currentTeam() {
  const order = teamOrder()
  return order[Math.min(currentTeamIndex, order.length - 1)]
}

function setTeamCount(count) {
  teamCount = count
  for (let index = 0; index < teamCount; index += 1) {
    scores[index] = scores[index] ?? 0
    teamSkills[index] = teamSkills[index] ?? '선택 안함'
    skillTargets[index] = skillTargets[index] ?? ''
  }
  judgeTeamIndex = Math.min(judgeTeamIndex, count - 1)
  teacherPanelOpen = true
  renderSelection()
}

function showTeamSetup() {
  app.innerHTML = `
    <main class="setup-screen">
      <section class="setup-card">
        <p>모둠 대항 퀴즈</p>
        <h1>모둠 수를 선택하세요</h1>
        <div class="team-options">
          ${Array.from({ length: 6 }, (_, index) => `<button data-count="${index + 1}">${index + 1}모둠</button>`).join('')}
        </div>
      </section>
    </main>
  `
  document.querySelectorAll('[data-count]').forEach((button) => {
    button.addEventListener('click', () => {
      teamCount = Number(button.dataset.count)
      renderSelection()
    })
  })
}

function renderSelection() {
  const order = teamOrder()
  app.innerHTML = `
    <main class="selection-only">
      ${charView !== null ? charScreenHtml() : `
      <section class="selection-board-art" aria-label="퀴즈선택창">
        <button class="char-tab" data-char-nav="rounds" type="button">🔮 캐릭터 선택</button>
        <div class="level-legend"><span class="easy">쉬움 8점</span><span class="normal">보통 10점</span><span class="hard">어려움 12점</span></div>
        ${fields.map((field) => `
          <div class="field-number-list field-${field.id}-numbers">
            ${Array.from({ length: 16 }, (_, i) => i + 1).map((number) => {
              const key = `${field.id}-${number}`
              const level = questionLevel(key)
              return `<button class="plain-number level-${level.className} ${used.has(key) ? 'used' : ''}" data-key="${key}" title="${level.name} ${level.points}점" ${used.has(key) ? 'disabled' : ''}>${number}</button>`
            }).join('')}
          </div>
        `).join('')}
      </section>`}

      <aside class="teacher-panel" aria-label="교사용 점수판">
        <div class="teacher-head">
          <strong>교사용 점수판</strong>
          <div>
            <button class="bank-open" type="button">문제 관리</button>
            <button class="reset-class" type="button">새 게임</button>
          </div>
        </div>

        <div class="round-control">
          <button data-round="-1" type="button">이전 라운드</button>
          <b><span id="round-label">${round}</span>라운드</b>
          <button data-round="1" type="button">다음 라운드</button>
        </div>

        <div class="team-count-control">
          <span>모둠 수</span>
          ${[1,2,3,4,5,6].map((count) => `<button class="team-count ${teamCount === count ? 'active' : ''}" data-team-count="${count}" type="button">${count}</button>`).join('')}
        </div>

        <div class="teacher-team-list">
          ${Array.from({ length: teamCount }, (_, index) => `
            <section class="teacher-team ${index === judgeTeamIndex ? 'current' : ''} ${answeredTeams.has(index) ? 'answered' : ''}">
              <div class="team-title"><b>${index + 1}조${answeredTeams.has(index) ? ' <i>✓ 풀이 완료</i>' : ''}</b><strong>${scores[index]}점</strong></div>
              <label>스킬
                <select class="team-skill" data-team="${index}">
                  ${['선택 안함','부활','흡수','저격','충격파','폭주','현자의 속삭임'].map((skill) => `<option ${teamSkills[index] === skill ? 'selected' : ''}>${skill}</option>`).join('')}
                </select>
              </label>
              ${['흡수', '저격'].includes(teamSkills[index]) ? `
                <label>대상
                  <select class="skill-target" data-team="${index}">
                    <option value="" ${skillTargets[index] === '' ? 'selected' : ''}>대상 선택</option>
                    ${Array.from({ length: teamCount }, (_, target) => target).filter((target) => target !== index).map((target) => `<option value="${target}" ${skillTargets[index] === String(target) ? 'selected' : ''}>${target + 1}조</option>`).join('')}
                    ${teamSkills[index] === '저격' ? `<option value="none" ${skillTargets[index] === 'none' ? 'selected' : ''}>발동 안 함</option>` : ''}
                  </select>
                </label>` : ''}
            </section>`).join('')}
        </div>

        <div class="judge-box">
          <div class="judge-title">
            <b>답할 모둠</b>
            <select class="judge-team-select" aria-label="답할 모둠">
              <option value="-1" ${judgeTeamIndex === -1 ? 'selected' : ''}>모둠 선택</option>
              ${Array.from({ length: teamCount }, (_, index) => `<option value="${index}" ${index === judgeTeamIndex ? 'selected' : ''}>${index + 1}조${answeredTeams.has(index) ? ' (완료)' : ''}</option>`).join('')}
            </select>
          </div>
          <button class="judge correct" data-result="correct" type="button">정답 +스킬</button>
          <button class="judge wrong" data-result="wrong" type="button">오답</button>
          <button class="judge undo" data-result="undo" type="button">↩ 되돌리기</button>
        </div>

        <div class="score-log">
          <strong>최근 점수 기록</strong>
          ${scoreLogHtml()}
        </div>

      </aside>
    </main>
  `
  document.querySelectorAll('.plain-number').forEach((button) => {
    button.addEventListener('click', () => openQuestion(button.dataset.key))
  })

  document.querySelectorAll('[data-char-nav]').forEach((button) => {
    button.addEventListener('click', () => {
      charView = button.dataset.charNav === 'quiz' ? null : 0
      renderSelection()
    })
  })
  document.querySelectorAll('[data-char-round]').forEach((button) => {
    button.addEventListener('click', () => enterCharRound(Number(button.dataset.charRound)))
  })
  document.querySelectorAll('.flip-card').forEach((button) => {
    button.addEventListener('click', () => flipCard(Number(button.dataset.position)))
  })
  document.querySelector('.char-reshuffle')?.addEventListener('click', reshuffleCharRound)
  if (justFlipped !== null) {
    const card = document.querySelector(`.flip-card[data-position="${justFlipped}"]`)
    justFlipped = null
    requestAnimationFrame(() => requestAnimationFrame(() => card?.classList.add('flipped')))
  }

  document.querySelectorAll('[data-team-count]').forEach((button) => {
    button.addEventListener('click', () => setTeamCount(Number(button.dataset.teamCount)))
  })

  document.querySelectorAll('[data-round]').forEach((button) => {
    button.addEventListener('click', () => {
      const nextRound = Math.max(1, Math.min(4, round + Number(button.dataset.round)))
      // 다음 라운드로 넘어가면 스킬을 잊지 않도록 캐릭터 선택 화면을 바로 연다
      if (nextRound > round) {
        enterCharRound(nextRound)
        return
      }
      round = nextRound
      skillsUsed.clear()
      answeredTeams.clear()
      judgeTeamIndex = -1
      currentTeamIndex = 0
      selectionsInTeam = 0
      renderSelection()
    })
  })

  if (teacherPanelOpen) {
    document.querySelector('.teacher-panel').classList.add('open')
  }

  document.querySelectorAll('.team-skill').forEach((select) => {
    select.addEventListener('change', () => {
      const index = Number(select.dataset.team)
      teamSkills[index] = select.value
      skillTargets[index] = ''
      syncCharPick(index, select.value)
      teacherPanelOpen = true
      renderSelection()
    })
  })

  document.querySelectorAll('.skill-target').forEach((select) => {
    select.addEventListener('change', () => {
      skillTargets[Number(select.dataset.team)] = select.value
    })
  })

  document.querySelectorAll('[data-result]').forEach((button) => {
    button.addEventListener('click', () => applyTeacherResult(button.dataset.result))
  })

  document.querySelector('.judge-team-select').addEventListener('change', (event) => {
    setTurnTeam(Number(event.target.value))
  })

  document.querySelector('.reset-class').addEventListener('click', openResetDialog)
  document.querySelector('.bank-open').addEventListener('click', openQuestionBank)

  document.querySelectorAll('.teacher-team').forEach((card, index) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('.team-skill, .skill-target')) return
      setTurnTeam(index)
      teacherPanelOpen = true
    })
  })
}

let openQuestion = (key) => {
  activeQuestionKey = key
  const [fieldId, numberText] = key.split('-')
  const number = Number(numberText)
  const field = fields.find((item) => item.id === fieldId)
  const [question, options, answerIndex, hint] = questions[fieldId][number - 1]

  const overlay = document.createElement('div')
  overlay.className = 'quiz-overlay'
  overlay.innerHTML = `
    <article class="quiz-card" style="--accent:${field.accent}">
      <img class="card-art" src="${field.card}" alt="${field.name} 퀴즈 카드">
      <div class="quiz-content">
        <div class="quiz-meta"><span>${field.name} ${number}번 <em class="level-badge ${questionLevel(key).className}">${questionLevel(key).name} · ${questionLevel(key).points}점</em></span><strong class="quiz-team"></strong></div>
        <h1 class="${question.length > 60 ? 'very-long' : question.length > 35 ? 'long' : ''}">${question}</h1>
        <div class="answer-grid">
          ${options.map((option, index) => `<button class="answer-button" data-answer="${index}">${index + 1}. ${option}</button>`).join('')}
        </div>
        <p class="quiz-notice" hidden></p>
        ${hint ? `<button class="hint-button" type="button" hidden>💡 현자의 속삭임 · 힌트 보기</button><p class="hint-text" hidden>${hint}</p>` : ''}
        <button class="close-button" type="button">뒤로 가기</button>
      </div>
    </article>
  `
  document.body.appendChild(overlay)
  refreshQuizCard()

  overlay.querySelector('.hint-button')?.addEventListener('click', (event) => {
    event.currentTarget.hidden = true
    overlay.dataset.hintShown = 'true'
    overlay.querySelector('.hint-text').hidden = false
  })

  overlay.querySelectorAll('.answer-button').forEach((button) => {
    button.addEventListener('click', () => {
      if (overlay.dataset.answered || button.classList.contains('wrong')) return
      const notice = overlay.querySelector('.quiz-notice')
      // 부활권을 쓴 뒤 두 번째 선택은 처음 답한 모둠의 것으로 처리한다
      const revived = overlay.dataset.revived === 'true'
      const team = revived ? Number(overlay.dataset.team) : judgeTeamIndex
      const warning = revived ? '' : team < 0
        ? '교사용 점수판에서 답할 모둠을 먼저 고르세요.'
        : answeredTeams.has(team)
          ? `${team + 1}조는 이번 라운드에 이미 문제를 풀었어요. 답할 모둠을 다시 고르세요.`
          : needsTarget(team)
            ? `${team + 1}조는 ${teamSkills[team]} 스킬의 대상 모둠${teamSkills[team] === '저격' ? '(또는 발동 안 함)' : ''}을 교사용 점수판에서 먼저 고르세요.`
            : ''
      if (warning) {
        notice.textContent = warning
        notice.className = 'quiz-notice warn'
        notice.hidden = false
        return
      }
      const selected = Number(button.dataset.answer)
      const correct = selected === answerIndex

      // 부활: 첫 선택이 오답이면 점수 반영 없이 보기를 한 번 더 고른다
      if (!correct && !revived && teamSkills[team] === '부활' && !skillsUsed.has(team)) {
        overlay.dataset.revived = 'true'
        overlay.dataset.team = String(team)
        refreshQuizCard()
        button.classList.add('wrong', 'locked')
        notice.textContent = `🔥 부활! ${selected + 1}번은 오답이에요. 남은 보기 중에서 한 번 더 고르세요.`
        notice.className = 'quiz-notice warn'
        notice.hidden = false
        overlay.querySelector('.close-button').hidden = true
        return
      }

      overlay.dataset.answered = 'true'
      overlay.dataset.team = String(team)
      overlay.querySelector('.close-button').hidden = false
      refreshQuizCard()

      const before = scores[team]
      const level = questionLevel(key)
      if (revived) judgeTeamIndex = team
      applyTeacherResult(correct ? 'correct' : 'wrong', `${field.name} ${number}번(${level.name})${revived ? ' · 부활' : ''}`, revived)
      if (revived) skillsUsed.add(team)
      undoHistory[undoHistory.length - 1].question = { key, team }
      answeredTeams.add(team)
      used.add(key)
      saveUsed()
      renderSelection()
      const change = scores[team] - before
      notice.textContent = `${team + 1}조 ${change > 0 ? '+' : ''}${change}점 반영됨`
      notice.className = `quiz-notice ${correct ? 'good' : 'bad'}`
      notice.hidden = false

      overlay.querySelectorAll('.answer-button').forEach((item) => item.classList.add('locked'))
      overlay.querySelector(`[data-answer="${answerIndex}"]`).classList.add('correct')
      if (!correct) button.classList.add('wrong')

      const closeButton = overlay.querySelector('.close-button')
      closeButton.textContent = correct ? '정답 · 뒤로 가기' : '오답 · 뒤로 가기'
      closeButton.className = `close-button ${correct ? 'success' : 'failure'}`
    })
  })

  overlay.querySelector('.close-button').addEventListener('click', () => {
    overlay.remove()
    if (!overlay.dataset.answered) return
    judgeTeamIndex = -1

    if (answeredTeams.size >= teamCount) {
      round += 1
      skillsUsed.clear()
      answeredTeams.clear()

      if (round > 4) {
        round = 4
        showFinal()
        return
      }
      enterCharRound(round)
      return
    }

    renderSelection()
  })
}

function judgeAnswer(result) {
  const current = currentTeam()
  const teamElement = document.querySelector(`.teacher-team.current`)
  const judgeBox = document.querySelector('.judge-box')

  if (result === 'correct') {
    scores[current] += 1
    judgeBox.querySelector('.judge-title b').textContent = `${current + 1}조 판정`
    judgeBox.querySelector('.judge-title span').textContent = `다음 문제로 넘어갑니다`
  } else if (result === 'wrong') {
    judgeBox.querySelector('.judge-title b').textContent = `${current + 1}조 판정`
    judgeBox.querySelector('.judge-title span').textContent = `오답입니다. 다시 시도하세요`
  } else if (result === 'undo') {
    scores[current] = Math.max(0, scores[current] - 1)
    judgeBox.querySelector('.judge-title b').textContent = `${current + 1}조 판정 취소`
    judgeBox.querySelector('.judge-title span').textContent = `최근 판정을 취소했습니다`
  }

  teamElement.querySelector('strong').textContent = `${scores[current]}점`

  setTimeout(() => {
    judgeBox.querySelector('.judge-title b').textContent = `${current + 1}조 판정`
    judgeBox.querySelector('.judge-title span').textContent = `${selectionsInTeam + 1}/2번 문제`
  }, 2000)
}

function showFinal() {
  app.innerHTML = `
    <main class="selection-only final-state">
      <section class="final-card">
        <p>모둠 대항 퀴즈 종료</p>
        <h1>최종 점수</h1>
        ${scores.slice(0, teamCount).map((score, index) => `<div><b>${index + 1}조</b><strong>${score}점</strong></div>`).join('')}
        <button class="restart-button" type="button">새 게임</button>
      </section>
    </main>
  `
  // 새로운 반이면 푼 문제를 모두 풀어 주고, 같은 반이면 푼 문제를 계속 막아 둔다
  document.querySelector('.restart-button').addEventListener('click', openResetDialog)
}

function applyTeacherResult(result, source = '점수판 버튼', revived = false) {
  const team = judgeTeamIndex
  if (result !== 'undo' && team < 0) {
    window.alert('답할 모둠을 먼저 고르세요.')
    return
  }

  if (result === 'undo') {
    if (undoHistory.length === 0) return
    const previous = undoHistory.pop()
    scores.splice(0, scores.length, ...previous.scores)
    skillsUsed.clear()
    previous.skillsUsed.forEach((index) => skillsUsed.add(index))
    judgeTeamIndex = previous.judgeTeamIndex
    const lastEntry = scoreLog.find((entry) => !entry.undone)
    if (lastEntry) lastEntry.undone = true
    if (previous.question) {
      // 보기를 눌러 반영된 판정을 되돌리면 그 문제와 모둠 차례도 되살린다
      used.delete(previous.question.key)
      answeredTeams.delete(previous.question.team)
      saveUsed()
    }
    teacherPanelOpen = true
    renderSelection()
    return
  }

  undoHistory.push({
    scores: [...scores],
    skillsUsed: [...skillsUsed],
    judgeTeamIndex,
  })
  const scoresBefore = [...scores]

  if (result === 'correct') {
    const base = activeQuestionKey ? questionLevel(activeQuestionKey).points : 10
    const skill = teamSkills[team]
    let gained = skill === '폭주' ? base * 2 : base
    // 부활로 다시 골라 맞히면 배점에서 2점을 뺀다
    if (revived) gained -= 2

    if (skillsUsed.has(team)) {
      scores[team] += gained
    } else {
      // '발동 안 함'(none)이나 빈 값은 대상 없음으로 처리한다
      const target = /^\d+$/.test(skillTargets[team]) ? Number(skillTargets[team]) : -1
      const hasTarget = target >= 0 && target < teamCount && target !== team
      if (skill === '흡수') {
        if (hasTarget) {
          scores[target] -= 3
          gained += 3
        }
      }
      if (skill === '저격') {
        // 저격: 우리 모둠은 2점을 희생하고 대상 모둠은 10점 감점
        if (hasTarget) {
          scores[target] -= 10
          gained -= 2
        }
      }
      if (skill === '충격파') {
        for (let index = 0; index < teamCount; index += 1) {
          if (index !== team) scores[index] -= 3
        }
      }
      scores[team] += gained
      skillsUsed.add(team)
    }
  } else {
    const skill = teamSkills[team]
    if (skill === '폭주' && !skillsUsed.has(team)) {
      scores[team] -= 10
      skillsUsed.add(team)
    } else {
      // 흡수·저격·부활을 포함한 일반 오답은 기본 -5점
      scores[team] -= 5
    }
  }

  scoreLog.unshift({
    round,
    team,
    skill: teamSkills[team],
    source,
    correct: result === 'correct',
    changes: describeChanges(scoresBefore, team),
    undone: false,
  })
  renderSelection()
}

// ===== 문제 관리: 엑셀로 내려받기 / 불러오기 =====
function openQuestionBank() {
  const dialog = document.createElement('div')
  dialog.className = 'reset-dialog'
  const savedAt = questionSource.savedAt ? ` · ${new Date(questionSource.savedAt).toLocaleString('ko-KR')}` : ''
  dialog.innerHTML = `
    <div class="reset-box bank-box" role="dialog" aria-label="문제 관리">
      <h2>문제 관리</h2>
      <p class="bank-now">지금 쓰는 문제: <b>${questionSource.name}</b>${savedAt}</p>
      <button class="reset-option" data-bank="download" type="button"><b>📥 지금 문제를 엑셀로 내려받기</b><span>내려받은 파일을 고쳐서 다시 불러오면 돼요</span></button>
      <button class="reset-option" data-bank="upload" type="button"><b>📤 엑셀 파일 불러오기</b><span>분야마다 16문제 · 보기 4개 · 정답(보기 글자나 1~4)</span></button>
      ${questionSource.savedAt ? '<button class="reset-option" data-bank="default" type="button"><b>↺ 기본 문제로 되돌리기</b><span>불러온 문제를 지우고 처음 문제로</span></button>' : ''}
      <input class="bank-file" type="file" accept=".xlsx" hidden>
      <div class="bank-message" hidden></div>
      <button class="reset-cancel" type="button">닫기</button>
    </div>`
  document.body.appendChild(dialog)
  const message = dialog.querySelector('.bank-message')
  const show = (html, kind) => {
    message.innerHTML = html
    message.className = `bank-message ${kind}`
    message.hidden = false
  }
  dialog.querySelector('.reset-cancel').addEventListener('click', () => dialog.remove())

  dialog.querySelector('[data-bank="download"]').addEventListener('click', async () => {
    try {
      await downloadQuestions(questions, fields, questionLevel)
      show('엑셀 파일(모둠퀴즈_문제.xlsx)을 내려받았어요.', 'good')
    } catch (error) {
      show(`내려받기에 실패했어요: ${error.message}`, 'bad')
    }
  })

  const fileInput = dialog.querySelector('.bank-file')
  dialog.querySelector('[data-bank="upload"]').addEventListener('click', () => fileInput.click())
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0]
    fileInput.value = ''
    if (!file) return
    let result
    try {
      result = await readQuestionsFile(file, fields)
    } catch (error) {
      show(`엑셀 파일을 읽지 못했어요. .xlsx 파일인지 확인해 주세요. (${error.message})`, 'bad')
      return
    }
    if (result.errors) {
      const list = result.errors.slice(0, 8).map((line) => `<li>${line}</li>`).join('')
      const more = result.errors.length > 8 ? `<li>…외 ${result.errors.length - 8}개</li>` : ''
      show(`<b>고칠 곳이 ${result.errors.length}개 있어요. 문제는 바뀌지 않았어요.</b><ul>${list}${more}</ul>`, 'bad')
      return
    }
    if (!window.confirm(`'${file.name}'의 문제 ${fields.length * 16}개로 바꿀까요?\n지금까지 푼 문제 표시는 지워집니다.`)) return
    Object.assign(questions, result.questions)
    questionSource = { name: file.name, savedAt: Date.now() }
    localStorage.setItem(CUSTOM_KEY, JSON.stringify({ ...questionSource, questions: result.questions }))
    used.clear()
    saveUsed()
    dialog.remove()
    renderSelection()
    window.alert('새 문제로 바꿨어요.')
  })

  dialog.querySelector('[data-bank="default"]')?.addEventListener('click', () => {
    if (!window.confirm('기본 문제로 되돌릴까요? 불러온 문제와 푼 문제 표시가 지워집니다.')) return
    Object.assign(questions, JSON.parse(JSON.stringify(DEFAULT_QUESTIONS)))
    questionSource = { name: '기본 문제', savedAt: null }
    localStorage.removeItem(CUSTOM_KEY)
    used.clear()
    saveUsed()
    dialog.remove()
    renderSelection()
  })
}

function openResetDialog() {
  const dialog = document.createElement('div')
  dialog.className = 'reset-dialog'
  dialog.innerHTML = `
    <div class="reset-box" role="dialog" aria-label="새 게임">
      <h2>새 게임 시작</h2>
      <button class="reset-option" data-reset="new" type="button"><b>새로운 반</b><span>점수·스킬·푼 문제를 모두 지우고 처음부터</span></button>
      <button class="reset-option" data-reset="same" type="button"><b>같은 반 두 번째 게임</b><span>점수·스킬은 지우고, 이미 푼 문제는 그대로 막아 둡니다</span></button>
      <button class="reset-cancel" type="button">취소</button>
    </div>`
  document.body.appendChild(dialog)
  dialog.querySelector('.reset-cancel').addEventListener('click', () => dialog.remove())
  dialog.querySelectorAll('[data-reset]').forEach((button) => {
    button.addEventListener('click', () => {
      dialog.remove()
      resetGame(button.dataset.reset === 'new')
    })
  })
}

function resetGame(clearQuestions) {
  teamCount = 6
  round = 1
  currentTeamIndex = 0
  selectionsInTeam = 0
  judgeTeamIndex = -1
  answeredTeams.clear()
  skillDecided = false
  lastResult = null
  activeQuestionKey = null
  undoHistory = []
  scoreLog = []
  if (clearQuestions) {
    used.clear()
    saveUsed()
  }
  skillsUsed.clear()
  scores.length = 6
  scores.fill(0)
  teamSkills.length = 6
  teamSkills.fill('선택 안함')
  skillTargets.length = 6
  skillTargets.fill('')
  Object.keys(charRounds).forEach((key) => delete charRounds[key])
  charView = null
  teacherPanelOpen = true
  renderSelection()
}

function needsTarget(team) {
  return ['흡수', '저격'].includes(teamSkills[team]) && !skillsUsed.has(team) && skillTargets[team] === ''
}

// 교사가 고른 모둠을 지금 문제를 풀 차례로 만든다
function setTurnTeam(team) {
  syncJudgeTeam(team)
  refreshQuizCard()
}

// 열려 있는 문제 카드의 '몇 조 문제' 표시와 힌트 버튼을 지금 고른 모둠에 맞춘다
function refreshQuizCard() {
  const overlay = document.querySelector('.quiz-overlay')
  if (!overlay) return
  const team = overlay.dataset.answered || overlay.dataset.revived ? Number(overlay.dataset.team) : judgeTeamIndex
  const label = overlay.querySelector('.quiz-team')
  label.textContent = team < 0 ? '답할 모둠 선택 필요' : `${team + 1}조 문제`
  label.classList.toggle('empty', team < 0)
  const hintButton = overlay.querySelector('.hint-button')
  if (hintButton && !overlay.dataset.hintShown) {
    hintButton.hidden = team < 0 || teamSkills[team] !== '현자의 속삭임'
  }
}

function syncJudgeTeam(index) {
  judgeTeamIndex = index
  const judgeSelect = document.querySelector('.judge-team-select')
  if (judgeSelect) judgeSelect.value = String(index)
  document.querySelectorAll('.teacher-team').forEach((card, cardIndex) => {
    card.classList.toggle('current', cardIndex === index)
  })
}

teamCount = 6
renderSelection()
