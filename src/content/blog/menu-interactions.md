---
title: '메뉴 인터랙션 모음'
description: '드롭다운, 전체 펼침 GNB, 따라가는 밑줄, 모바일 전체 메뉴, 스크롤하면 숨는 헤더, 현재 위치 표시까지. 마우스·키보드·터치로 다 쓸 수 있게 만든 메뉴를 HTML·CSS·JS 그대로 복사해 쓰는 모음.'
pubDate: '2027-01-02'
category: 'interaction/menu'
tags: ['CSS', 'GNB', '메뉴', '접근성', 'dialog']
draft: false
---

직접 눌러 보고 마음에 드는 메뉴를 HTML·CSS·JS 그대로 복사해 쓰면 된다. 마우스로 올리는 것만이 아니라 키보드(Tab, Esc)와 터치로도 열고 닫히게 만들었다. 모바일 메뉴를 여는 햄버거 버튼 모양은 따로 모아 두었다.

<a class="link-card" href="/blog/hamburger-button-interactions/">
  <span class="link-card-label">인터랙션 › 버튼</span>
  <strong class="link-card-title">햄버거 버튼 인터랙션 모음</strong>
  <span class="link-card-desc">X자, 회전, 화살표 등 모바일 메뉴 버튼 모양 모음</span>
</a>

## 드롭다운

하위 메뉴가 있는 항목은 링크가 아니라 버튼으로 만들고 `aria-expanded`로 열림 상태를 나타낸다. 마우스는 올리면 열리고, 키보드·터치는 눌러서 연다. Esc를 누르거나 포커스가 밖으로 나가면 닫힌다.

```html demo=dropdown height=260
<nav class="dd" aria-label="주 메뉴">
  <ul class="dd-list">
    <li class="dd-item">
      <button type="button" class="dd-btn" aria-expanded="false" aria-controls="dd-sub-1">회사소개</button>
      <ul class="dd-sub" id="dd-sub-1">
        <li><a href="#">인사말</a></li>
        <li><a href="#">연혁</a></li>
        <li><a href="#">오시는 길</a></li>
      </ul>
    </li>
    <li class="dd-item">
      <button type="button" class="dd-btn" aria-expanded="false" aria-controls="dd-sub-2">사업분야</button>
      <ul class="dd-sub" id="dd-sub-2">
        <li><a href="#">웹 구축</a></li>
        <li><a href="#">유지보수</a></li>
        <li><a href="#">접근성 컨설팅</a></li>
      </ul>
    </li>
    <li class="dd-item">
      <button type="button" class="dd-btn" aria-expanded="false" aria-controls="dd-sub-3">고객지원</button>
      <ul class="dd-sub" id="dd-sub-3">
        <li><a href="#">공지사항</a></li>
        <li><a href="#">자주 묻는 질문</a></li>
        <li><a href="#">문의하기</a></li>
      </ul>
    </li>
    <li class="dd-item"><a class="dd-link" href="#">채용</a></li>
  </ul>
</nav>
```

```css demo=dropdown
.dd {
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
}
.dd-list {
  display: flex;
  justify-content: center;
  margin: 0;
  padding: 0 12px;
  list-style: none;
}
.dd-item {
  position: relative;
}
.dd-btn,
.dd-link {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 52px;
  padding: 0 14px;
  border: 0;
  background: none;
  color: #1f2328;
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}
.dd-btn::after {
  content: '';
  width: 6px;
  height: 6px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  rotate: 45deg;
  translate: 0 -2px;
  transition: rotate 0.2s, translate 0.2s;
}
.dd-btn[aria-expanded="true"] {
  color: #1557b0;
}
.dd-btn[aria-expanded="true"]::after {
  rotate: 225deg;
  translate: 0 2px;
}
.dd-btn:focus-visible,
.dd-link:focus-visible,
.dd-sub a:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: -2px;
  border-radius: 6px;
}
.dd-sub {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 150px;
  margin: 0;
  padding: 6px;
  list-style: none;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(17 24 39 / 0.12);
  opacity: 0;
  visibility: hidden;
  translate: 0 -4px;
  transition: opacity 0.2s, translate 0.2s, visibility 0.2s;
}
.dd-btn[aria-expanded="true"] + .dd-sub {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}
.dd-sub a {
  display: block;
  padding: 9px 12px;
  border-radius: 6px;
  color: #4b5563;
  font-size: 14px;
  text-decoration: none;
  white-space: nowrap;
}
.dd-sub a:hover {
  background: #f1f5fe;
  color: #1557b0;
}

@media (prefers-reduced-motion: reduce) {
  .dd-sub,
  .dd-btn::after { transition: none; }
}
```

