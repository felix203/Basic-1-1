# 이태우 포트폴리오 웹사이트

외부 라이브러리 없이 순수 HTML, CSS, JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 공개 저장소 목록을 불러와 프로젝트 섹션에 보여줍니다.

- 배포 URL: https://felix203.github.io/Basic-1-1/
- 저장소 URL: https://github.com/felix203/Basic-1-1

## 스크린샷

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

## 사용 기술

- HTML: 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS: CSS 변수, Flexbox, Grid, 미디어 쿼리, 모바일 퍼스트
- JavaScript(ES6+): DOM 조작, 이벤트, `fetch`, `async/await`, Intersection Observer, 로컬스토리지
- GitHub REST API, GitHub Pages
- 웹 폰트: Google Fonts(나눔고딕코딩, IBM Plex Sans KR)

## 폴더 구조

```text
Basic-1-1/
├── index.html            메인 페이지
├── css/
│   └── style.css         스타일시트
├── js/
│   └── main.js           상태, 이벤트, 렌더링
├── images/
│   ├── profile.svg       프로필 이미지
│   └── screenshots/      README용 스크린샷
└── README.md
```

## 주요 기능

| 기능 | 동작 |
| --- | --- |
| 반응형 | 기본은 모바일 화면이고 768px(태블릿), 1024px(데스크톱)에서 배치가 바뀝니다. |
| 햄버거 메뉴 | 768px 미만에서 버튼을 누르면 메뉴가 열리고, 다시 누르거나 항목을 고르면 닫힙니다. |
| 부드러운 스크롤 | 메뉴를 누르면 해당 섹션으로 부드럽게 이동합니다. |
| 다크 모드 | 버튼으로 전환하며, 로컬스토리지에 저장되어 새로고침해도 유지됩니다. |
| 프로젝트 목록 | GitHub API에서 저장소를 최근 커밋순으로 불러옵니다. |
| 문의 폼 | 빈칸과 이메일 형식을 검사하고, 에러를 입력칸 바로 아래에 표시합니다. 실제 메일은 발송하지 않습니다. |

### 스크롤 기준값

기준값은 `js/main.js` 맨 위에 상수로 모아 두었습니다.

| 항목 | 값 | 상수 |
| --- | --- | --- |
| 네비게이션 배경색 변경 | 60px 이상 | `HEADER_SCROLL_POINT` |
| 맨 위로 버튼 표시 | 300px 이상 | `SCROLL_TOP_POINT` |
| 스크롤 애니메이션 시작(threshold) | 0.2 | `REVEAL_THRESHOLD` |

## 이벤트 → 상태 → 렌더링

이벤트 함수는 화면을 직접 고치지 않고 `state` 객체만 바꾼 뒤 render 함수를 부릅니다.
화면은 항상 `state`를 보고 그려집니다.

| 사용자 이벤트 | 바뀌는 상태 | 화면 업데이트 |
| --- | --- | --- |
| 다크 모드 버튼 클릭 | `state.theme` | `renderTheme()`: `data-theme`을 바꿔 전체 색상 변경 |
| 햄버거 버튼 클릭 | `state.isMenuOpen` | `renderMenu()`: `active` 클래스로 메뉴 표시/숨김 |
| 스크롤 | `state.scrollY` | `renderScroll()`: 네비게이션 배경색, 맨 위로 버튼 |
| 페이지 접속, 다시 시도 클릭 | `state.projects` | `renderProjects()`: 로딩/성공/에러/빈 상태 화면 |
| 폼 입력, 제출 | `state.form` | `renderForm()`: 에러 메시지, 성공 메시지 |

## GitHub API 상태별 화면

| 상태 | 화면 | 확인 방법 (Chrome 개발자 도구) |
| --- | --- | --- |
| 로딩 | 스피너와 "로딩 중..." | Network 탭에서 속도를 3G로 낮추고 새로고침 |
| 성공 | 저장소 카드 목록 | 일반 접속 |
| 에러 | "프로젝트를 불러올 수 없습니다"와 다시 시도 버튼 | Network 탭에서 `api.github.com` 요청을 차단하고 새로고침 |
| 빈 상태 | "표시할 프로젝트가 없습니다" | `GITHUB_USERNAME`을 공개 저장소가 없는 계정으로 잠시 변경 |

인증 없이 호출하면 시간당 60회까지만 요청할 수 있습니다. 한도를 넘으면 403 응답이 오고, 이때도 에러 화면이 표시됩니다.

## 실행 방법

1. VS Code에서 이 폴더를 엽니다.
2. 확장 프로그램 Live Server를 설치합니다.
3. `index.html`을 마우스 오른쪽 버튼으로 누르고 **Open with Live Server**를 선택합니다.
