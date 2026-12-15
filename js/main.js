'use strict';

/*
  테마, 메뉴, 스크롤 표시, 프로젝트 목록, 폼 메시지는 모두 같은 순서로 동작한다.

    사용자 이벤트  →  상태(state) 변경  →  render 함수가 화면 업데이트

  이 다섯 기능의 이벤트 함수는 화면을 직접 고치지 않고 state만 바꾼 뒤 render 함수를 부른다.
  그래서 이 부분의 화면이 왜 이런지 알고 싶으면 state만 보면 된다.

  상태를 state 한곳에 모은 이유: 이 다섯 기능은 state 값이 같으면 화면도 항상 같다.
  값이 바뀌는 곳이 정해져 있어 결과를 예측하기 쉽고, 문제가 생기면 찾을 곳도 좁아진다.

  state를 거치지 않는 예외: 나중에 다시 그릴 때 필요한 값이 없는, 한 번 하고 끝나는 동작
  - 커서(포커스) 옮기기: 폼의 첫 번째 에러 칸, 방금 고른 필터 버튼
  - 제출에 성공한 뒤 입력칸 비우기: 입력값은 state가 아니라 입력칸이 가지고 있다
  - 맨 위로 이동: 스크롤만 시키고, 이어서 생기는 scroll 이벤트가 state.scrollY를 바꾼다
  - 스크롤 애니메이션: 한 번 나타난 요소는 다시 숨기지 않으므로 클래스를 바로 붙인다
*/

/* ==================================================
   1. 설정값
   ================================================== */
const GITHUB_USERNAME = 'felix203';
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`;

const HEADER_SCROLL_POINT = 60;      // 네비게이션 배경색이 바뀌는 스크롤 위치(px)
const SCROLL_TOP_POINT = 300;        // 맨 위로 버튼이 나타나는 스크롤 위치(px)
const REVEAL_THRESHOLD = 0.2;        // 요소가 20% 보이면 스크롤 애니메이션 시작
const THEME_STORAGE_KEY = 'theme';   // 로컬스토리지에 테마를 저장할 때 쓰는 이름

const FILTER_ALL = '전체';           // 모든 저장소를 보여주는 필터
const FILTER_ETC = '기타';           // GitHub에 언어 정보가 없는 저장소를 묶는 필터

/* ==================================================
   2. DOM 요소 선택
   ================================================== */
const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeButton = document.querySelector('.theme-button');
const scrollTopButton = document.querySelector('.scroll-top');
const projectView = document.querySelector('#project-view');
const contactForm = document.querySelector('#contact-form');
const formControls = document.querySelectorAll('.form-control');
const formSuccess = document.querySelector('#form-success');

/* ==================================================
   3. 상태
   ================================================== */
const state = {
  theme: 'light',            // 'light' | 'dark'
  isMenuOpen: false,
  scrollY: 0,
  projects: {
    status: 'loading',       // 'loading' | 'success' | 'error' | 'empty'
    items: [],               // API에서 받은 저장소 전체 (필터를 골라도 바뀌지 않는다)
    filter: FILTER_ALL,      // 지금 고른 언어
    errorText: '',
  },
  form: {
    errors: { name: '', email: '', message: '' },
    isChecked: false,        // 제출을 한 번이라도 눌렀는지
    successText: '',
  },
};

/* ==================================================
   4. 다크 모드
   버튼 클릭 → state.theme 변경 → <html data-theme> 변경 → CSS 변수 교체
   ================================================== */
const renderTheme = () => {
  const isDark = state.theme === 'dark';
  document.documentElement.dataset.theme = state.theme;
  themeButton.textContent = isDark ? '밝게' : '어둡게';
};

// 브라우저 설정에 따라 로컬스토리지가 막혀 있으면 에러가 나므로 try/catch로 감싼다
const loadTheme = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch (error) {
    return 'light';
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.warn('테마를 저장하지 못했습니다.', error);
  }
};

const handleThemeClick = () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveTheme(state.theme);
  renderTheme();
};

/* ==================================================
   5. 햄버거 메뉴
   버튼 클릭 → state.isMenuOpen 변경 → active 클래스 토글
   ================================================== */
const renderMenu = () => {
  // toggle의 두 번째 값이 true면 클래스를 붙이고, false면 뗀다
  navMenu.classList.toggle('active', state.isMenuOpen);
  menuButton.setAttribute('aria-expanded', String(state.isMenuOpen));
  menuButton.setAttribute('aria-label', state.isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
};

const handleMenuClick = () => {
  state.isMenuOpen = !state.isMenuOpen;
  renderMenu();
};

// 메뉴에서 섹션을 고르면 메뉴를 닫는다.
// 부드러운 이동 자체는 CSS의 scroll-behavior: smooth가 처리한다.
const handleNavLinkClick = () => {
  state.isMenuOpen = false;
  renderMenu();
};

/* ==================================================
   6. 스크롤 (네비게이션 배경색, 맨 위로 버튼)
   스크롤 → state.scrollY 변경 → 기준값과 비교해 클래스 변경
   ================================================== */
const renderScroll = () => {
  header.classList.toggle('scrolled', state.scrollY >= HEADER_SCROLL_POINT);

  if (state.scrollY >= SCROLL_TOP_POINT) {
    scrollTopButton.classList.add('visible');
  } else {
    scrollTopButton.classList.remove('visible');
  }
};

const handleScroll = () => {
  state.scrollY = window.scrollY;
  renderScroll();
};

const handleScrollTopClick = () => {
  window.scrollTo({ top: 0 });   // 부드럽게 움직이는 것은 CSS의 scroll-behavior를 따른다
};

/* ==================================================
   7. 스크롤 애니메이션 (Intersection Observer)
   ================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('is-visible');
      revealObserver.unobserve(target);   // 한 번 나타난 요소는 더 지켜보지 않는다
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

// 숨기는 클래스를 JS에서 붙이므로, JS가 실행되지 않아도 내용은 그대로 보인다
const revealOnScroll = (elements) => {
  elements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
};

/* ==================================================
   8. 프로젝트 (GitHub API, 언어별 필터)
   API 호출      → state.projects.status 변경 → 상태에 맞는 화면 출력
   필터 버튼 클릭 → state.projects.filter 변경 → 조건에 맞는 카드만 출력
   ================================================== */

// API에서 받은 글자를 HTML에 넣기 전에, 태그로 해석될 수 있는 문자를 바꾼다
const escapeHtml = (text) => {
  const replacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text).replace(/[&<>"']/g, (character) => replacements[character]);
};

// 저장소 객체에서 필요한 값만 구조분해 할당으로 꺼내 카드 HTML을 만든다
const createProjectCard = ({
  name,
  description,
  language,
  html_url: url,
  stargazers_count: stars,
  pushed_at: pushedAt,
}) => `
  <article class="project-card window">
    <h3 class="project-name">
      <a class="project-link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(name)}</a>
    </h3>
    <p class="project-description ${description ? '' : 'is-empty'}">${escapeHtml(description || '등록된 설명이 없습니다.')}</p>
    <ul class="project-meta">
      <li>${escapeHtml(language || '언어 정보 없음')}</li>
      <li>별 ${stars}개</li>
      <li class="project-date">마지막 커밋 ${new Date(pushedAt).toLocaleDateString('ko-KR')}</li>
    </ul>
  </article>