```js demo=dropdown
document.querySelectorAll('.dd-item').forEach((item) => {
  const btn = item.querySelector('.dd-btn');
  if (!btn) return;
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
  const setOpen = (open) => btn.setAttribute('aria-expanded', String(open));

  // 마우스는 올리면 열고 내리면 닫는다
  item.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') setOpen(true);
  });
  item.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') setOpen(false);
  });

  // 키보드·터치는 눌러서 연다 (마우스 클릭은 이미 열려 있으니 무시)
  btn.addEventListener('click', (e) => {
    if (e.pointerType === 'mouse') return;
    document.querySelectorAll('.dd-btn[aria-expanded="true"]').forEach((other) => {
      if (other !== btn) other.setAttribute('aria-expanded', 'false');
    });
    setOpen(!isOpen());
  });

  // 포커스가 항목 밖으로 나가면 닫는다
  item.addEventListener('focusout', (e) => {
    if (!item.contains(e.relatedTarget)) setOpen(false);
  });

  // Esc로 닫고 버튼으로 포커스를 돌려준다
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      btn.focus();
    }
  });
});

// 메뉴 밖을 누르면 닫는다 (터치)
document.addEventListener('click', (e) => {
  if (e.target.closest('.dd-item')) return;
  document.querySelectorAll('.dd-btn[aria-expanded="true"]').forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
});
```

```html demo=dropdown hidden
<div class="demo-content">
  <p>메뉴에 마우스를 올리거나, Tab으로 옮겨 가서 Enter를 누르면 열린다. Esc로 닫힌다.</p>
</div>
```

```css demo=dropdown hidden
@media (max-width: 480px) {
  .dd-list { padding: 0 4px; }
  .dd-btn, .dd-link { padding: 0 9px; font-size: 14px; }
}
```

## 전체 펼침 메뉴

GNB 어디에든 올리면 모든 하위 메뉴가 한꺼번에 내려오는 방식이다. JS 없이 `:hover`와 `:focus-within`만으로 열린다. 키보드로 Tab을 누르면 포커스가 들어오는 순간 펼쳐지고, 메뉴를 빠져나가면 접힌다. 높이는 `grid-template-rows: 0fr → 1fr`로 움직여서 하위 메뉴 개수가 달라도 높이를 따로 적지 않는다.

```html demo=mega height=300
<header class="mega">
  <nav class="mega-nav" aria-label="주 메뉴">
    <ul class="mega-list">
      <li>
        <a href="#">회사소개</a>
        <div class="mega-sub">
          <ul>
            <li><a href="#">인사말</a></li>
            <li><a href="#">연혁</a></li>
            <li><a href="#">오시는 길</a></li>
          </ul>
        </div>
      </li>
      <li>
        <a href="#">사업분야</a>
        <div class="mega-sub">
          <ul>
            <li><a href="#">웹 구축</a></li>
            <li><a href="#">유지보수</a></li>
            <li><a href="#">컨설팅</a></li>
            <li><a href="#">포트폴리오</a></li>
          </ul>
        </div>
      </li>
      <li>
        <a href="#">고객지원</a>
        <div class="mega-sub">
          <ul>
            <li><a href="#">공지사항</a></li>
            <li><a href="#">자주 묻는 질문</a></li>
            <li><a href="#">문의하기</a></li>
          </ul>
        </div>
      </li>
      <li>
        <a href="#">채용</a>
        <div class="mega-sub">
          <ul>
            <li><a href="#">채용 공고</a></li>
            <li><a href="#">복지</a></li>
          </ul>
        </div>
      </li>
    </ul>
  </nav>
</header>
```

