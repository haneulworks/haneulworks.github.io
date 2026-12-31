---
title: '스크롤 유도 애니메이션 모음'
description: '모바일 표가 옆으로 더 있다는 표시, 첫 화면 아래에 내용이 더 있다는 표시 6가지. 넘칠 때만 보이고 한 번 밀면 사라지며, 움직임 줄이기 설정에서는 멈춘다.'
pubDate: '2026-12-31'
category: 'interaction/effect'
tags: ['CSS', '스크롤', '애니메이션', 'keyframes', '접근성']
draft: false
---

표나 카드 목록이 옆으로 더 있다는 것, 첫 화면 아래에 내용이 더 있다는 것을 알려 주는 표시 모음이다. 앞의 세 개는 가로 스크롤, 뒤의 세 개는 첫 화면용이다. 모두 `prefers-reduced-motion`이 켜져 있으면 움직임만 멈추고 표시는 남는다.

## 화살표 막

모바일 팝업 안의 넓은 표 위에 반투명 막을 깔고 오른쪽으로 흐르는 화살표를 띄운다. 막은 `pointer-events: none`이라 위에서 바로 밀 수 있고, 한 번 밀거나 표가 넘치지 않으면 사라진다.

예전에 SCSS로 짰던 코드는 `$arrows-size/3` 같은 `/` 나눗셈이 [Sass 2.0에서 깨진 CSS로 나오고](/blog/scss-import-migration/), 테두리 색을 매 프레임 바꾸는 방식이라 `opacity`와 `translate`로 다시 짰다.

```html demo=arrow
<div class="scroll-box">
  <div class="scroll-box-inner" tabindex="0" role="region" aria-label="주문 내역">
    <table class="demo-table">
      <thead>
        <tr><th scope="col">주문번호</th><th scope="col">상품명</th><th scope="col">수량</th><th scope="col">결제 금액</th><th scope="col">상태</th></tr>
      </thead>
      <tbody>
        <tr><td>20261231-0142</td><td>린넨 셔츠 화이트</td><td>1</td><td>39,000원</td><td>배송 중</td></tr>
        <tr><td>20261228-0087</td><td>코튼 와이드 팬츠</td><td>2</td><td>78,000원</td><td>배송 완료</td></tr>
        <tr><td>20261220-0031</td><td>울 블렌드 머플러</td><td>1</td><td>25,000원</td><td>구매 확정</td></tr>
      </tbody>
    </table>
  </div>
  <div class="scroll-hint" aria-hidden="true">
    <span class="scroll-hint-arrows"><span></span><span></span></span>
    <span class="scroll-hint-text">옆으로 밀어서 보기</span>
  </div>
</div>
```

```css demo=arrow
.scroll-box {
  position: relative;
}
.scroll-box-inner {
  overflow-x: auto;
}
.scroll-box-inner:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: 2px;
}
.scroll-hint {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border-radius: inherit;
  background: rgb(17 24 39 / 0.72);
  color: #fff;
  pointer-events: none; /* 막 위에서도 바로 밀 수 있게 */
  transition: opacity 0.3s, visibility 0.3s;
}
.scroll-hint.is-hidden {
  opacity: 0;
  visibility: hidden;
}
.scroll-hint-arrows {
  display: flex;
}
.scroll-hint-arrows span {
  width: 18px;
  height: 18px;
  border-right: 4px solid currentColor;
  border-bottom: 4px solid currentColor;
  border-radius: 2px;
  rotate: -45deg;
  opacity: 0;
  animation: hint-right 1.4s ease-in-out infinite;
}
.scroll-hint-arrows span + span {
  margin-left: -2px;
  animation-delay: 0.15s;
}
.scroll-hint-text {
  font-size: 14px;
  font-weight: 600;
}

@keyframes hint-right {
  0% { opacity: 0; translate: -10px 0; }
  40% { opacity: 1; }
  100% { opacity: 0; translate: 10px 0; }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-hint-arrows span { animation: none; opacity: 1; }
}
```

```js demo=arrow
document.querySelectorAll('.scroll-box').forEach((box) => {
  const inner = box.querySelector('.scroll-box-inner');
  const hint = box.querySelector('.scroll-hint');
  let scrolled = false;

  // 한 번 밀었거나, 표가 넘치지 않으면 숨긴다
  const update = () => {
    hint.classList.toggle('is-hidden', scrolled || inner.scrollWidth <= inner.clientWidth);
  };

  inner.addEventListener('scroll', () => {
    scrolled = true;
    update();
  }, { once: true, passive: true });
  new ResizeObserver(update).observe(inner);
});
```

