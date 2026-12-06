import { downloadQuestions, readQuestionsFile } from './questionBank.js'

const fields = [
  { id: 'environment', name: '환경', card: `${import.meta.env.BASE_URL}assets/card-1.png`, accent: '#4fb44f' },
  { id: 'science', name: '과학', card: `${import.meta.env.BASE_URL}assets/card-2.png`, accent: '#4aa4df' },
  { id: 'school', name: '학교', card: `${import.meta.env.BASE_URL}assets/card-3.png`, accent: '#d49a3a' },
]

const questions = {
  environment: [
    ["지구 평균 기온이 계속 올라갈 때 나타나는 현상으로 알맞은 것은?", ["해수면 상승", "해수면 하강", "극지방 빙하 증가", "극한 기후 감소"], 0, "빙하가 녹으면 바다는 어떻게 될까요?"],
    ["플라스틱 수거함에 넣으면 안 되는 것은?", ["헹군 샴푸 통", "헹군 요구르트 통", "헹군 칫솔", "헹군 펫트병"], 2, "여러 개가 합쳐있으면 일반쓰레기"],
    ["파리협정(2015)에서 지구 온도 상승을 산업화 이전보다 얼마 이내로 막기 위해 더 노력하기로 했을까요?", ["0.5℃", "1.5℃", "3℃", "4℃"], 1, "2℃보다 낮은 값이에요."],
    ["'지구의 날'은 언제일까요?", ["3월 22일", "4월 22일", "6월 5일", "9월 16일"], 1, "4월에 있어요."],
    ["세계 3대 환경 협약(1992년리우에서 시작한)에 속하지 않는 것은?", ["람사르 협약", "유엔기후변화협약", "생물다양성협약", "유엔사막화방지협약"], 0, "습지에 관한 협약을 생각해 보세요."],
    ["멸종위기 야생 동식물의 국제 거래를 규제하는 협약은?", ["UNFCCC", "CITES", "UNCCD", "Ramsar"], 1, "T는 Trade(거래)예요."],
    ["녹색연합 카드뉴스(2025년 7월)에서 소개한 전 세계 람사르 습지 수는?", ["1,538개소", "1,980개소", "2,538개소", "5,400개소"], 2, "2,000곳이 넘어요."],
    ["유엔사막화방지협약(UNCCD)이 채택된 해는?", ["1971년", "1980년", "1994년", "2001년"], 2, "기후변화협약 채택(1992년)보다 뒤예요."],
    ["지구 온난화를 일으키는 대표적인 온실가스는?", ["산소", "질소", "이산화탄소", "아르곤"], 2, "화석 연료를 태울 때 많이 나와요."],
    ["백두산에서 시작해 우리나라 산줄기의 뼈대를 이루는 백두대간이 끝나는 산은?", ["설악산", "한라산", "태백산", "지리산"], 3, "남쪽 지방의 큰 산이에요."],
    ["선진국에 온실가스를 줄일 의무를 처음으로 부여한 것은?", ["파리협정", "몬트리올 의정서", "교토의정서", "바젤 협약"], 2, "일본의 도시 이름이 들어가요."],
    ["오존층을 파괴하는 물질의 사용을 규제하기 위한 국제 약속은?", ["몬트리올 의정서", "교토의정서", "람사르 협약", "생물다양성협약"], 0, "캐나다의 도시 이름이에요."],
    ["우리나라에서 처음으로 람사르 습지에 등록된 곳은?", ["대암산 용늪", "창녕 우포늪", "순천만 갯벌", "제주 물영아리오름"], 0, "강원도 산 위의 늪이에요."],
    ["생물다양성협약이 생물다양성 보전과 함께 약속한 내용은?", ["사막에 도시 건설", "원자력 발전 확대", "야생동물 거래 자유화", "생물자원 이익의 공정한 나눔"], 3, "'공정'이 핵심이에요."],
    ["람사르 협약에 가입한 나라가 반드시 해야 하는 일은?", ["모든 습지를 국립공원으로 지정한다", "습지를 10곳 이상 새로 만든다", "1곳 이상의 습지를 람사르 습지 목록에 등록한다", "습지 출입을 영구히 금지한다"], 2, "최소한의 등록 의무가 있어요."],
    ["우리나라에서 협약이 발효된 순서가 가장 빠른 것은?", ["기후변화협약", "CITES", "생물다양성협약", "사막화방지협약"], 1, "영어예요"]
  ],
  science: [
    ["교류발전기를 개발하여 상용화한 사람의 이름은?", ["토마스 에디슨", "일론 머스크", "니콜라 테슬라", "벤자민 테슬라"], 2, "6글자입니다. 꼬마 OOO 소설"],
    ["북두칠성을 이루는 별이 아닌 것은?", ["두베", "스피카", "미자르", "페크다"], 1, "들어보지 못한 이름이에요."],
    ["1887년 3월, 발전기로 만든 전기로 우리나라 최초의 전등불을 밝힌 곳은?", ["창덕궁 인정전", "덕수궁 석조전", "경복궁 건청궁", "창경궁 명정전"], 2, "경복궁 안에 있어요."],
    ["교과서의 '에너지가 전환되고 보존되는 예' 탐구 활동에서, 예시로 설명해 놓은 전기 기구는?", ["선풍기", "세탁기", "텔레비전", "진공청소기"], 1, "빨래와 관련된 기구예요."],
    ["빗방울이 공기 저항을 받으며 일정한 속력으로 떨어지고 있다. 역학적 에너지는?", ["일정하다.", "감소한다.", "증가한다.", "알수없다."], 1, "공기 저항으로 손실돼요."],
    ["롤러코스터의 점검·보수를 위해 롤러코스터 옆에 설치되어 있는 것은?", ["점검용 승강기", "안전 그물", "작은 계단", "감시 카메라"], 2, "사람이 걸어서 올라가요."],
    ["아주 간단한 일을 쓸데없이 복잡하게 처리하는 기계를 그려 '최대의 노력, 최소의 성과'를 풍자한 미국 만화가는?", ["윌리엄 히스 로빈슨", "윈저 맥케이", "찰스 슐츠", "루브 골드버그"], 3, "골드버그 장치로 유명해요"],
    ["\"우주가 무한하고 별이 고르게 퍼져 있다면 밤하늘은 밝아야 한다\"는 역설의 이름은?", ["페르미역설", "올베르스 역설", "쌍둥이 역설", "제논의 역설"], 1, "길어요"],
    ["지구에서 별까지의 거리가 멀수록 연주 시차는 어떻게 될까요?", ["작아진다", "커진다", "변하지 않는다", "커졌다가 작아진다"], 0, "멀리 있는 물체일수록 위치 변화가 어떻게 보일까요?"],
    ["다음 중 표면 온도가 가장 높은 별의 색깔은?", ["청색", "적색", "황색", "주황색"], 0, "가스레인지의 뜨거운 불꽃색을 생각해 보세요."],
    ["다음 중 가장 온도가 높은 별은?", ["스피카", "나오스", "리겔", "직녀성(베가)"], 1, "ㄴ"],
    ["주황색 별들로만 짝지은 것은?", ["프로키온, 북극성", "태양, 카펠라", "베텔게우스, 안타레스", "아르크투루스, 알데바란"], 3, "태양은 노란색, 북극성은 흰색, 베텔게우스는 적색"],
    ["고대 그리스 학자인 히파르코스가 달까지의 거리를 측정할 때 이용한 현상은?", ["월식", "일식", "연주 시차", "금성의 태양면 통과"], 1, "태양이 가려지는 현상이에요."],
    ["다음 중 방출 성운은?", ["독수리성운", "런닝맨성운", "마녀머리성운", "바너드68"], 0, "새 이름이네요"],
    ["말머리 성운까지의 거리는?", ["150광년", "1,500광년", "15,000광년", "150,000광년"], 1, "천 자리 입니다."],
    ["어떤 별의 겉보기 등급은 1, 절대 등급은 -9입니다. 이 별의 거리는? (5등급 차 = 밝기 100배, 1 pc = 약 3.26광년)", ["약 326광년", "약 3260광년", "약 1000광년", "약 32600광년"], 1, "10등급차이는 10pc의 100배 거리네요"]
  ],
  school: [
    ["우리 학교는 직선 거리 상으로 다음 중 어느 전철역과 가장 가까운가?", ["미아역", "월곡역", "고려대역", "낙성대역"], 2, "대학교 이름"],
    ["우리 학교의 교화(학교를 상징하는 꽃)는?", ["진달래", "개나리", "코스모스", "목련"], 1, "봄에 피는 노란 꽃이에요."],
    ["우리 학교의 교목(학교를 상징하는 나무)은?", ["은행나무", "소나무", "느티나무", "잣나무"], 1, "사계절 푸른 나무예요."],
    ["다음 중 우리 학교 교훈이 아닌 것은?", ["올바른 사람이 되자", "따뜻한 사람이 되자", "끝을 맺는 사람이 되자", "앞서가는 사람이 되자"], 3, "교훈은 다섯 가지예요."],
    ["2021년 우리 학교는 무슨 표창을 받았을까요?", ["학생자치우수학교", "자유학기제우수학교", "방과후우수학교", "정보교육우수학교"], 1, "자유로워요"],
    ["우리학교의 인재상은 \"도전과 탐구를 실천하며 (  ______  )을 갖춘 학생\"입니다. (  ______  )에 들어갈 말은?", ["자기주도성", "바른 인성", "열린 마음", "학습 역량"], 2, "마음을 Open"],
    ["2026년 11월 2일 급식에 나오지 않았던 것은?", ["짜장잡채", "난자완스", "생일케잌", "갈비찜"], 1, "한식으로 나왔어요. 생일"],
    ["6·25 전쟁 중 우리 학교가 부산 보수공원에서 학교를 연 날은?", ["1951년 1월 4일", "1951년 8월 18일", "1950년 10월 2일", "1951년 2월 20일"], 3, "1951년 겨울이 끝날 무렵이에요."],
    ["우리 학교 교육과정에서 수업 1시간(교시)은 원칙적으로 몇 분일까요?", ["45분", "40분", "50분", "55분"], 0, "50분보다 짧아요."],
    ["2026학년도 3학년 1학기 협력종합예술활동에서 학생들이 함께 만든 것은?", ["뮤지컬", "벽화", "영화", "합창 음반"], 2, "카메라가 필요해요."],
    ["원래 남녀공학이었다가 여학생이 서울대학교사범대학부설여자중학교로 분리된 해는?", ["1954년", "1975년", "1969년", "2001년"], 2, "1960년대예요."],
    ["지금의 종암동으로 옮기기 전 우리 학교 교사(校舍)가 있던 곳은?", ["혜화동", "안암동", "청량리동", "용두동"], 3, "'용의 머리'라는 뜻의 동네예요."],
    ["우리 학교가 용두동에서 지금의 종암동 교사로 이전한 해는?", ["1975년", "1969년", "1985년", "1993년"], 0, "1970년대예요."],
    ["우리 학교 교가의 작사가는?", ["나운영", "최복현", "나운해", "최이현"], 1, "복이 많아요"],
    ["'국립서울대학교사범대학부속중학교'가 처음 창설된 년도는?", ["1948년", "1951년", "1954년", "1946년"], 3, "광복 이듬해"],
    ["1951년 8월 18일에 열린 제1회 졸업식의 졸업생은 몇 명이었을까요?", ["68명", "88명", "108명", "128명"], 1, "70명보다는 많고 100명보다는 작아요"]
  ],
}