```css demo=mega
.mega {
  position: relative;
  z-index: 10;
  height: 56px; /* 펼쳐진 메뉴는 아래 내용 위로 덮는다 */
}
.mega-nav {
  position: absolute;
  inset: 0 0 auto;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
  transition: box-shadow 0.3s;
}
.mega-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  max-width: 720px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}
.mega-list a {
  display: block;
  color: #4b5563;
  text-decoration: none;
  text-align: center;
}
.mega-list > li > a {
  height: 56px;
  line-height: 56px;
  color: #1f2328;
  font-size: 15px;
  font-weight: 700;
}
.mega-list > li:hover > a,
.mega-list > li:focus-within > a {
  color: #1557b0;
}
.mega-sub {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s;
}
.mega-sub ul {
  overflow: hidden;
  margin: 0;
  padding: 0;
  list-style: none;
}
.mega-sub li:last-child {
  margin-bottom: 16px;
}
.mega-sub a {
  padding: 6px 4px;
  font-size: 14px;
}
.mega-sub a:hover {
  color: #1557b0;
  text-decoration: underline;
}
.mega-list a:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: -2px;
  border-radius: 6px;
}
/* 메뉴에 올리거나 포커스가 들어오면 전부 펼친다 */
.mega:hover .mega-sub,
.mega:focus-within .mega-sub {
  grid-template-rows: 1fr;
}
.mega:hover .mega-nav,
.mega:focus-within .mega-nav {
  box-shadow: 0 12px 24px rgb(17 24 39 / 0.08);
}

@media (prefers-reduced-motion: reduce) {
  .mega-sub { transition: none; }
}
```

```html demo=mega hidden
<div class="demo-content">
  <h2>본문 영역</h2>
  <p>메뉴에 마우스를 올리거나 Tab으로 들어가면 하위 메뉴가 이 내용 위로 펼쳐진다.</p>
</div>
```

```css demo=mega hidden
@media (max-width: 480px) {
  .mega-list > li > a { font-size: 14px; }
  .mega-sub a { font-size: 13px; }
}
```

## 따라가는 밑줄

올린 메뉴 아래로 밑줄이 미끄러지듯 따라가고, 메뉴를 벗어나면 현재 메뉴로 돌아온다. 밑줄은 하나만 두고 위치와 너비를 CSS 변수로 넘겨 움직인다.

```html demo=line
<nav class="line-nav" aria-label="카테고리">
  <a href="#" aria-current="page">전체</a>
  <a href="#">디자인</a>
  <a href="#">개발</a>
  <a href="#">기획</a>
  <a href="#">마케팅</a>
  <span class="line-bar" aria-hidden="true"></span>
</nav>
```

```css demo=line
.line-nav {
  position: relative;
  display: flex;
  overflow-x: auto;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
}
.line-nav a {
  flex: none;
  padding: 16px 14px;
  color: #4b5563;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}
.line-nav a:hover,
.line-nav a[aria-current="page"] {
  color: #1f2328;
}
.line-nav a:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: -4px;
  border-radius: 6px;
}
.line-bar {
  position: absolute;
  left: 0;
  bottom: 0;
  width: var(--w, 0);
  height: 3px;
  border-radius: 3px 3px 0 0;
  background: #1a73e8;
  translate: var(--x, 0) 0;
}
.line-nav.is-ready .line-bar {
  transition: translate 0.3s, width 0.3s;
}

@media (prefers-reduced-motion: reduce) {
  .line-nav.is-ready .line-bar { transition: none; }
}
```

```js demo=line
document.querySelectorAll('.line-nav').forEach((nav) => {
  const bar = nav.querySelector('.line-bar');
  const current = () => nav.querySelector('[aria-current="page"]');
  const move = (link) => {
    if (!link) return;
    bar.style.setProperty('--x', `${link.offsetLeft}px`);
    bar.style.setProperty('--w', `${link.offsetWidth}px`);
  };

  nav.addEventListener('pointerover', (e) => move(e.target.closest('a')));
  nav.addEventListener('pointerleave', () => move(current()));
  nav.addEventListener('focusin', (e) => move(e.target.closest('a')));
  nav.addEventListener('focusout', (e) => {
    if (!nav.contains(e.relatedTarget)) move(current());
  });

  // 한 페이지 안에서 바꾸는 필터일 때. 페이지가 바뀌는 메뉴라면 aria-current만 서버에서 달면 된다
  nav.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    e.preventDefault();
    current()?.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'page');
    move(link);
  });

  // 처음 자리는 움직임 없이 잡고, 화면 크기가 바뀌면 다시 맞춘다
  new ResizeObserver(() => move(current())).observe(nav);
  requestAnimationFrame(() => nav.classList.add('is-ready'));
});
```

