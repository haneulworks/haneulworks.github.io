---
title: '햄버거 버튼 인터랙션 모음'
description: 'X자, 회전, 순서대로 모이기, 화살표, 길이 다른 줄, 두 줄까지. 눌러 보고 마음에 드는 햄버거 버튼을 HTML·CSS·JS 그대로 복사해 쓰는 모음.'
pubDate: '2026-12-09'
category: 'interaction/button'
tags: ['CSS', '햄버거 버튼', 'transform', '애니메이션']
draft: false
---

버튼을 눌러 보고 마음에 드는 걸 HTML·CSS·JS 그대로 복사해 쓰면 된다. 모두 `aria-expanded` 값에 따라 모양이 바뀌고, 줄 두께와 간격은 `--bar`, `--gap` 변수로 바꾼다. 실제 메뉴와 연결할 때는 버튼에 `aria-controls="메뉴 id"`를 더한다. 메뉴를 여닫는 방법과 X가 어긋나지 않게 맞추는 원리는 [햄버거 버튼 구현](/blog/hamburger-button/)에 정리했다. 버튼으로 여는 메뉴 판은 [메뉴 인터랙션 모음](/blog/menu-interactions/)에 있다.

## X자

```html demo=x
<button type="button" class="burger-x" aria-label="메뉴" aria-expanded="false">
  <span></span><span></span><span></span>
</button>
```

```css demo=x
.burger-x {
  --bar: 2px;  /* 줄 두께 */
  --gap: 6px;  /* 줄 간격 */
  --move: calc(var(--gap) + var(--bar));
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
.burger-x span {
  display: block;
  width: 22px;
  height: var(--bar);
  border-radius: var(--bar);
  background: currentColor;
  transition: transform 0.3s, opacity 0.3s;
}
.burger-x[aria-expanded="true"] span:nth-child(1) {
  transform: translateY(var(--move)) rotate(45deg);
}
.burger-x[aria-expanded="true"] span:nth-child(2) {
  opacity: 0;
}
.burger-x[aria-expanded="true"] span:nth-child(3) {
  transform: translateY(calc(var(--move) * -1)) rotate(-45deg);
}

@media (prefers-reduced-motion: reduce) {
  .burger-x span { transition: none; }
}
```

```js demo=x
document.querySelectorAll('.burger-x').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
  });
});
```

## 회전하며 X

```html demo=spin
<button type="button" class="burger-spin" aria-label="메뉴" aria-expanded="false">
  <span></span><span></span><span></span>
</button>
```

```css demo=spin
.burger-spin {
  --bar: 2px;
  --gap: 6px;
  --move: calc(var(--gap) + var(--bar));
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
.burger-spin span {
  display: block;
  width: 22px;
  height: var(--bar);
  border-radius: var(--bar);
  background: currentColor;
  transition: transform 0.45s, opacity 0.2s;
}
/* 45° 대신 225°·135°로 돌려서 한 바퀴 반 도는 느낌을 준다 */
.burger-spin[aria-expanded="true"] span:nth-child(1) {
  transform: translateY(var(--move)) rotate(225deg);
}
.burger-spin[aria-expanded="true"] span:nth-child(2) {
  opacity: 0;
}
.burger-spin[aria-expanded="true"] span:nth-child(3) {
  transform: translateY(calc(var(--move) * -1)) rotate(135deg);
}

@media (prefers-reduced-motion: reduce) {
  .burger-spin span { transition: none; }
}
```

```js demo=spin
document.querySelectorAll('.burger-spin').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
  });
});
```

## 모였다가 X

가운데로 먼저 모인 뒤 돌아간다. 닫을 때는 반대로 펴진 다음 벌어진다. 이동과 회전을 따로 움직이려고 `transform` 대신 `translate`, `rotate` 속성을 나눠 썼다 (Chrome 104, Safari 14.1, Firefox 72).

```html demo=step
<button type="button" class="burger-step" aria-label="메뉴" aria-expanded="false">
  <span></span><span></span><span></span>
</button>
```

```css demo=step
.burger-step {
  --bar: 2px;
  --gap: 6px;
  --move: calc(var(--gap) + var(--bar));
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
.burger-step span {
  display: block;
  width: 22px;
  height: var(--bar);
  border-radius: var(--bar);
  background: currentColor;
  /* 닫힐 때: 회전을 먼저 풀고 → 벌어진다 */
  transition: rotate 0.2s, translate 0.2s 0.2s, opacity 0s 0.2s;
}
.burger-step[aria-expanded="true"] span {
  /* 열릴 때: 먼저 모이고 → 돌아간다 */
  transition: translate 0.2s, rotate 0.2s 0.2s, opacity 0s 0.2s;
}
.burger-step[aria-expanded="true"] span:nth-child(1) {
  translate: 0 var(--move);
  rotate: 45deg;
}
.burger-step[aria-expanded="true"] span:nth-child(2) {
  opacity: 0;
}
.burger-step[aria-expanded="true"] span:nth-child(3) {
  translate: 0 calc(var(--move) * -1);
  rotate: -45deg;
}

@media (prefers-reduced-motion: reduce) {
  .burger-step span,
  .burger-step[aria-expanded="true"] span { transition: none; }
}
```

