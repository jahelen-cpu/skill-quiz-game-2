from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE
from pathlib import Path
from PIL import Image
import tempfile

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "public" / "assets"
OUT = ROOT / "모둠 스킬 퀴즈 설명서.pptx"
TMP = Path(tempfile.mkdtemp())

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

NAVY = RGBColor(15, 18, 46)
PANEL = RGBColor(31, 35, 73)
GOLD = RGBColor(255, 205, 92)
WHITE = RGBColor(255, 255, 255)
GRAY = RGBColor(213, 216, 232)


def png(name):
    """webp 그림을 PowerPoint가 읽을 수 있는 png로 바꿔 경로를 돌려준다."""
    src = ASSETS / name
    out = TMP / (src.stem + ".png")
    if not out.exists():
        Image.open(src).convert("RGB").save(out)
    return str(out)


def add_bg(slide, color=NAVY):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, prs.slide_height)
    shape.fill.solid(); shape.fill.fore_color.rgb = color
    shape.line.fill.background()


def textbox(slide, text, x, y, w, h, size=28, color=WHITE, bold=False, align=PP_ALIGN.LEFT):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame
    tf.clear(); tf.word_wrap = True
    for i, line in enumerate(text.split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = line
        p.alignment = align
        p.font.name = "Malgun Gothic"
        p.font.size = Pt(size)
        p.font.bold = bold
        p.font.color.rgb = color
    return box


def panel(slide, x, y, w, h):
    c = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    c.fill.solid(); c.fill.fore_color.rgb = PANEL
    c.line.color.rgb = GOLD; c.line.width = Pt(2)
    return c


def title(slide, text, subtitle=None):
    textbox(slide, text, 0.65, 0.42, 12.0, 0.6, 30, GOLD, True)
    if subtitle:
        textbox(slide, subtitle, 0.68, 1.0, 11.8, 0.4, 15, WHITE)


def new_slide():
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_bg(slide)
    return slide


SKILLS = [
    ("부활", "skill-revive.webp", "오답이면 보기를 한 번 더 선택",
     "처음 고른 보기가 틀리면 부활권이 발동해 남은 보기 중에서 한 번 더 고릅니다. 다시 골라 맞히면 배점에서 2점을 뺀 점수(6·8·10점), 또 틀리면 −5점입니다."),
    ("흡수", "skill-absorb.webp", "정답 점수 +3점, 지정한 모둠 −3점",
     "문제를 맞히면 지정한 모둠에서 3점을 빼앗아 옵니다. 예) 보통 문제 10점 + 빼앗은 3점 = 13점"),
    ("저격", "skill-sniper.webp", "정답 시 우리 −1점, 지정한 모둠 −6점",
     "문제를 맞히면 1점을 희생하고 지정한 모둠의 점수를 6점 깎습니다. 예) 보통 문제 10점 − 1점 = 9점, 대상 모둠 −6점. 원하지 않으면 '발동 안 함'을 고를 수 있습니다."),
    ("충격파", "skill-shockwave.webp", "정답 점수 + 다른 모든 모둠 −3점",
     "문제를 맞히면 배점만큼 얻고, 나머지 모든 모둠의 점수가 3점씩 깎입니다."),
    ("폭주", "skill-rampage.webp", "정답 점수 2배 / 오답 −10점",
     "쉬움 16점 · 보통 20점 · 어려움 24점을 얻습니다. 대신 틀리면 −10점을 받습니다."),
    ("현자의 속삭임", "skill-sage.webp", "문제 카드에서 힌트 보기",
     "이 스킬을 가진 모둠이 문제를 열면 카드에 '힌트 보기' 버튼이 나타나 짧은 힌트를 볼 수 있습니다."),
]

# 1 표지
slide = new_slide()
textbox(slide, "모둠 스킬 퀴즈 2탄", 0.8, 0.75, 11.7, 1.0, 46, GOLD, True, PP_ALIGN.CENTER)
textbox(slide, "6개 스킬 캐릭터 설명서", 0.8, 1.75, 11.7, 0.65, 28, WHITE, True, PP_ALIGN.CENTER)
for i, (_, img, _, _) in enumerate(SKILLS):
    slide.shapes.add_picture(png(img), Inches(0.9 + i * 1.95), Inches(3.0), width=Inches(1.75), height=Inches(1.85))
textbox(slide, "시사상식 · 과학 · 학교  |  4라운드 모둠 대항 · 라운드마다 캐릭터 카드를 뒤집어 스킬 결정", 1.0, 5.6, 11.3, 0.45, 18, GRAY, False, PP_ALIGN.CENTER)

# 2 기본 진행
slide = new_slide()
title(slide, "기본 진행 방식", "라운드마다 캐릭터를 뽑고, 모둠별로 문제 1개를 풉니다")
steps = [
    ("01", "캐릭터 선택", "화면에서 카드 1장을 뒤집어 이번 라운드 스킬 결정"),
    ("02", "답할 모둠·문제", "교사가 점수판에서 답할 모둠을 고르고 시사상식·과학·학교 중 문제 번호 선택"),
    ("03", "자동 판정", "보기를 누르면 정답·오답과 스킬 효과가 점수에 바로 반영"),
    ("04", "점수 확인", "교사용 점수판에서 모든 모둠 점수를 함께 확인"),
]
for i, (n, h, b) in enumerate(steps):
    x = 0.65 + i * 3.08
    panel(slide, x, 2.05, 2.7, 3.45)
    textbox(slide, n, x + 0.2, 2.25, 0.7, 0.55, 26, GOLD, True)
    textbox(slide, h, x + 0.2, 3.05, 2.3, 0.55, 20, WHITE, True)
    textbox(slide, b, x + 0.2, 3.72, 2.3, 1.4, 16, GRAY)
textbox(slide, "정답  쉬움 8점 · 보통 10점 · 어려움 12점   /   오답  −5점", 0.65, 5.85, 12.0, 0.55, 24, GOLD, True, PP_ALIGN.CENTER)
textbox(slide, "쉬움: 각 분야 1·2·9·10번   ·   어려움: 각 분야 7·8·15·16번   ·   퀴즈판 번호 색으로 표시", 0.65, 6.45, 12.0, 0.45, 16, GRAY, False, PP_ALIGN.CENTER)

# 3 캐릭터 선택 방법
slide = new_slide()
title(slide, "캐릭터 선택 방법", "다음 라운드로 넘어가면 자동으로 열립니다 (직접 열 때: 퀴즈 화면 왼쪽 위 '캐릭터 선택')")
for i in range(6):
    x = 0.75 + (i % 3) * 1.85
    y = 1.75 + (i // 3) * 2.2
    pic = png("skill-back.webp") if i != 4 else png("skill-sage.webp")
    slide.shapes.add_picture(pic, Inches(x), Inches(y), width=Inches(1.65), height=Inches(1.95))
rules = (
    "• 같은 뒷면 카드 6장이 놓입니다.\n"
    "• 차례인 모둠이 카드 1장을 고르면\n   뒤집히며 스킬 캐릭터가 나타납니다.\n"
    "• 고른 스킬은 점수판에 자동 입력됩니다.\n"
    "• 홀수 라운드는 1조부터,\n   짝수 라운드는 마지막 조부터 고릅니다.\n"
    "• 라운드마다 카드를 새로 섞으며, 직전 라운드와\n   같은 자리에 같은 캐릭터는 오지 않습니다.\n"
    "• 잘못 뽑았으면 점수판에서 스킬을 바꾸세요.\n   카드도 함께 바뀝니다. (다른 모둠 카드면 맞바꿈,\n   '선택 안함'이면 카드를 다시 덮음)"
)
textbox(slide, rules, 6.4, 1.6, 6.6, 4.8, 17, WHITE)
textbox(slide, "카드를 화면에서 뒤집기 때문에 각 모둠의 스킬은 모두에게 공개됩니다.", 0.65, 6.45, 12.0, 0.45, 17, GOLD, True, PP_ALIGN.CENTER)

# 4~9 스킬
for name, img, effect, rule in SKILLS:
    slide = new_slide()
    title(slide, name, "스킬 캐릭터")
    panel(slide, 0.65, 1.55, 12.0, 5.0)
    slide.shapes.add_picture(png(img), Inches(1.0), Inches(1.85), width=Inches(4.1), height=Inches(4.35))
    textbox(slide, "효과", 5.5, 2.0, 1.2, 0.4, 16, GRAY, True)
    textbox(slide, effect, 5.5, 2.4, 6.9, 1.1, 26, GOLD, True)
    textbox(slide, "설명", 5.5, 3.75, 1.2, 0.4, 16, GRAY, True)
    textbox(slide, rule, 5.5, 4.15, 6.9, 1.9, 20, WHITE)

# 10 마무리
slide = new_slide()
title(slide, "라운드 운영 요약")
summary = [
    "1  '캐릭터 선택'에서 라운드를 고르고 모둠별로 카드 1장 뒤집기",
    "2  흡수·저격은 문제를 풀기 전에 점수판에서 대상 지정 (저격은 '발동 안 함' 가능)",
    "3  점수판에서 답할 모둠 고르기 → 문제 풀기 → 점수 자동 반영",
    "    (모둠마다 1문제, 모든 모둠이 풀면 다음 라운드로)",
    "4  부활은 보기를 직접 눌러야 작동 (점수판 오답 버튼은 바로 −5점)",
    "5  잘못 눌렀으면 '되돌리기', 직접 판정은 점수판의 정답·오답 버튼",
    "6  4라운드 후 누적 점수가 가장 높은 모둠 우승",
    "7  '새 게임' → 새로운 반(모두 지움) / 같은 반(푼 문제는 막아 둠)",
    "8  점수가 이상하면 점수판 아래 '최근 점수 기록'에서 모둠별 점수 변화 확인",
    "9  '문제 관리' → 엑셀로 내려받아 고친 뒤 불러오면 새 문제로 바뀜",
]
textbox(slide, "\n".join(summary), 0.9, 1.5, 11.6, 4.7, 21, WHITE, True)
textbox(slide, "정답 8·10·12점(난이도별) · 오답 −5점 · 스킬로 점수가 달라집니다", 1.0, 6.25, 11.3, 0.5, 22, GOLD, True, PP_ALIGN.CENTER)

prs.save(OUT)
print(OUT)