```css demo=line hidden
body { padding: 32px 20px; }
```

## 모바일 전체 메뉴

햄버거 버튼을 누르면 오른쪽에서 메뉴 판이 밀려 나온다. 판은 `dialog`로 만들어서 `showModal()`로 연다. 그러면 포커스가 판 안에만 머물고, Esc로 닫히고, 뒤 화면은 눌리지 않는 것까지 브라우저가 해 준다. 하위 메뉴는 `details`로 접고 펼친다.

```html demo=mobile height=520
<header class="m-header">
  <a class="m-logo" href="#">haneul</a>
  <button type="button" class="m-open" aria-label="전체 메뉴 열기">
    <span></span><span></span><span></span>
  </button>
</header>

<dialog class="m-menu" aria-label="전체 메뉴">
  <div class="m-menu-inner">
    <div class="m-menu-head">
      <strong>전체 메뉴</strong>
      <button type="button" class="m-close" aria-label="메뉴 닫기"></button>
    </div>
    <nav aria-label="전체 메뉴">
      <details class="m-group" name="m-group">
        <summary>회사소개</summary>
        <ul>
          <li><a href="#">인사말</a></li>
          <li><a href="#">연혁</a></li>
          <li><a href="#">오시는 길</a></li>
        </ul>
      </details>
      <details class="m-group" name="m-group">
        <summary>사업분야</summary>
        <ul>
          <li><a href="#">웹 구축</a></li>
          <li><a href="#">유지보수</a></li>
          <li><a href="#">컨설팅</a></li>
        </ul>
      </details>
      <details class="m-group" name="m-group">
        <summary>고객지원</summary>
        <ul>
          <li><a href="#">공지사항</a></li>
          <li><a href="#">자주 묻는 질문</a></li>
          <li><a href="#">문의하기</a></li>
        </ul>
      </details>
      <a class="m-single" href="#">채용</a>
    </nav>
  </div>
</dialog>
```

```css demo=mobile
.m-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 8px 0 20px;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
}
.m-logo {
  color: #1f2328;
  font-size: 18px;
  font-weight: 800;
  text-decoration: none;
}
.m-open,
.m-close {
  position: relative;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: none;
  color: #1f2328;
  cursor: pointer;
}
.m-open {
  display: grid;
  place-content: center;
  gap: 5px;
}
.m-open span {
  display: block;
  width: 22px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
}
.m-close::before,
.m-close::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 20px;
  height: 2px;
  margin: auto;
  border-radius: 2px;
  background: currentColor;
  rotate: 45deg;
}
.m-close::after {
  rotate: -45deg;
}
.m-open:focus-visible,
.m-close:focus-visible,
.m-group summary:focus-visible,
.m-menu a:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: -2px;
  border-radius: 8px;
}

/* 판: 오른쪽에 붙은 전체 높이 dialog */
.m-menu {
  width: min(320px, 85vw);
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0 0 0 auto;
  padding: 0;
  border: 0;
  background: #fff;
  translate: 100% 0;
  transition: translate 0.3s, overlay 0.3s allow-discrete, display 0.3s allow-discrete;
}
.m-menu[open] {
  translate: 0 0;
}
@starting-style {
  .m-menu[open] { translate: 100% 0; }
}
.m-menu::backdrop {
  background: rgb(17 24 39 / 0);
  transition: background 0.3s, overlay 0.3s allow-discrete, display 0.3s allow-discrete;
}
.m-menu[open]::backdrop {
  background: rgb(17 24 39 / 0.5);
}
@starting-style {
  .m-menu[open]::backdrop { background: rgb(17 24 39 / 0); }
}
/* 열려 있는 동안 뒤 화면이 스크롤되지 않게 */
html:has(.m-menu[open]) {
  overflow: hidden;
}

.m-menu-inner {
  height: 100%;
  overflow-y: auto;
}
.m-menu-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 8px 0 20px;
  border-bottom: 1px solid #e5e7eb;
}
.m-group summary,
.m-single {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  color: #1f2328;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  list-style: none;
}
.m-group summary::-webkit-details-marker {
  display: none;
}
.m-group summary::after {
  content: '';
  width: 7px;
  height: 7px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  rotate: 45deg;
  translate: 0 -2px;
  transition: rotate 0.2s;
}
.m-group[open] summary::after {
  rotate: 225deg;
  translate: 0 2px;
}
.m-group ul {
  margin: 0;
  padding: 4px 0 12px;
  list-style: none;
  background: #f6f7f9;
}
.m-group ul a {
  display: block;
  padding: 10px 32px;
  color: #4b5563;
  font-size: 15px;
  text-decoration: none;
}

@media (prefers-reduced-motion: reduce) {
  .m-menu,
  .m-menu::backdrop,
  .m-group summary::after { transition: none; }
}
```

