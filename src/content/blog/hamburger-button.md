---
title: '햄버거 버튼 구현'
description: '세 줄이 X로 바뀌는 모바일 메뉴 버튼. X가 가운데서 어긋나는 transform 순서 문제를 직접 재서 고치고, div를 button과 aria-expanded로 바꿔 키보드·스크린리더까지 대응했다.'
pubDate: '2026-12-09'
category: 'dev/html-css'
level: 'intermediate'
tags: ['CSS', 'transform', '접근성', 'aria-expanded', 'jQuery']
draft: false
---

모바일 메뉴 버튼은 줄 세 개로 만들고, 누르면 위·아래 줄을 돌려 X로 바꾼다. 가운데 줄은 숨긴다. 상태는 버튼에 `active` 클래스를 붙였다 뗐다 하는 걸로 구분한다.

설명 없이 바로 가져다 쓸 버튼이 필요하면 모음에서 미리보기를 보고 코드를 복사하면 된다.

<a class="link-card" href="/blog/hamburger-button-interactions/">
  <span class="link-card-label">인터랙션 › 버튼</span>
  <strong class="link-card-title">햄버거 버튼 인터랙션 모음</strong>
  <span class="link-card-desc">X자, 회전, 모였다가 X, 화살표, 길이 다른 줄, 두 줄까지 6가지</span>
</a>

## 기본 구조

```html
<div class="ham_btn">
    <div class="ham_bar_01"></div>
    <div class="ham_bar_02"></div>
    <div class="ham_bar_03"></div>
</div>
```

```css
.ham_btn .ham_bar_01,
.ham_btn .ham_bar_02,
.ham_btn .ham_bar_03{
    width: 30px;
    height: 2px;
    background-color: #000;
    margin: 8px 0;
    transition: 0.4s;
}

/* active 되었을 때 */
.ham_btn.active .ham_bar_01{
    transform: rotate(-45deg) translate(-8px, 8px);
}
.ham_btn.active .ham_bar_02{
    opacity:0;
}
.ham_btn.active .ham_bar_03{
    transform: rotate(45deg) translate(-6px, -6px);
}
```

```js
$(document).ready(function(){
    $(".ham_btn").click(function(){
        $(this).toggleClass("active");
    });
});
```

`transition`을 줄에 걸어 두었기 때문에 클래스만 바꿔도 X로 바뀌는 과정이 애니메이션으로 보인다.

## X를 정확히 가운데에 맞추기

위 코드로 X가 만들어지긴 하는데, 테스트 페이지에서 줄의 중심 좌표를 재 보면 조금 어긋나 있다.

| | 가운데 줄 기준 위치 |
|---|---|
| 위 줄 중심 | 1.31px 아래 |
| 아래 줄 중심 | 1.51px 아래 |

X가 가운데보다 1px 남짓 아래에서 교차하고, 두 줄의 중심도 서로 맞지 않는다. `translate` 값을 눈으로 보며 맞췄기 때문이다.

`rotate()` 뒤에 쓴 `translate()`는 화면의 가로·세로가 아니라 **돌아간 축**을 따라 움직인다. 그래서 `translate(-8px, 8px)`이 실제로는 아래로 약 11.3px, `translate(-6px, -6px)`이 위로 약 8.5px 이동한다. 줄 사이 거리는 10px(줄 높이 2px + 간격 8px)이라 양쪽 다 조금씩 빗나간다.

순서를 바꿔서 **먼저 세로로 옮기고 나중에 돌리면** 계산이 단순해진다. 옮길 거리는 줄 높이 + 간격이다.

```css
.menu-btn[aria-expanded="true"] span:nth-child(1) {
  transform: translateY(calc(var(--gap) + var(--bar))) rotate(45deg);
}
.menu-btn[aria-expanded="true"] span:nth-child(3) {
  transform: translateY(calc((var(--gap) + var(--bar)) * -1)) rotate(-45deg);
}
```

같은 방식으로 재 보면 세 줄의 중심이 정확히 한 점에 모인다. 간격이나 두께를 바꿔도 변수만 고치면 되고, `translate` 값을 다시 맞출 필요가 없다.

## `div` 대신 `button`

`div`는 클릭은 되지만 Tab으로 갈 수 없고 Enter·Space에도 반응하지 않는다. 스크린리더에서는 버튼인지도 알 수 없다. `<button type="button">`으로 바꾸면 키보드 동작은 따로 만들 필요가 없다.

```html
<button type="button" class="menu-btn" aria-label="메뉴" aria-expanded="false" aria-controls="site-nav">
  <span></span><span></span><span></span>
</button>
<nav id="site-nav" class="drawer">···</nav>
```