`;

const getFilterName = ({ language }) => language || FILTER_ETC;

// map으로 언어만 뽑고 Set으로 중복을 없애서, 저장소에 실제로 있는 언어만 버튼으로 만든다
const getFilterNames = (items) => [FILTER_ALL, ...[...new Set(items.map(getFilterName))].sort()];

// 카드를 만들기 전에 filter로 지금 고른 언어의 저장소만 남긴다.
// filter는 새 배열을 돌려주므로 원본 items는 그대로 있고, 다른 필터로 바꿀 때 API를 다시 부르지 않아도 된다.
const getVisibleProjects = ({ items, filter }) => {
  if (filter === FILTER_ALL) return items;
  return items.filter((item) => getFilterName(item) === filter);
};

const createFilterButton = (name, currentFilter) => `
  <button class="filter-button" type="button" data-filter="${escapeHtml(name)}" aria-pressed="${name === currentFilter}">${escapeHtml(name)}</button>
`;

// 상태 이름마다 어떤 HTML을 보여줄지 정해 둔다
const projectTemplates = {
  loading: () => `
    <div class="project-status window" role="status">
      <div class="spinner" aria-hidden="true"></div>
      <p class="project-status-title">로딩 중...</p>
    </div>
  `,
  success: ({ items, filter }) => `
    <div class="project-filter" role="group" aria-label="언어별로 보기">
      ${getFilterNames(items).map((name) => createFilterButton(name, filter)).join('')}
    </div>
    <div class="project-grid">
      ${getVisibleProjects({ items, filter }).map(createProjectCard).join('')}
    </div>
  `,
  error: ({ errorText }) => `
    <div class="project-status window" role="alert">
      <p class="project-status-title">프로젝트를 불러올 수 없습니다</p>
      <p class="project-status-text">${escapeHtml(errorText)}</p>
      <button class="button retry-button" type="button">다시 시도</button>
    </div>
  `,
  empty: () => `
    <div class="project-status window" role="status">
      <p class="project-status-title">표시할 프로젝트가 없습니다</p>
    </div>
  `,
};

const renderProjects = () => {
  const { status } = state.projects;
  projectView.innerHTML = projectTemplates[status](state.projects);

  if (status === 'success') {
    revealOnScroll(projectView.querySelectorAll('.project-card'));
  }
};

const getErrorText = (statusCode) => {
  // 인증 없이 호출하면 시간당 60회까지만 가능하고, 넘으면 403(또는 429)이 온다
  if (statusCode === 403 || statusCode === 429) {
    return 'GitHub 요청 한도를 넘었습니다. 잠시 후 다시 시도해 주세요.';
  }
  if (statusCode) {
    return `GitHub가 요청을 처리하지 못했습니다. (오류 코드 ${statusCode})`;
  }
  return '인터넷 연결을 확인한 뒤 다시 시도해 주세요.';
};

const loadProjects = async () => {
  state.projects = { status: 'loading', items: [], filter: FILTER_ALL, errorText: '' };
  renderProjects();

  let statusCode = 0;   // 응답을 받지 못하면(네트워크 끊김) 0으로 남는다

  try {
    const response = await fetch(GITHUB_API_URL);

    // fetch는 403, 404 응답에도 에러를 내지 않으므로 직접 확인해서 catch로 보낸다
    if (!response.ok) {
      statusCode = response.status;
      throw new Error(`GitHub API 응답 코드: ${statusCode}`);
    }

    const items = await response.json();
    state.projects = {
      status: items.length > 0 ? 'success' : 'empty',
      items,
      filter: FILTER_ALL,
      errorText: '',
    };
  } catch (error) {
    console.error('프로젝트 불러오기 실패:', error);
    state.projects = { status: 'error', items: [], filter: FILTER_ALL, errorText: getErrorText(statusCode) };
  }

  renderProjects();
};

// "다시 시도" 버튼과 필터 버튼은 화면을 그릴 때마다 새로 만들어지므로,
// 항상 존재하는 부모 요소에서 클릭을 받아 어떤 버튼인지 확인한다. (이벤트 위임)
const handleProjectViewClick = (event) => {
  if (event.target.closest('.retry-button')) {
    loadProjects();
    return;
  }

  const filterButton = event.target.closest('.filter-button');
  if (!filterButton) return;

  state.projects.filter = filterButton.dataset.filter;
  renderProjects();
  // 버튼이 새로 그려지면서 사라진 키보드 포커스를 지금 고른 버튼으로 되돌린다
  projectView.querySelector('.filter-button[aria-pressed="true"]').focus({ preventScroll: true });
};

/* ==================================================
   9. 문의 폼
   입력·제출 → state.form 변경 → 에러/성공 메시지 표시
   ================================================== */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // 아이디@도메인.최상위도메인

// 입력칸마다 검사 함수를 둔다. 문제가 없으면 빈 문자열을 돌려준다.
const validators = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 올바르지 않습니다. 예: name@example.com';
    return '';
  },
  message: (value) => (value ? '' : '메시지를 입력해 주세요.'),
};

const validateControl = ({ name, value }) => validators[name](value.trim());

const renderForm = () => {
  const { errors, successText } = state.form;

  formControls.forEach((control) => {
    const errorText = errors[control.name];
    const errorElement = document.querySelector(`#${control.id}-error`);

    errorElement.textContent = errorText;
    control.classList.toggle('invalid', errorText !== '');
    control.setAttribute('aria-invalid', String(errorText !== ''));
  });

  formSuccess.textContent = successText;
};

