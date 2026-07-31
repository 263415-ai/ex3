# CSS 커스터마이징 가이드

이 문서는 `style.css` 파일을 나만의 스타일로 바꾸는 방법을 안내합니다.
어렵지 않아요! `style.css` 맨 위에 있는 `:root { ... }` 부분만 알면 됩니다.

## 1. 색상 바꾸기

`style.css` 상단의 아래 부분을 찾으세요.

```css
:root {
    --color-primary: #4f46e5;   /* 포인트 색상 (헤더 배경, 아이콘 등) */
    --color-secondary: #fbbf24; /* 보조 색상 (강조, 밑줄 등) */
    --color-bg: #ffffff;        /* 배경색 */
    --color-text: #222222;      /* 기본 글자색 */
    --color-muted: #666666;     /* 흐린 글자색 */
}
```

`#`으로 시작하는 값(색상 코드)만 바꾸면 사이트 전체 색이 한 번에 바뀝니다.

### 색상 코드 고르는 법
1. 구글에서 "color picker"를 검색하면 나오는 색상 선택기를 사용하세요.
2. 원하는 색을 클릭하면 `#a1b2c3` 같은 코드가 나옵니다. 그 코드를 그대로 복사해서 붙여넣으세요.
3. 추천 조합 예시:
   - 차분한 느낌: `--color-primary: #2563eb;` (파랑) + `--color-secondary: #f97316;` (주황)
   - 따뜻한 느낌: `--color-primary: #db2777;` (핑크) + `--color-secondary: #fbbf24;` (노랑)
   - 자연 느낌: `--color-primary: #15803d;` (초록) + `--color-secondary: #eab308;` (노랑)

## 2. 글꼴 바꾸기

```css
--font-main: 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif;
```

따옴표 안의 글꼴 이름만 바꾸면 됩니다. 예: `--font-main: '나눔고딕', sans-serif;`
(컴퓨터에 없는 글꼴을 적으면 그 다음 글꼴로 자동 대체되니 안심하세요.)

## 3. 카드 모서리 둥글기 바꾸기

```css
--radius: 12px;
```

숫자를 크게 하면(예: `24px`) 더 둥글어지고, `0px`으로 하면 각진 모양이 됩니다.

## 4. 관심분야 카드 개수 바꾸기

`index.html`의 `.card-grid` 안에서 `<div class="card">...</div>` 덩어리를
복사해서 붙여넣으면 카드가 늘어납니다. 지워도 됩니다. CSS를 건드릴 필요는 없어요 —
`grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));` 코드가 카드 개수에 맞게
자동으로 줄을 맞춰줍니다.

## 5. 자주 하는 실수

- 세미콜론(`;`)을 빼먹으면 그 아래 스타일이 전부 깨질 수 있어요.
- 색상 코드 앞의 `#`을 빼먹지 않도록 주의하세요.
- 저장(Ctrl+S) 후 브라우저를 새로고침(F5)해야 변경 사항이 보입니다.

## 6. 더 해보고 싶다면 (심화)

- `.card:hover`의 `transform: translateY(-4px);` 숫자를 바꿔서 마우스를 올렸을 때
  카드가 얼마나 움직이는지 조절해보세요.
- `js/main.js`의 TODO 11 도전 과제에 도전해보세요.