```js demo=step
document.querySelectorAll('.burger-step').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
  });
});
```

## 화살표

위·아래 줄이 짧아지면서 왼쪽 끝으로 모여 ← 모양이 된다. 메뉴보다 "뒤로 가기"나 패널 닫기에 어울린다.

```html demo=arrow
<button type="button" class="burger-arrow" aria-label="메뉴" aria-expanded="false">
  <span></span><span></span><span></span>
</button>
```

```css demo=arrow
.burger-arrow {
  --bar: 2px;
  --gap: 6px;
  --move: calc(var(--gap) + var(--bar));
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
.burger-arrow span {
  display: block;
  width: 22px;
  height: var(--bar);
  border-radius: var(--bar);
  background: currentColor;
  transform-origin: left center; /* 왼쪽 끝을 기준으로 돈다 */
  transition: transform 0.3s;
}
.burger-arrow[aria-expanded="true"] span:nth-child(1) {
  transform: translateY(var(--move)) rotate(-45deg) scaleX(0.5);
}
.burger-arrow[aria-expanded="true"] span:nth-child(3) {
  transform: translateY(calc(var(--move) * -1)) rotate(45deg) scaleX(0.5);
}

@media (prefers-reduced-motion: reduce) {
  .burger-arrow span { transition: none; }
}
```

```js demo=arrow
document.querySelectorAll('.burger-arrow').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
  });
});
```

## 길이 다른 줄

줄 길이를 다르게 두고, 마우스를 올리면 길이가 맞춰진다. 누르면 X가 된다.

```html demo=stagger
<button type="button" class="burger-stagger" aria-label="메뉴" aria-expanded="false">
  <span></span><span></span><span></span>
</button>
```

```css demo=stagger
.burger-stagger {
  --bar: 2px;
  --gap: 6px;
  --move: calc(var(--gap) + var(--bar));
  display: grid;
  place-content: center;
  justify-items: end; /* 짧은 줄을 오른쪽에 맞춘다 */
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
.burger-stagger span {
  display: block;
  width: 22px;
  height: var(--bar);
  border-radius: var(--bar);
  background: currentColor;
  transition: transform 0.3s, opacity 0.3s, width 0.3s;
}
.burger-stagger span:nth-child(2) { width: 16px; }
.burger-stagger span:nth-child(3) { width: 10px; }

@media (hover: hover) {
  .burger-stagger:hover span { width: 22px; }
}
.burger-stagger[aria-expanded="true"] span { width: 22px; }
.burger-stagger[aria-expanded="true"] span:nth-child(1) {
  transform: translateY(var(--move)) rotate(45deg);
}
.burger-stagger[aria-expanded="true"] span:nth-child(2) {
  opacity: 0;
}
.burger-stagger[aria-expanded="true"] span:nth-child(3) {
  transform: translateY(calc(var(--move) * -1)) rotate(-45deg);
}

@media (prefers-reduced-motion: reduce) {
  .burger-stagger span { transition: none; }
}
```

```js demo=stagger
document.querySelectorAll('.burger-stagger').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
  });
});
```

## 두 줄

줄이 두 개라 각자 절반씩만 움직이면 된다.

```html demo=two
<button type="button" class="burger-two" aria-label="메뉴" aria-expanded="false">
  <span></span><span></span>
</button>
```

```css demo=two
.burger-two {
  --bar: 2px;
  --gap: 6px;
  --move: calc((var(--gap) + var(--bar)) / 2);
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
.burger-two span {
  display: block;
  width: 22px;
  height: var(--bar);
  border-radius: var(--bar);
  background: currentColor;
  transition: transform 0.3s;
}
.burger-two[aria-expanded="true"] span:nth-child(1) {
  transform: translateY(var(--move)) rotate(45deg);
}
.burger-two[aria-expanded="true"] span:nth-child(2) {
  transform: translateY(calc(var(--move) * -1)) rotate(-45deg);
}

@media (prefers-reduced-motion: reduce) {
  .burger-two span { transition: none; }
}
```

```js demo=two
document.querySelectorAll('.burger-two').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
  });
});
```

```html demo hidden
<p class="demo-hint">눌러 보세요</p>
```

```css demo hidden
html { background: #f6f7f9; }
body {
  display: grid;
  place-items: center;
  align-content: center;
  gap: 18px;
  min-height: 190px;
  margin: 0;
  color: #1f2328;
}
body > button { scale: 1.6; } /* 미리보기에서만 크게 */
body > button:hover { background: #eceef1; }
body > button:focus-visible { outline: 2px solid #3f6b4f; outline-offset: 2px; }
.demo-hint { order: 1; margin: 0; font-size: 13px; color: #6b7280; }