## 가장자리 그림자

JS 없이 양 끝에 그림자를 깐다. 더 밀 수 있는 쪽에만 그림자가 보이고, 끝까지 밀면 그쪽 그림자가 사라진다. 배경 네 겹 중 흰 그라데이션 두 개는 `local`이라 내용과 같이 움직이면서 그림자를 덮었다 걷었다 한다. 그래서 표 칸에는 배경색을 넣지 않는다.

```html demo=shadow
<div class="shadow-x" tabindex="0" role="region" aria-label="요금제 비교">
  <table class="demo-table">
    <thead>
      <tr><th scope="col">구분</th><th scope="col">베이직</th><th scope="col">스탠다드</th><th scope="col">프리미엄</th><th scope="col">엔터프라이즈</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">월 요금</th><td>9,900원</td><td>19,900원</td><td>39,900원</td><td>별도 문의</td></tr>
      <tr><th scope="row">저장 공간</th><td>10GB</td><td>100GB</td><td>1TB</td><td>무제한</td></tr>
      <tr><th scope="row">사용자 수</th><td>1명</td><td>5명</td><td>20명</td><td>무제한</td></tr>
    </tbody>
  </table>
</div>
```

```css demo=shadow
.shadow-x {
  overflow-x: auto;
  background:
    linear-gradient(to right, #fff 40%, rgb(255 255 255 / 0)) left / 48px 100% no-repeat local,
    linear-gradient(to left, #fff 40%, rgb(255 255 255 / 0)) right / 48px 100% no-repeat local,
    radial-gradient(farthest-side at 0 50%, rgb(17 24 39 / 0.3), transparent) left / 20px 100% no-repeat scroll,
    radial-gradient(farthest-side at 100% 50%, rgb(17 24 39 / 0.3), transparent) right / 20px 100% no-repeat scroll;
  background-color: #fff;
}
.shadow-x:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: 2px;
}
```

## 스와이프 점

카드 목록 위에서 손가락 자리를 나타내는 점이 오른쪽에서 왼쪽으로 쓸고 지나간다. 막이 없어서 카드가 그대로 보이고, 화살표 막과 같은 방식으로 한 번 밀면 사라진다.

```html demo=swipe
<div class="swipe">
  <ul class="swipe-list" tabindex="0" aria-label="추천 상품">
    <li class="swipe-card"><span class="swipe-thumb" style="background: #dbeafe"></span><strong>린넨 셔츠</strong><span>39,000원</span></li>
    <li class="swipe-card"><span class="swipe-thumb" style="background: #fde2e4"></span><strong>와이드 팬츠</strong><span>39,000원</span></li>
    <li class="swipe-card"><span class="swipe-thumb" style="background: #e2f0d9"></span><strong>울 머플러</strong><span>25,000원</span></li>
    <li class="swipe-card"><span class="swipe-thumb" style="background: #fdf0d5"></span><strong>캔버스 백</strong><span>29,000원</span></li>
    <li class="swipe-card"><span class="swipe-thumb" style="background: #e9e3f5"></span><strong>니트 비니</strong><span>19,000원</span></li>
  </ul>
  <div class="swipe-hint" aria-hidden="true"><span class="swipe-dot"></span></div>
</div>
```