```js demo=mobile
const mMenu = document.querySelector('.m-menu');
const mOpen = document.querySelector('.m-open');

mOpen.addEventListener('click', () => mMenu.showModal());
mMenu.querySelector('.m-close').addEventListener('click', () => mMenu.close());

// 판 바깥(어두운 배경)을 누르면 닫는다
mMenu.addEventListener('click', (e) => {
  if (e.target === mMenu) mMenu.close();
});
```

```html demo=mobile hidden
<div class="demo-content">
  <h2>본문 영역</h2>
  <p>오른쪽 위 버튼을 누르면 메뉴 판이 열린다. Esc를 누르거나 어두운 곳을 눌러도 닫힌다.</p>
</div>
```

여는 움직임은 `@starting-style`과 `transition-behavior: allow-discrete`(위 코드의 `allow-discrete`)로 만들었다. 이걸 모르는 브라우저에서는 움직임 없이 바로 열리고 닫힐 뿐 메뉴는 그대로 쓸 수 있다. `details`에 같은 `name`을 주면 한 번에 하나만 펼쳐지는데, 이것도 모르는 브라우저에서는 여러 개가 같이 펼쳐질 뿐이다.

## 스크롤하면 숨는 헤더

아래로 내리면 헤더가 위로 숨고, 조금이라도 올리면 다시 나온다. 읽는 동안에는 화면을 넓게 쓰고, 메뉴가 필요하면 바로 꺼낼 수 있다. 결과 창 안을 스크롤해 보면 된다.

```html demo=hide height=360
<header class="hide-header">
  <a class="hide-logo" href="#">haneul</a>
  <nav aria-label="주 메뉴">
    <a href="#">소개</a>
    <a href="#">작업</a>
    <a href="#">문의</a>
  </nav>
</header>
```

```css demo=hide
.hide-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 20px;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
  transition: translate 0.3s;
}
.hide-header.is-hidden {
  translate: 0 -100%;
}
/* 키보드로 헤더 안에 들어오면 숨어 있어도 다시 보여 준다 */
.hide-header:focus-within {
  translate: 0 0;
}
.hide-logo {
  color: #1f2328;
  font-size: 18px;
  font-weight: 800;
  text-decoration: none;
}
.hide-header nav {
  display: flex;
  gap: 4px;
}
.hide-header nav a {
  padding: 8px 10px;
  color: #4b5563;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}
.hide-header a:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: -2px;
  border-radius: 6px;
}

@media (prefers-reduced-motion: reduce) {
  .hide-header { transition: none; }
}
```

```js demo=hide
const hideHeader = document.querySelector('.hide-header');
let lastY = window.scrollY;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (Math.abs(y - lastY) < 8) return; // 살짝 떨리는 정도는 무시
  // 헤더 높이보다 위에서는 항상 보이게
  hideHeader.classList.toggle('is-hidden', y > lastY && y > hideHeader.offsetHeight);
  lastY = y;
}, { passive: true });
```