// 기본 문제를 보관해 두고, 선생님이 불러온 문제가 있으면 그것을 쓴다
const DEFAULT_QUESTIONS = JSON.parse(JSON.stringify(questions))
const CUSTOM_KEY = 'skillQuiz.customQuestions'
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
const USED_KEY = 'skillQuiz.usedQuestions'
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
  { name: '힐러', img: 'skill-healer.webp' },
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
                  ${['선택 안함','부활','흡수','힐러','충격파','폭주','현자의 속삭임'].map((skill) => `<option ${teamSkills[index] === skill ? 'selected' : ''}>${skill}</option>`).join('')}
                </select>
              </label>
              ${teamSkills[index] === '흡수' ? `
                <label>대상
                  <select class="skill-target" data-team="${index}">
                    <option value="" ${skillTargets[index] === '' ? 'selected' : ''}>대상 선택</option>
                    ${Array.from({ length: teamCount }, (_, target) => target).filter((target) => target !== index).map((target) => `<option value="${target}" ${skillTargets[index] === String(target) ? 'selected' : ''}>${target + 1}조</option>`).join('')}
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
            ? `${team + 1}조는 ${teamSkills[team]} 스킬의 대상 모둠을 교사용 점수판에서 먼저 고르세요.`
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
      applyTeacherResult(correct ? 'correct' : 'wrong', `${field.name} ${number}번(${level.name})${revived ? ' · 부활' : ''}`)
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
        ${scores.map((score, index) => `<div><b>${index + 1}조</b><strong>${score}점</strong></div>`).join('')}
        <button class="restart-button" type="button">처음부터 다시 하기</button>
      </section>
    </main>
  `
  document.querySelector('.restart-button').addEventListener('click', () => {
    round = 1
    currentTeamIndex = 0
    selectionsInTeam = 0
    used.clear()
    skillsUsed.clear()
    scores.fill(0)
    renderSelection()
  })
}

function applyTeacherResult(result, source = '점수판 버튼') {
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

    if (skillsUsed.has(team)) {
      scores[team] += gained
    } else {
      const target = skillTargets[team] === '' ? -1 : Number(skillTargets[team])
      const hasTarget = target >= 0 && target < teamCount && target !== team
      if (skill === '흡수') {
        if (hasTarget) {
          scores[target] -= 5
          gained += 5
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
    if (skill === '힐러') {
      // 힐러 오답은 감점 없음
    } else if (skill === '폭주' && !skillsUsed.has(team)) {
      scores[team] -= 10
      skillsUsed.add(team)
    } else {
      // 흡수·부활을 포함한 일반 오답은 기본 -5점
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
  return teamSkills[team] === '흡수' &&!skillsUsed.has(team) && skillTargets[team] === ''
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