```css demo=swipe
.swipe {
  position: relative;
}
.swipe-list {
  display: flex;
  gap: 12px;
  margin: 0;
  padding: 4px 4px 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 4px; /* 안쪽 여백만큼 비워야 처음에 저절로 밀리지 않는다 */
  list-style: none;
}
.swipe-list:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: 2px;
}
.swipe-card {
  display: grid;
  gap: 4px;
  flex: none;
  width: 140px;
  padding: 10px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 1px 3px rgb(17 24 39 / 0.12);
  font-size: 14px;
  scroll-snap-align: start;
}
.swipe-card span:last-child {
  color: #5f6368;
}
.swipe-thumb {
  aspect-ratio: 1;
  margin-bottom: 6px;
  border-radius: 8px;
}
.swipe-hint {
  position: absolute;
  inset: 0 0 8px;
  display: grid;
  place-items: center;
  pointer-events: none;
  transition: opacity 0.3s, visibility 0.3s;
}
.swipe-hint.is-hidden {
  opacity: 0;
  visibility: hidden;
}
.swipe-dot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgb(17 24 39 / 0.7);
  box-shadow: 0 0 0 8px rgb(17 24 39 / 0.18);
  opacity: 0;
  animation: swipe-left 1.8s ease-in-out infinite;
}

@keyframes swipe-left {
  0% { opacity: 0; translate: 48px 0; scale: 0.8; }
  15% { opacity: 1; scale: 1; }
  70% { opacity: 1; translate: -48px 0; }
  100% { opacity: 0; translate: -48px 0; }
}

@media (prefers-reduced-motion: reduce) {
  .swipe-dot { animation: none; opacity: 1; }
}
```

```js demo=swipe
document.querySelectorAll('.swipe').forEach((box) => {
  const list = box.querySelector('.swipe-list');
  const hint = box.querySelector('.swipe-hint');
  let scrolled = false;

  const update = () => {
    hint.classList.toggle('is-hidden', scrolled || list.scrollWidth <= list.clientWidth);
  };

  list.addEventListener('scroll', () => {
    scrolled = true;
    update();
  }, { once: true, passive: true });
  new ResizeObserver(update).observe(list);
});
```

## 마우스 휠

첫 화면 맨 아래에 마우스 모양을 두고 휠이 아래로 굴러가는 움직임을 반복한다. 첫 화면 안에 `position: absolute`로 붙어 있어서 스크롤하면 화면과 같이 올라가 사라진다. 아래 세 개는 결과 창을 스크롤해 볼 수 있다.

```html demo=mouse height=360
<section class="hero">
  <h2>2027 봄 컬렉션</h2>
  <p>가볍게 걸치는 린넨과 코튼</p>
  <span class="scroll-mouse" aria-hidden="true"></span>
</section>
<section class="next">
  <h3>새로 들어온 상품</h3>
  <p>첫 화면 아래 내용이다.</p>
</section>
```

```css demo=mouse
/* 부모(.hero)에 position: relative */
.scroll-mouse {
  position: absolute;
  left: 50%;
  bottom: 28px;
  translate: -50% 0;
  width: 26px;
  height: 42px;
  border: 2px solid currentColor;
  border-radius: 13px;
}
.scroll-mouse::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 50%;
  width: 4px;
  height: 8px;
  margin-left: -2px;
  border-radius: 2px;
  background: currentColor;
  animation: wheel 1.6s ease-in-out infinite;
}

@keyframes wheel {
  0% { opacity: 0; translate: 0 0; }
  30% { opacity: 1; }
  100% { opacity: 0; translate: 0 12px; }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-mouse::before { animation: none; }
}
```

```css demo=mouse hidden
.hero { background: linear-gradient(160deg, #1e293b, #0f172a); color: #fff; }
.hero p { color: #cbd5e1; }
```

## 튀는 화살표

아래 화살표가 통통 튀고, 누르면 다음 내용으로 내려가는 링크다. 키보드로도 갈 수 있어서 장식이 아닌 진짜 링크로 만들었다. 부드럽게 내려가는 `scroll-behavior: smooth`는 움직임 줄이기를 켜지 않은 경우에만 건다.

```html demo=bounce height=360
<section class="hero">
  <h2>작업 의뢰 안내</h2>
  <p>견적부터 오픈까지 한 번에</p>
  <a class="scroll-down" href="#bounce-next">
    다음 내용
    <span class="scroll-down-arrow" aria-hidden="true"></span>
  </a>
</section>
<section class="next" id="bounce-next">
  <h3>진행 순서</h3>
  <p>링크를 누르면 여기로 내려온다.</p>
</section>
```

```css demo=bounce
/* 부모(.hero)에 position: relative */
.scroll-down {
  position: absolute;
  left: 50%;
  bottom: 18px;
  translate: -50% 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 8px 12px 12px;
  border-radius: 8px;
  color: #1557b0;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}
.scroll-down:hover {
  background: rgb(21 87 176 / 0.08);
}
.scroll-down:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
.scroll-down-arrow {
  width: 12px;
  height: 12px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  rotate: 45deg;
  animation: bounce 1.4s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 6px; }
}

@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
@media (prefers-reduced-motion: reduce) {
  .scroll-down-arrow { animation: none; }
}
```

