# 이태우 포트폴리오 웹사이트

외부 라이브러리 없이 순수 HTML, CSS, JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 공개 저장소 목록을 불러와 프로젝트 섹션에 보여주고, 언어별로 골라 볼 수 있습니다.

- 배포 URL: https://felix203.github.io/Basic-1-1/
- 저장소 URL: https://github.com/felix203/Basic-1-1

## 목차

1. [프로젝트 소개](#1-프로젝트-소개): 사용 기술, 파일 역할, 실행 방법
2. [요구사항 확인표](#2-요구사항-확인표): 요구사항마다 구현 내용과 확인할 위치
3. [화면](#3-화면): 데스크톱, 다크 모드, 모바일, 상태별 화면
4. [기능](#4-기능): 기능별 동작, 스크롤 기준값, 테마, 폼 검증
5. [HTML 설계](#5-html-설계): 시맨틱 태그, 이미지 설명, 폼 라벨
6. [CSS 설계](#6-css-설계): 모바일 퍼스트, Flexbox와 Grid, CSS 변수
7. [JavaScript 설계](#7-javascript-설계): 이벤트 연결, 상태와 렌더링, ES6+ 문법
8. [GitHub API 연동](#8-github-api-연동): 요청 흐름, 언어별 필터, 상태 전환 조건

## 1. 프로젝트 소개

### 사용 기술

- HTML: 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS: CSS 변수, Flexbox, Grid, 미디어 쿼리, 모바일 퍼스트
- JavaScript(ES6+): DOM 조작, 이벤트, `fetch`, `async/await`, 배열 메서드(`map`, `filter`, `forEach`), Intersection Observer, 로컬스토리지
- GitHub REST API, GitHub Pages
- 웹 폰트: Google Fonts(나눔고딕코딩, IBM Plex Sans KR)

React, jQuery, Bootstrap 같은 외부 라이브러리는 사용하지 않았습니다.

### 폴더 구조와 파일 역할

```text
Basic-1-1/
├── index.html            메인 페이지
├── css/
│   └── style.css         스타일시트
├── js/
│   └── main.js           상태, 이벤트, 렌더링
├── images/
│   ├── profile.svg       로고 겸 프로필 이미지
│   └── screenshots/      README용 스크린샷
└── README.md
```

| 파일 | 맡은 일 | 맡지 않는 일 |
| --- | --- | --- |
| `index.html` | 섹션 구조, 글, 폼 요소 | 색상이나 크기, 클릭 동작 (`style`, `onclick` 속성 없음) |
| `css/style.css` | 색상, 배치, 반응형, hover와 애니메이션 모양 | 언제 바뀔지 판단하는 일 |
| `js/main.js` | 이벤트를 받아 상태를 바꾸고 화면에 반영 | 색상이나 크기를 직접 지정하는 일 (클래스와 속성만 바꿈) |

### 실행 방법

1. VS Code에서 이 폴더를 엽니다.
2. 확장 프로그램 Live Server를 설치합니다.
3. `index.html`을 마우스 오른쪽 버튼으로 누르고 **Open with Live Server**를 선택합니다.

## 2. 요구사항 확인표

"확인할 위치"의 번호는 각 파일의 주석에 적힌 구역 번호입니다. 예를 들어 `main.js` 5는 `js/main.js`의 "5. 햄버거 메뉴" 구역입니다.

### 기능 요구사항

| 분류 | 요구사항 | 구현 내용 | 확인할 위치 |
| --- | --- | --- | --- |
| 기본 구성 | HTML, CSS, JS, 이미지 분리 | `index.html`, `css/`, `js/`, `images/`로 분리 | [파일 역할](#폴더-구조와-파일-역할) |
| HTML | 시맨틱 태그 | 태그 6개를 역할에 맞게 사용 | [선택 기준](#시맨틱-태그-선택-기준) |
| HTML | 필수 섹션과 앵커 메뉴 | Hero, 소개, 기술, 프로젝트, 문의, Footer. 메뉴가 각 섹션으로 연결 | 사이트, `index.html` |
| HTML | 이미지 `alt`, 폼 `label` | 모든 이미지와 입력칸에 적용 | [이미지 설명과 폼 라벨](#이미지-설명과-폼-라벨) |
| CSS | CSS 변수, 다크 모드 변수 | `:root`와 `[data-theme="dark"]` | `style.css` 1 |
| CSS | 네비게이션 Flexbox, 카드 Grid | Flexbox로 좌우 배치, `auto-fit`과 `minmax`로 카드 배치 | [나눈 기준](#flexbox와-grid를-나눈-기준), `style.css` 4, 8 |
| CSS | 모바일 퍼스트, 768px, 1024px | 기본이 모바일, `min-width` 미디어 쿼리로 확장 | [선택한 이유](#모바일-퍼스트를-선택한-이유), `style.css` 12, 13 |
| CSS | hover, transition, box-shadow | 버튼과 카드에 적용 | 사이트에서 마우스 올리기, `style.css` 3, 8 |
| JS 기초 | `defer`, `const`와 `let`, `addEventListener` | `var`와 `onclick` 없이 작성 | [이벤트 연결](#요소-선택부터-이벤트-연결까지), `main.js` 10 |
| 인터랙션 | 햄버거 메뉴 | `classList.toggle('active')` | 폭 768px 미만, `main.js` 5 |
| 인터랙션 | 부드러운 스크롤 | CSS `scroll-behavior: smooth` | 메뉴 클릭, `style.css` 2 |
| 인터랙션 | 맨 위로 버튼, 네비게이션 배경 변경 | 300px, 60px 기준 | [스크롤 기준값](#스크롤-기준값), `main.js` 6 |
| 인터랙션 | 다크 모드 저장 | 로컬스토리지에 저장 | 전환 후 새로고침, `main.js` 4 |
| 인터랙션 | 스크롤 애니메이션 | Intersection Observer, threshold 0.2 | 스크롤, `main.js` 7 |
| 폼 | 필수값과 이메일 검증, 에러 위치, 성공 메시지 | 입력칸 바로 아래에 에러 표시 | [검증 흐름](#문의-폼-검증-흐름), [폼 에러 화면](#상태별-화면), `main.js` 9 |
| ES6+ | 화살표 함수, 템플릿 리터럴, 구조분해 할당, 배열 메서드 | 카드 생성과 폼 검증에 사용 | [문법을 쓴 이유](#es6-문법을-쓴-이유), `main.js` 8 |
| API | `fetch`, `async/await`, `try/catch` | 저장소 목록 요청 | [요청 흐름](#요청부터-화면까지), `main.js` 8 |
| API | 로딩, 성공, 에러, 빈 상태 | 상태마다 다른 화면, 에러에는 다시 시도 버튼 | [상태별 화면](#상태별-화면) |
| 상태 관리 | 이벤트 → 상태 → 화면 흐름 3가지 이상 | 테마, 메뉴, 스크롤, 프로젝트, 폼의 5가지 | [대응표](#이벤트--상태--렌더링) |
| 배포 | GitHub Pages | 배포 URL에서 동작 확인 | https://felix203.github.io/Basic-1-1/ |
| 보너스 | 프로젝트 필터링 | 언어별 필터 버튼, `filter` 사용 | [언어별 필터](#언어별-필터-보너스-과제), `main.js` 8 |

보너스 과제 중 프로젝트 필터링만 구현했습니다. 타이핑 효과, 폼 실제 전송, 시스템 다크 모드 감지는 구현하지 않았습니다.

### 과제 목표별 설명 위치

| 설명할 수 있어야 하는 것 | 설명 위치 |
| --- | --- |
| 시맨틱 태그를 쓰는 이유와 구조를 설계한 기준 | [시맨틱 태그 선택 기준](#시맨틱-태그-선택-기준) |
| Flexbox와 Grid의 차이와 선택 기준 | [Flexbox와 Grid를 나눈 기준](#flexbox와-grid를-나눈-기준) |
| `querySelector`로 선택하고 `addEventListener`로 연결하는 흐름 | [요소 선택부터 이벤트 연결까지](#요소-선택부터-이벤트-연결까지) |
| 화살표 함수, 구조분해 할당, `map`과 `filter`가 필요한 이유 | [ES6+ 문법을 쓴 이유](#es6-문법을-쓴-이유) |
| `fetch`와 `async/await`, 로딩·성공·실패 표현 | [요청부터 화면까지](#요청부터-화면까지), [상태별 전환 조건](#상태별-전환-조건) |
| 이벤트 → 상태 변경 → DOM 업데이트 연결 | [이벤트 → 상태 → 렌더링](#이벤트--상태--렌더링) |

## 3. 화면

### 데스크톱

![데스크톱 첫 화면](images/screenshots/desktop.png)

![데스크톱 프로젝트 섹션](images/screenshots/desktop-projects.png)

### 다크 모드

![다크 모드 첫 화면](images/screenshots/dark.png)

![다크 모드 프로젝트 섹션](images/screenshots/dark-projects.png)

### 모바일

| 첫 화면 | 햄버거 메뉴 | 프로젝트 |
| --- | --- | --- |
| ![모바일 첫 화면](images/screenshots/mobile.png) | ![모바일 메뉴가 열린 화면](images/screenshots/mobile-menu.png) | ![모바일 프로젝트 섹션](images/screenshots/mobile-projects.png) |

### 상태별 화면

평소 접속으로는 보기 어려운 화면입니다. 성공 상태는 위의 프로젝트 섹션 화면과 같습니다.

| 로딩 | 에러 (요청 한도 초과) |
| --- | --- |
| ![로딩 중 스피너가 보이는 화면](images/screenshots/state-loading.png) | ![에러 안내와 다시 시도 버튼이 보이는 화면](images/screenshots/state-error.png) |

| 빈 상태 | 폼 에러 |
| --- | --- |
| ![표시할 프로젝트가 없다는 안내 화면](images/screenshots/state-empty.png) | ![입력칸 아래에 에러 메시지가 표시된 문의 폼](images/screenshots/form-error.png) |

## 4. 기능

### 기능별 동작

| 기능 | 동작 | 화면 변화 |
| --- | --- | --- |
| 반응형 | 기본은 모바일 화면이고 768px(태블릿), 1024px(데스크톱)에서 배치가 바뀝니다. | 햄버거 버튼이 가로 메뉴로 바뀌고, 소개·기술·프로젝트의 열이 늘어납니다. |
| 햄버거 메뉴 | 768px 미만에서 버튼을 누르면 열리고, 다시 누르거나 항목을 고르면 닫힙니다. | 헤더 아래에 메뉴 창이 나타나거나 사라집니다. |
| 부드러운 스크롤 | 메뉴를 누르면 해당 섹션으로 이동합니다. | 화면이 한 번에 튀지 않고 미끄러지듯 움직입니다. |
| 네비게이션 배경 | 60px 이상 스크롤하면 바뀝니다. | 투명한 헤더에 배경색과 그림자가 생깁니다. |
| 맨 위로 버튼 | 300px 이상 스크롤하면 나타납니다. | 오른쪽 아래에 노란 버튼이 보이고, 누르면 맨 위로 올라갑니다. |
| 스크롤 애니메이션 | 프로필 이미지, 기술 4개, 프로젝트 카드, 문의 폼이 20% 이상 보이면 시작합니다. | 터미널이 한 줄씩 출력하듯 위에서부터 그려집니다. |
| 다크 모드 | 버튼으로 전환하며, 로컬스토리지에 저장되어 새로고침해도 유지됩니다. | 전체 색상과 버튼 글자("어둡게", "밝게")가 바뀝니다. |
| 프로젝트 목록 | GitHub API에서 저장소를 최근 커밋순으로 불러옵니다. | 로딩, 성공, 에러, 빈 상태에 맞는 화면이 나옵니다. |
| 언어별 필터 | 버튼을 누르면 고른 언어의 저장소만 보여줍니다. | 고른 버튼이 강조되고 카드 목록이 바뀝니다. |
| 문의 폼 | 빈칸과 이메일 형식을 검사하고, 에러를 입력칸 바로 아래에 표시합니다. 실제 메일은 발송하지 않습니다. | 잘못된 칸의 테두리가 빨갛게 바뀌고 안내 문구가 나타납니다. |

운영체제에서 "동작 줄이기"를 켠 사용자에게는 부드러운 스크롤과 애니메이션을 끕니다. 화면이 한 번에 이동한다면 이 설정이 켜져 있는지 확인해 주세요. (Windows: 설정 → 접근성 → 시각 효과 → 애니메이션 효과)

### 스크롤 기준값

기준값은 `js/main.js` 맨 위에 상수로 모아 두었습니다.

| 항목 | 값 | 상수 |
| --- | --- | --- |
| 네비게이션 배경색 변경 | 60px 이상 | `HEADER_SCROLL_POINT` |
| 맨 위로 버튼 표시 | 300px 이상 | `SCROLL_TOP_POINT` |
| 스크롤 애니메이션 시작(threshold) | 0.2 | `REVEAL_THRESHOLD` |

### 처음 열 때 테마를 정하는 순서

1. `loadTheme()`이 로컬스토리지의 `theme` 값을 읽습니다.
2. 값이 `dark`면 다크 모드, 저장된 값이 없거나 읽을 수 없으면 라이트 모드로 정합니다.
3. `renderTheme()`이 `<html data-theme="...">`을 바꾸고, CSS 변수가 그 테마의 색으로 교체됩니다.

첫 방문에는 저장된 선택이 없으므로 라이트 모드를 기본값으로 두었습니다.

### 문의 폼 검증 흐름

1. 제출 버튼을 누르기 전에는 입력을 방해하지 않도록 에러를 보여주지 않습니다.
2. 제출하면 `event.preventDefault()`로 새로고침을 막고 세 칸을 모두 검사합니다. 에러가 있으면 첫 번째 잘못된 칸으로 커서를 옮깁니다.
3. 에러가 난 뒤에는 `input` 이벤트마다 그 칸을 즉시 다시 검사합니다. 올바르게 고치는 순간 에러가 사라집니다.
4. 모두 통과하면 폼을 비우고 성공 메시지를 보여줍니다.

## 5. HTML 설계

### 시맨틱 태그 선택 기준

`div`는 모양을 잡을 때만 쓰고, 영역의 역할이 분명하면 그 역할에 맞는 태그를 골랐습니다.
화면 낭독기와 검색 엔진이 페이지 구조를 이해할 수 있고, 코드를 읽을 때도 어디가 어떤 영역인지 바로 보입니다.

| 태그 | 사용한 곳 | 고른 이유 |
| --- | --- | --- |
| `header` | 상단 고정 영역 | 로고와 메뉴처럼 페이지를 소개하고 안내하는 머리말이라서 |
| `nav` | 로고와 메뉴 | 페이지 안을 이동하는 링크 모음이라서. 낭독기 사용자가 메뉴로 바로 갈 수 있음 |
| `main` | Hero부터 문의까지 | 이 페이지의 핵심 내용이라서. 한 페이지에 한 번만 사용 |
| `section` | Hero, 소개, 기술, 프로젝트, 문의 | 주제가 다른 묶음이라서. 각각 제목(`h1`, `h2`)이 있고 메뉴 링크의 도착 지점이 됨 |
| `article` | 프로젝트 카드 | 카드 하나만 떼어 놓아도 뜻이 통하는 독립된 내용이라서 |
| `footer` | 저작권, GitHub 링크 | 본문이 아니라 사이트에 대한 부가 정보라서 |

소개의 소속·목표 목록은 "이름과 값"의 짝이라 `dl`, `dt`, `dd`를, 기술 목록은 순서가 없어 `ul`을 썼습니다.

### 이미지 설명과 폼 라벨

| 요소 | 적용 내용 | 이유 |
| --- | --- | --- |
| 로고 이미지 | `alt="TW 로고"` | 이미지를 볼 수 없어도 무엇인지 알 수 있게 하기 위해 |
| 프로필 이미지 | `alt="이태우의 이니셜 TW를 노란 픽셀 블록으로 그린 파란 터미널 화면"` | 사진이 아니라 그래픽이므로 어떤 모습인지 설명 |
| 이름, 이메일, 메시지 입력칸 | `<label for="name">`과 `id="name"`처럼 `for`와 `id`를 일치시킴 | 라벨을 눌러도 입력칸이 선택되고, 낭독기가 칸의 이름을 읽어 줌 |
| 에러 메시지 | `aria-describedby`로 입력칸과 연결 | 낭독기가 입력칸과 함께 에러 내용도 읽어 줌 |

## 6. CSS 설계

### 모바일 퍼스트를 선택한 이유

미디어 쿼리 밖의 기본 스타일이 모바일용이고, `min-width: 768px`(태블릿)와 `min-width: 1024px`(데스크톱)에서 필요한 규칙만 더합니다.

- 성능: 모바일은 기본 스타일만 적용하면 끝납니다. 데스크톱 스타일을 먼저 적용했다가 다시 덮어쓰는 계산이 없어서, 성능이 낮은 휴대폰에서 더 가볍게 그려집니다.
- 관리: 좁은 화면의 단순한 한 줄 배치에서 시작해 넓어질 때 열을 늘리기만 하므로, 되돌리는 코드가 거의 없습니다.

### 뷰포트 메타와 미디어 쿼리의 역할

| 요소 | 역할 |
| --- | --- |
| `<meta name="viewport" content="width=device-width, initial-scale=1.0">` | 휴대폰이 페이지를 데스크톱 폭으로 그린 뒤 축소하지 않고, 실제 기기 폭으로 그리게 합니다. |
| `@media (min-width: ...)` | 그 폭을 기준으로 어떤 배치를 쓸지 고릅니다. |

뷰포트 메타가 없으면 휴대폰도 폭이 넓은 화면으로 계산되어 미디어 쿼리가 모바일 배치를 고르지 못합니다. 그래서 두 가지가 함께 있어야 합니다.

### Flexbox와 Grid를 나눈 기준

한 방향으로 늘어놓으면 Flexbox, 열을 맞춰야 하면 Grid를 썼습니다.

| 사용한 곳 | 방식 | 이유 |
| --- | --- | --- |
| 네비게이션 | Flexbox | 한 줄에서 로고는 왼쪽, 메뉴는 오른쪽으로 밀어내면 되므로 |
| Hero 버튼, 필터 버튼, Footer | Flexbox | 내용 길이만큼 자리를 차지하고, 좁아지면 다음 줄로 넘어가야 하므로 |
| 프로젝트 카드 안쪽 | Flexbox(세로) | 설명 길이가 달라도 언어와 날짜를 항상 카드 아래쪽에 붙이기 위해 |
| 프로젝트 카드 목록 | Grid | `repeat(auto-fit, minmax(...))`로 화면 폭에 맞춰 열 개수가 저절로 바뀌고 카드 폭이 같아야 하므로 |
| 소개, 기술 | Grid | 이미지와 글, 기술 4개를 정해진 열에 맞추기 위해 |

### CSS 변수 재사용 예시

색상, 폰트, 간격은 `:root`에 한 번만 정의하고 모든 곳에서 `var()`로 가져다 씁니다.

```css
:root                { --color-accent: #1c2fc4; }   /* 라이트 모드: 파랑 */
[data-theme="dark"]  { --color-accent: #ffe14d; }   /* 다크 모드: 노랑 */

.button              { background-color: var(--color-accent); }
.section-title::before,
.project-link        { color: var(--color-accent); }
.spinner             { border-top-color: var(--color-accent); }
```

`--color-accent` 하나가 버튼, 제목 기호, 프로젝트 이름, 스피너에 쓰입니다. 다크 모드는 변수 값만 바꾸므로 각 요소의 스타일을 다시 쓸 필요가 없습니다.
간격도 마찬가지로 768px 이상에서 `--space-section` 값 하나를 바꾸면 모든 섹션의 여백이 함께 넓어집니다.

## 7. JavaScript 설계

### 요소 선택부터 이벤트 연결까지

햄버거 메뉴를 예로 들면 다음 순서로 동작합니다. (`js/main.js`에서 핵심만 줄인 코드입니다.)

```js
// 1. 요소 선택
const menuButton = document.querySelector('.menu-button');
const navMenu = document.querySelector('.nav-menu');

// 2. 상태를 보고 화면을 그리는 함수
const renderMenu = () => {
  navMenu.classList.toggle('active', state.isMenuOpen);
};

// 3. 이벤트가 일어나면 상태를 바꾸고 화면을 다시 그리는 함수
const handleMenuClick = () => {
  state.isMenuOpen = !state.isMenuOpen;
  renderMenu();
};

// 4. 버튼과 함수를 연결
menuButton.addEventListener('click', handleMenuClick);
```

- `querySelector`는 CSS 선택자로 처음 맞는 요소 하나를, `querySelectorAll`은 맞는 요소 전부를 찾습니다. 메뉴 링크처럼 여러 개면 `querySelectorAll`로 찾아 `forEach`로 하나씩 연결했습니다.
- `addEventListener`에는 함수를 실행한 결과가 아니라 함수 자체를 넘깁니다. 그래서 `handleMenuClick()`이 아니라 `handleMenuClick`이라고 씁니다.
- `<script src="js/main.js" defer>`로 연결해 HTML을 모두 읽은 뒤 실행됩니다. 먼저 실행되면 요소가 아직 없어서 `querySelector`가 `null`을 돌려줍니다.

### `onclick` 대신 `addEventListener`를 쓴 이유

- 유지보수: HTML은 구조, JavaScript는 동작만 맡습니다. 동작을 바꿀 때 HTML을 건드리지 않아도 되고, 연결된 이벤트를 `main.js`의 "이벤트 연결" 한곳에서 모두 볼 수 있습니다.
- 안전한 범위: 인라인 `onclick`에서 부르는 함수는 전역에 있어야 해서 이름이 겹칠 위험이 있습니다.
- 확장: 한 요소에 같은 이벤트를 여러 개 연결할 수 있고, `{ passive: true }` 같은 옵션도 줄 수 있습니다.
- 동적 요소: 다시 시도 버튼과 필터 버튼은 나중에 만들어지므로, 항상 있는 부모 요소에 이벤트를 한 번만 연결해 처리합니다(이벤트 위임).

### 이벤트 → 상태 → 렌더링

테마, 메뉴, 스크롤 표시, 프로젝트 목록, 폼 메시지의 5가지 기능은 같은 순서로 동작합니다.
이벤트 함수는 화면을 직접 고치지 않고 `state` 객체만 바꾼 뒤 render 함수를 부르고, render 함수는 `state`를 보고 화면을 그립니다.

| 사용자 이벤트 | 이벤트 함수 | 바뀌는 상태 | 렌더 함수 | 화면 업데이트 |
| --- | --- | --- | --- | --- |
| 다크 모드 버튼 `click` | `handleThemeClick` | `state.theme` | `renderTheme` | `data-theme`을 바꿔 전체 색상 변경 |
| 햄버거 버튼 `click` | `handleMenuClick` | `state.isMenuOpen` | `renderMenu` | `active` 클래스로 메뉴 표시/숨김 |
| 메뉴 항목 `click` | `handleNavLinkClick` | `state.isMenuOpen` | `renderMenu` | 이동하면서 메뉴 닫기 |
| `scroll` | `handleScroll` | `state.scrollY` | `renderScroll` | 네비게이션 배경색, 맨 위로 버튼 |
| 페이지 접속, 다시 시도 `click` | `loadProjects` | `state.projects.status`, `items` | `renderProjects` | 로딩/성공/에러/빈 상태 화면 |
| 필터 버튼 `click` | `handleProjectViewClick` | `state.projects.filter` | `renderProjects` | 고른 언어의 카드만 표시 |
| 폼 `input` | `handleFormInput` | `state.form.errors` | `renderForm` | 에러 메시지 갱신 |
| 폼 `submit` | `handleFormSubmit` | `state.form` 전체 | `renderForm` | 에러 또는 성공 메시지 |

#### 상태를 거치지 않는 예외

나중에 화면을 다시 그릴 때 필요한 값이 없는, 한 번 하고 끝나는 동작은 `state`에 저장하지 않고 바로 실행합니다.

| 동작 | 코드 | 상태로 두지 않은 이유 |
| --- | --- | --- |
| 커서(포커스) 옮기기 | `focus()` | 첫 번째 에러 칸이나 방금 고른 필터 버튼으로 한 번 옮기면 끝나므로 |
| 제출 후 입력칸 비우기 | `contactForm.reset()` | 입력값은 `state`가 아니라 입력칸이 직접 가지고 있으므로 |
| 맨 위로 이동 | `window.scrollTo()` | 스크롤만 시키면, 이어서 생기는 `scroll` 이벤트가 `state.scrollY`를 바꾸므로 |
| 스크롤 애니메이션 | `classList.add('is-visible')` | 한 번 나타난 요소는 다시 숨기지 않으므로 |

### 상태를 한곳에서 관리하는 이유

위의 5가지 기능은 `state` 값이 같으면 화면도 항상 같으므로 결과를 예측할 수 있습니다. 화면이 이상하면 `state` 값이 틀렸는지, render 함수가 틀렸는지 두 곳만 확인하면 됩니다.
상태가 여러 요소에 흩어져 있으면 "메뉴는 닫혔는데 버튼은 열림으로 표시"처럼 서로 어긋나기 쉽습니다. React의 상태와 렌더링도 같은 생각에서 출발합니다.

### ES6+ 문법을 쓴 이유

| 문법 | 필요한 이유 | 사용한 곳 |
| --- | --- | --- |
| `const`, `let` | `var`는 같은 이름을 다시 선언해도 에러가 없고 블록 밖에서도 보여 실수하기 쉽습니다. 기본은 `const`로 쓰고, 값이 바뀌는 변수만 `let`으로 표시했습니다. | `let`은 `loadProjects`의 `statusCode` 하나 |
| 화살표 함수 | `map`이나 `filter`에 넘기는 짧은 함수를 한 줄로 쓸 수 있습니다. 자신의 `this`를 만들지 않으므로, 이벤트가 일어난 요소는 `this` 대신 `event.target`으로 찾았습니다. | 모든 함수 |
| 템플릿 리터럴 | 여러 줄의 HTML 안에 `${값}`을 바로 넣을 수 있어, 문자열을 `+`로 잇는 것보다 구조가 잘 보입니다. 외부에서 온 글자는 `escapeHtml`로 바꿔 넣습니다. | `createProjectCard`, `projectTemplates` |
| 구조분해 할당 | API가 주는 저장소 객체에는 값이 수십 개 있습니다. 필요한 것만 꺼내면 함수가 무엇을 쓰는지 첫 줄에서 보이고, `html_url: url`처럼 이름도 바꿀 수 있습니다. | `createProjectCard`(객체), `handleFormSubmit`의 `[firstInvalidControl]`(배열) |
| `map` | 배열의 각 항목을 다른 모양으로 바꾼 새 배열이 필요할 때 씁니다. | 저장소 → 카드 HTML, 언어 → 필터 버튼 |
| `filter` | 조건에 맞는 항목만 남긴 새 배열이 필요할 때 씁니다. | 고른 언어의 저장소, 에러가 있는 입력칸 |
| `forEach` | 새 배열 없이 항목마다 작업만 할 때 씁니다. | 메뉴 링크 이벤트 연결, 입력칸 에러 표시 |

## 8. GitHub API 연동

### 요청부터 화면까지

1. `loadProjects()`가 상태를 `loading`으로 바꾸고 스피너를 그립니다.
2. `await fetch()`로 응답을 기다립니다.
3. `fetch`는 403, 404 응답에도 에러를 내지 않으므로 `response.ok`를 직접 확인하고, 실패면 `throw`로 `catch`에 보냅니다.
4. 성공하면 저장소 배열을 `state.projects.items`에 저장합니다.
5. 카드를 만들기 전에 `filter`로 고른 언어의 저장소만 남기고, `map`으로 카드 HTML을 만들어 화면에 넣습니다.

```text
API 응답 → state.projects.items → filter(고른 언어) → map(카드 HTML) → 화면
```

### 언어별 필터 (보너스 과제)

- 필터 버튼은 불러온 저장소에 실제로 있는 언어로 자동으로 만들어집니다.
- GitHub에 언어 정보가 없는 저장소는 "기타"로 묶입니다.
- `filter`는 새 배열을 돌려주므로 원본 `items`는 그대로 남습니다. 그래서 다른 언어를 골라도 API를 다시 부르지 않습니다.

### 상태별 전환 조건

| 상태 | 이 상태가 되는 조건 | 화면 |
| --- | --- | --- |
| `loading` | 페이지를 열었을 때, 다시 시도를 눌렀을 때 | 스피너와 "로딩 중..." |
| `success` | 응답이 정상(`response.ok`)이고 저장소가 1개 이상 | 필터 버튼과 저장소 카드 목록 |
| `empty` | 응답은 정상이지만 저장소가 0개(`items.length === 0`) | "표시할 프로젝트가 없습니다" |
| `error` | 응답이 실패(403, 404, 500 등)이거나 네트워크가 끊김 | "프로젝트를 불러올 수 없습니다"와 다시 시도 버튼 |

인증 없이 호출하면 시간당 60회까지만 요청할 수 있습니다. 한도를 넘으면 403 응답이 오고, 이때는 에러 화면에 요청 한도를 넘었다는 안내가 함께 표시됩니다.

<details>
<summary>각 상태를 직접 확인하는 방법 (Chrome 개발자 도구)</summary>

| 상태 | 방법 |
| --- | --- |
| 로딩 | Network 탭에서 속도를 3G로 낮추고 새로고침 |
| 에러 | Network 탭에서 `api.github.com` 요청을 차단하고 새로고침. 차단을 풀고 다시 시도를 누르면 목록이 나타남 |
| 빈 상태 | `js/main.js`의 `GITHUB_USERNAME`을 공개 저장소가 없는 계정으로 잠시 변경 |

</details>