- `aria-label="메뉴"` — 아이콘만 있는 버튼이라 이름을 붙인다.
- `aria-expanded` — 메뉴가 열렸는지를 알린다. 열면 `true`, 닫으면 `false`.
- `aria-controls` — 이 버튼이 여닫는 영역의 `id`.

`aria-expanded`가 상태를 들고 있으니 `active` 클래스를 따로 둘 필요가 없다. CSS도 `[aria-expanded="true"]`로 잡으면 화면에 보이는 상태와 스크린리더에 전달되는 상태가 어긋날 일이 없다.

| | `active` 클래스 | `aria-expanded` |
|---|---|---|
| 화면 상태 | 클래스로 바꿈 | 속성으로 바꿈 |
| 스크린리더 | 열림·닫힘을 모름 | 펼침·접힘을 알 수 있음 |
| 관리할 것 | 클래스 + (접근성까지 하려면) 속성 | 속성 하나 |

버튼 크기는 줄 길이가 아니라 버튼 자체로 잡는다. 원래 코드는 클릭 영역이 줄을 감싼 크기 그대로라 테스트 페이지에서 재 보면 30 × 22px밖에 안 된다. 줄 위아래 `margin`은 부모 밖으로 빠져나가서 클릭 영역에 들어가지 않는다. 아래 최종 코드는 44 × 44px로 잡고 줄은 가운데에 둔다. WCAG 2.2 기준으로 터치 영역은 최소 24 × 24px(AA), 권장 44 × 44px(AAA)이다.

jQuery로 쓴다면 `toggleClass` 대신 속성을 바꾼다. 메뉴를 여닫는 건 아래 최종 코드처럼 CSS에 맡긴다.

```js
$('.menu-btn').on('click', function () {
  const open = $(this).attr('aria-expanded') === 'true';
  $(this).attr('aria-expanded', String(!open));
});
```

## 최종 코드

모바일 앱 화면처럼 헤더는 그대로 두고, 메뉴가 오른쪽에서 밀려 들어오게 했다. 열림 상태는 버튼의 `aria-expanded` 하나만 바꾸고, 메뉴는 CSS가 그 값을 보고 연다.

```html demo height=700
<div class="app">
  <header class="app-head">
    <strong class="logo">haneulworks</strong>
    <button type="button" class="menu-btn" aria-label="메뉴" aria-expanded="false" aria-controls="site-nav">
      <span></span><span></span><span></span>
    </button>
  </header>

  <nav id="site-nav" class="drawer" aria-label="전체 메뉴">
    <a href="#" aria-current="page">홈</a>
    <a href="#">카테고리</a>
    <a href="#">태그</a>
    <a href="#">아카이브</a>
    <a href="#">소개</a>
  </nav>
  <div class="backdrop"></div>

  <main class="app-body"><!-- 본문 --></main>
</div>
```

```css demo
.menu-btn {
  --bar: 2px;  /* 줄 두께 */
  --gap: 6px;  /* 줄 간격 */
  display: grid;
  place-content: center;
  gap: var(--gap);
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: none;
  color: inherit;
  cursor: pointer;
}
.menu-btn span {
  display: block;
  width: 22px;
  height: var(--bar);
  border-radius: var(--bar);
  background: currentColor;
  transition: transform 0.3s, opacity 0.3s;
}
.menu-btn[aria-expanded="true"] span:nth-child(1) {
  transform: translateY(calc(var(--gap) + var(--bar))) rotate(45deg);
}
.menu-btn[aria-expanded="true"] span:nth-child(2) {
  opacity: 0;
}
.menu-btn[aria-expanded="true"] span:nth-child(3) {
  transform: translateY(calc((var(--gap) + var(--bar)) * -1)) rotate(-45deg);
}

/* 메뉴: 헤더 아래에서 오른쪽 → 왼쪽으로 열림 */
.drawer {
  position: absolute;
  top: var(--head-h);
  right: 0;
  bottom: 0;
  width: 78%;
  transform: translateX(100%);
  visibility: hidden;
  transition: transform 0.3s, visibility 0s 0.3s;
}
.backdrop {
  position: absolute;
  inset: var(--head-h) 0 0;
  background: rgb(16 24 40 / 0.4);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s, visibility 0s 0.3s;
}
.app:has(.menu-btn[aria-expanded="true"]) :is(.drawer, .backdrop) {
  visibility: visible;
  transition-delay: 0s;
}
.app:has(.menu-btn[aria-expanded="true"]) .drawer { transform: none; }
.app:has(.menu-btn[aria-expanded="true"]) .backdrop { opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  .menu-btn span, .drawer, .backdrop { transition: none; }
}
```

```js demo
const btn = document.querySelector('.menu-btn');

function setOpen(open) {
  btn.setAttribute('aria-expanded', String(open));
}

btn.addEventListener('click', () => {
  setOpen(btn.getAttribute('aria-expanded') !== 'true');
});

// 어두운 배경을 누르면 닫는다
document.querySelector('.backdrop').addEventListener('click', () => setOpen(false));

// Esc로 닫고 포커스를 버튼으로 돌려준다
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
    setOpen(false);
    btn.focus();
  }
});
```