```css demo=bounce hidden
.hero { background: #eef3fd; }
.hero p { color: #4b5563; }
```

## 흐르는 선

세로 선 안에서 밝은 줄이 위에서 아래로 흘러내린다. 회사 소개나 브랜드 사이트 첫 화면에 자주 쓰는 모양이다. 선은 바깥 `overflow: hidden` 안에서 `translate`로 움직인다.

```html demo=line height=360
<section class="hero">
  <h2>사람을 잇는 기술</h2>
  <p>haneul works</p>
  <span class="scroll-line" aria-hidden="true">
    <span class="scroll-line-text">SCROLL</span>
    <span class="scroll-line-bar"></span>
  </span>
</section>
<section class="next">
  <h3>회사 소개</h3>
  <p>첫 화면 아래 내용이다.</p>
</section>
```

```css demo=line
/* 부모(.hero)에 position: relative */
.scroll-line {
  position: absolute;
  left: 50%;
  bottom: 0;
  translate: -50% 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.scroll-line-text {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.2em;
}
.scroll-line-bar {
  position: relative;
  width: 1px;
  height: 64px;
  overflow: hidden;
  background: rgb(255 255 255 / 0.3);
}
.scroll-line-bar::after {
  content: '';
  position: absolute;
  inset: 0;
  background: currentColor;
  animation: line-flow 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}

@keyframes line-flow {
  0% { translate: 0 -100%; }
  100% { translate: 0 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-line-bar::after { animation: none; }
}
```

```css demo=line hidden
.hero { background: linear-gradient(180deg, #334155, #111827); color: #fff; }
.hero p { color: #cbd5e1; letter-spacing: 0.1em; }
```

## 쓰기 전에

- 표시는 꾸밈이라 `aria-hidden="true"`를 달았다. 대신 가로로 넘치는 영역에는 `tabindex="0"`과 `role="region"`, `aria-label`을 달아 키보드 방향키로도 밀 수 있게 했다. 튀는 화살표만 실제로 누르는 링크라서 숨기지 않는다.
- 접근성 기준(WCAG 2.2.2)은 5초 넘게 저절로 움직이는 것에 멈출 방법을 두라고 한다. 첫 화면 표시를 계속 띄워 둘 거라면 `animation-iteration-count: 3`처럼 횟수를 정해 두는 것도 방법이다.
- 가로 표시 두 개(화살표 막, 스와이프 점)는 `ResizeObserver`로 넘치는지 확인해서, 화면이 넓어 다 보이면 처음부터 띄우지 않는다.
- `rotate`, `translate`, `scale`을 `transform`과 따로 쓰는 개별 속성은 크롬 104, 사파리 14.1, 파이어폭스 72부터 된다.
- 크롬과 파이어폭스에서 확인했다. 사파리는 확인하지 못했다.

```css demo hidden
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: #1f2328;
  background: #f6f7f9;
}
body:has(.scroll-box, .shadow-x, .swipe) {
  display: grid;
  grid-template-columns: min(360px, 100%);
  justify-content: center;
  padding: 32px 20px;
}
.scroll-box, .shadow-x, .swipe { min-width: 0; }
.scroll-box, .shadow-x {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background-color: #fff;
}
.demo-table {
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
  font-size: 14px;
  white-space: nowrap;
}
.demo-table th, .demo-table td {
  padding: 12px 16px;
  border-bottom: 1px solid #e5e7eb;
  text-align: left;
}
.demo-table tr:last-child > * { border-bottom: 0; }
.demo-table thead th { font-size: 13px; font-weight: 600; color: #5f6368; }
.demo-table tbody th { font-weight: 600; }
.hero {
  position: relative;
  display: grid;
  align-content: center;
  gap: 8px;
  min-height: 100vh;
  padding: 32px 24px 110px;
  text-align: center;
}
.hero h2 { margin: 0; font-size: 26px; }
.hero p { margin: 0; font-size: 15px; }
.next { min-height: 60vh; padding: 40px 24px; background: #fff; }
.next h3 { margin: 0 0 8px; font-size: 18px; }
.next p { margin: 0; color: #5f6368; }
```