const handleFormInput = (event) => {
  const control = event.target;
  state.form.successText = '';

  // 처음 입력하는 동안에는 방해하지 않고, 제출을 한 번 누른 뒤부터 바로바로 검사한다
  if (state.form.isChecked) {
    state.form.errors[control.name] = validateControl(control);
  }

  renderForm();
};

const handleFormSubmit = (event) => {
  event.preventDefault();   // 페이지가 새로고침되는 기본 동작을 막는다

  const controls = [...formControls];
  controls.forEach((control) => {
    state.form.errors[control.name] = validateControl(control);
  });

  const [firstInvalidControl] = controls.filter(({ name }) => state.form.errors[name] !== '');

  if (firstInvalidControl) {
    state.form.isChecked = true;
    state.form.successText = '';
    renderForm();
    firstInvalidControl.focus();
    return;
  }

  const { name } = Object.fromEntries(new FormData(contactForm));
  state.form.isChecked = false;
  state.form.successText = `${name.trim()}님, 문의 내용이 정상적으로 확인되었습니다. 연습용 폼이라 실제 메일은 발송되지 않습니다.`;
  contactForm.reset();
  renderForm();
};

/* ==================================================
   10. 이벤트 연결

   HTML 태그에 인라인 onclick 속성을 쓰지 않고 addEventListener를 쓴 이유
   - HTML은 구조, JS는 동작만 맡는다. 동작을 고칠 때 이 파일만 보면 된다.
   - 어떤 요소에 어떤 동작이 연결됐는지 여기 한곳에서 모두 확인할 수 있다.
   - onclick은 함수를 전역에 두어야 하고 요소마다 하나만 연결되지만,
     addEventListener는 여러 개를 연결할 수 있고 passive 같은 옵션도 줄 수 있다.
   ================================================== */
themeButton.addEventListener('click', handleThemeClick);
menuButton.addEventListener('click', handleMenuClick);
navLinks.forEach((link) => link.addEventListener('click', handleNavLinkClick));
window.addEventListener('scroll', handleScroll, { passive: true });
scrollTopButton.addEventListener('click', handleScrollTopClick);
projectView.addEventListener('click', handleProjectViewClick);
contactForm.addEventListener('input', handleFormInput);
contactForm.addEventListener('submit', handleFormSubmit);

/* ==================================================
   11. 첫 화면
   ================================================== */
state.theme = loadTheme();
renderTheme();
handleScroll();
revealOnScroll(document.querySelectorAll('[data-reveal]'));
loadProjects();