```html demo=hide hidden
<div class="demo-content">
  <h2>스크롤해 보세요</h2>
  <p>아래로 내리면 헤더가 숨고, 조금만 올려도 다시 나온다.</p>
  <p>본문이 길어서 스크롤이 생기도록 채운 문단이다. 읽는 동안에는 헤더가 숨어서 화면을 넓게 쓴다.</p>
  <p>메뉴가 필요하면 위로 살짝 올리면 된다. 모바일에서 특히 자주 쓰는 방식이다.</p>
  <p>키보드로 Tab을 눌러 헤더 메뉴로 들어가면 숨어 있던 헤더가 다시 보인다.</p>
  <p>마지막 문단이다.</p>
</div>
```

```css demo=hide hidden
.demo-content { min-height: 1000px; }
```

## 현재 위치 표시

긴 페이지 위에 붙은 메뉴가 지금 보고 있는 구역을 따라 표시된다. 스크롤 위치를 매번 계산하지 않고 `IntersectionObserver`로 화면 가운데 줄을 지나는 구역만 알아낸다. 메뉴를 누르면 그 구역으로 내려간다.

```html demo=spy height=360
<nav class="spy-nav" aria-label="페이지 안 이동">
  <a href="#spy-1" aria-current="true">개요</a>
  <a href="#spy-2">기능</a>
  <a href="#spy-3">요금</a>
  <a href="#spy-4">문의</a>
</nav>
<section class="spy-section" id="spy-1"><h2>개요</h2></section>
<section class="spy-section" id="spy-2"><h2>기능</h2></section>
<section class="spy-section" id="spy-3"><h2>요금</h2></section>
<section class="spy-section" id="spy-4"><h2>문의</h2></section>
```

```css demo=spy
.spy-nav {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  gap: 4px;
  padding: 8px 12px;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
}
.spy-nav a {
  padding: 8px 14px;
  border-radius: 999px;
  color: #4b5563;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}
.spy-nav a[aria-current="true"] {
  background: #1557b0;
  color: #fff;
}
.spy-nav a:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: 2px;
}
.spy-section {
  min-height: 70vh;
  padding: 24px 20px;
  scroll-margin-top: 52px; /* 붙어 있는 메뉴에 제목이 가리지 않게 */
}
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
```

```js demo=spy
const spyLinks = document.querySelectorAll('.spy-nav a');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    spyLinks.forEach((link) => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-50% 0px -50% 0px' }); // 화면 가운데 줄을 지나는 구역만

document.querySelectorAll('.spy-section').forEach((section) => spyObserver.observe(section));
```

```css demo=spy hidden
.spy-section:nth-of-type(odd) { background: #fff; }
.spy-section h2 { margin: 0; font-size: 20px; }
```

## 쓰기 전에

- **하위 메뉴가 있는 항목은 버튼으로 만들었다.** 드롭다운처럼 눌러서 여는 항목이 링크면, 터치에서 누르는 순간 페이지가 넘어가 버려 하위 메뉴를 볼 수 없다. 1차 메뉴도 페이지가 있어야 한다면 하위 메뉴 첫 줄에 그 페이지 링크를 넣는다.
- **전체 펼침 메뉴는 PC용이다.** `:hover`로 여는 방식이라 터치에서는 동작이 브라우저마다 다를 수 있다. 모바일은 모바일 전체 메뉴 방식으로 따로 보여 주는 게 안전하다.
- **`dialog`를 쓰면 포커스 가두기를 직접 짜지 않아도 된다.** `showModal()`로 열면 판 바깥은 Tab으로 갈 수 없고, 닫으면 포커스가 연 버튼으로 돌아온다.
- 크롬과 파이어폭스에서 마우스·키보드로 확인했다. 사파리와 실제 휴대폰 터치는 확인하지 못했다.

```css demo hidden
* { box-sizing: border-box; }
html { background: #f6f7f9; }
body {
  margin: 0;
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: #1f2328;
  background: #f6f7f9;
  display: flex;
  flex-direction: column;
}
/* 숨김 예시 내용은 메뉴 코드보다 먼저 들어가서 순서만 뒤로 */
.demo-content { order: 1; padding: 24px 20px; }
.demo-content h2 { margin: 0 0 8px; font-size: 18px; }
.demo-content p { margin: 0 0 14px; color: #4b5563; font-size: 14px; line-height: 1.8; }
```