JS는 속성 하나만 바꾸고, 메뉴와 배경을 여는 건 CSS의 `:has()`가 맡는다 ([CSS 조건문 정리](/blog/css-conditionals/) 참고). 상태가 한 곳에만 있어서 버튼 모양과 메뉴가 따로 놀 일이 없다. `:has()`는 Chrome 105, Safari 15.4, Firefox 121부터 된다. 더 오래된 브라우저까지 맞춰야 하면 `setOpen` 안에서 메뉴에 클래스를 같이 붙인다.

메뉴는 `transform`으로 화면 밖에 두고 `visibility: hidden`을 같이 준다. `visibility`에는 닫힐 때만 0.3초 지연을 걸어서, 밀려 나가는 애니메이션이 끝난 다음에 숨겨지게 했다.

줄 색은 `currentColor`로 두어서 버튼의 `color`만 바꾸면 따라간다.

## 주의할 점

- `aria-label`을 열 때 "닫기", 닫을 때 "메뉴"로 같이 바꾸지 않는다. `aria-expanded`가 이미 상태를 알려 주기 때문에 이름까지 바꾸면 같은 정보를 두 번 듣게 된다.
- 닫힌 메뉴는 `transform`으로 밀어내기만 하면 안 된다. 화면에는 안 보여도 안쪽 링크로 Tab이 들어간다. `visibility: hidden`, `display: none`, `hidden` 속성 중 하나로 같이 숨겨야 한다.
- 움직임 줄이기 설정을 켠 사용자에게는 `prefers-reduced-motion`으로 애니메이션을 끈다.

```css demo hidden
* { box-sizing: border-box; }
html { background: #e9ecef; }
body {
  margin: 0;
  padding: 24px 16px;
  background: #e9ecef;
  color: #1f2328;
}
.app {
  --head-h: 60px;
  position: relative;
  width: 100%;
  max-width: 360px;
  height: 640px;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid #d6dbe1;
  border-radius: 28px;
  background: #f6f7f9;
  box-shadow: 0 20px 50px rgba(16, 24, 40, 0.14);
}
.app-head {
  position: relative;
  z-index: 2;
  display: flex; align-items: center; justify-content: space-between;
  height: var(--head-h);
  padding: 0 8px 0 20px;
  border-bottom: 1px solid #e7eaee;
  background: #fff;
}
.logo { font-size: 16px; letter-spacing: -0.01em; }
.menu-btn:hover { background: #f1f3f5; }
.menu-btn:focus-visible { outline: 2px solid #3f6b4f; outline-offset: 2px; }
.drawer {
  z-index: 2;
  display: flex; flex-direction: column; gap: 2px;
  padding: 16px 12px;
  border-left: 1px solid #e7eaee;
  background: #fff;
  box-shadow: -12px 0 32px rgba(16, 24, 40, 0.12);
}
.drawer a {
  padding: 14px 14px;
  border-radius: 12px;
  color: #1f2328; font-size: 15px; font-weight: 500; text-decoration: none;
}
.drawer a:hover { background: #f1f3f5; }
.drawer a[aria-current="page"] { background: #eef4f0; color: #2f523c; font-weight: 700; }
.drawer a:focus-visible { outline: 2px solid #3f6b4f; outline-offset: -2px; }
.backdrop { z-index: 1; }
.app-body { height: calc(100% - var(--head-h)); padding: 20px; overflow: hidden; }
.feed-title { margin: 0 0 14px; font-size: 18px; }
.feed { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; }
.feed li {
  padding: 16px;
  border: 1px solid #e7eaee; border-radius: 16px; background: #fff;
}
.feed .tag { font-size: 12px; font-weight: 600; color: #3f6b4f; }
.feed strong { display: block; margin: 4px 0 6px; font-size: 15px; }
.feed p { margin: 0; font-size: 13px; line-height: 1.5; color: #6b7280; }
```

```js demo hidden
document.querySelector('.app-body').innerHTML = `
  <h1 class="feed-title">최근 글</h1>
  <ul class="feed">
    <li><span class="tag">HTML·CSS</span><strong>햄버거 버튼 구현</strong><p>세 줄이 X로 바뀌는 메뉴 버튼과 접근성 처리</p></li>
    <li><span class="tag">HTML·CSS</span><strong>CSS 조건문 정리</strong><p>:has, @container, if()까지 조건을 거는 방법</p></li>
    <li><span class="tag">JavaScript</span><strong>동적 요소 이벤트 위임 구현</strong><p>나중에 추가된 버튼에도 이벤트가 걸리게</p></li>
  </ul>`;
