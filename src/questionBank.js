// 문제 엑셀 파일 내려받기·불러오기
// 엑셀 형식: 분야 | 번호 | 난이도 | 문제 | 보기1 | 보기2 | 보기3 | 보기4 | 정답 | 힌트
// - 분야: 시사상식 / 과학 / 학교 (예전 파일의 '미션' 열도 인식)
// - 정답: 보기와 같은 글자, 또는 보기 번호(1~4)
// - 난이도 열은 참고용이며 불러올 때는 무시 (난이도는 번호로 정해짐)

const HEADERS = ['분야', '번호', '난이도', '문제', '보기1', '보기2', '보기3', '보기4', '정답', '힌트']
const QUESTIONS_PER_FIELD = 16

export async function downloadQuestions(questions, fields, levelOf) {
  const { default: writeExcelFile } = await import('write-excel-file/browser')
  const header = HEADERS.map((value) => ({ value, fontWeight: 'bold', backgroundColor: '#FFE699' }))
  const rows = [header]
  for (const field of fields) {
    questions[field.id].forEach(([question, options, answerIndex, hint], index) => {
      const number = index + 1
      rows.push([
        field.name,
        number,
        levelOf(`${field.id}-${number}`).name,
        question,
        ...options,
        options[answerIndex],
        hint || null,
      ])
    })
  }
  const columns = [{ width: 8 }, { width: 6 }, { width: 8 }, { width: 60 }, { width: 20 }, { width: 20 }, { width: 20 }, { width: 20 }, { width: 20 }, { width: 36 }]
  await writeExcelFile(rows, { columns, sheet: '문제', stickyRowsCount: 1 }).toFile('모둠퀴즈_문제.xlsx')
}

function cellText(value) {
  if (value === null || value === undefined) return ''
  if (value instanceof Date) return `${value.getFullYear()}년 ${value.getMonth() + 1}월 ${value.getDate()}일`
  return String(value).trim()
}

const squash = (text) => text.replace(/\s+/g, '')

export async function readQuestionsFile(file, fields) {
  const { readSheet } = await import('read-excel-file/browser')
  const rows = (await readSheet(file)).map((row) => row.map(cellText))
  return parseRows(rows, fields)
}

export function parseRows(rows, fields) {
  const errors = []
  const headerRow = rows.findIndex((row) => row.includes('문제'))
  if (headerRow < 0) {
    return { errors: ["첫 줄에 '문제', '보기1'~'보기4', '정답' 같은 제목이 있어야 해요."] }
  }
  const header = rows[headerRow].map(squash)
  const col = (...names) => header.findIndex((name) => names.includes(name))
  const c = {
    field: col('분야', '미션'),
    number: col('번호'),
    question: col('문제'),
    options: [1, 2, 3, 4].map((n) => col(`보기${n}`)),
    answer: col('정답'),
    hint: col('힌트'),
  }
  const missing = [
    c.field < 0 && '분야',
    c.options.some((index) => index < 0) && '보기1~보기4',
    c.answer < 0 && '정답',
  ].filter(Boolean)
  if (missing.length) return { errors: [`제목 줄에 ${missing.join(', ')} 열이 없어요.`] }

  const byName = Object.fromEntries(fields.flatMap((field) => [field.name, ...(field.aliases || [])].map((name) => [name, field])))
  const result = Object.fromEntries(fields.map((field) => [field.id, []]))
  const counters = Object.fromEntries(fields.map((field) => [field.id, 0]))
  const failed = Object.fromEntries(fields.map((field) => [field.id, new Set()]))

  rows.slice(headerRow + 1).forEach((row, offset) => {
    const line = headerRow + offset + 2
    const question = row[c.question] || ''
    if (!question) return
    const fieldName = row[c.field] || ''
    const field = byName[fieldName]
    if (!field) {
      errors.push(`${line}행: 분야 '${fieldName}'은(는) ${fields.map((f) => f.name).join('·')} 중 하나여야 해요.`)
      return
    }
    counters[field.id] += 1
    const number = c.number >= 0 && /^\d+$/.test(row[c.number] || '') ? Number(row[c.number]) : counters[field.id]
    const where = `${line}행 (${field.name} ${number}번)`
    if (number < 1 || number > QUESTIONS_PER_FIELD) {
      errors.push(`${where}: 번호는 1~${QUESTIONS_PER_FIELD} 사이여야 해요.`)
      return
    }
    const options = c.options.map((index) => row[index] || '')
    if (options.some((option) => !option)) {
      errors.push(`${where}: 보기 4개를 모두 채워 주세요.`)
      failed[field.id].add(number)
      return
    }
    const answerText = row[c.answer] || ''
    let answerIndex = options.findIndex((option) => squash(option) === squash(answerText))
    const asNumber = answerText.match(/^([1-4])\s*번?$/)
    if (answerIndex < 0 && asNumber) answerIndex = Number(asNumber[1]) - 1
    if (answerIndex < 0) {
      errors.push(`${where}: 정답 '${answerText}'이(가) 보기에 없어요. 보기와 똑같이 쓰거나 1~4 번호로 써 주세요.`)
      failed[field.id].add(number)
      return
    }
    if (result[field.id][number - 1]) {
      errors.push(`${where}: 같은 번호가 두 번 있어요.`)
      return
    }
    result[field.id][number - 1] = [question, options, answerIndex, row[c.hint] || '']
  })

  for (const field of fields) {
    const empty = Array.from({ length: QUESTIONS_PER_FIELD }, (_, i) => i + 1)
      .filter((n) => !result[field.id][n - 1] && !failed[field.id].has(n))
    if (empty.length) errors.push(`${field.name}: ${empty.join(', ')}번 문제가 없어요. (분야마다 ${QUESTIONS_PER_FIELD}문제 필요)`)
  }
  return errors.length ? { errors } : { questions: result }
}
