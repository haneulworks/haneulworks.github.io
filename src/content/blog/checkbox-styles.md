---
title: '체크박스 디자인 모음'
description: '그려지는 체크, 튀어나오는 체크, 토글 스위치, 좋아요 하트, 태그 칩, 옵션 카드, 전체 선택, 할 일 목록까지. 눌러 보고 마음에 드는 체크박스를 HTML·CSS 그대로 복사해 쓰는 모음.'
pubDate: '2026-12-28'
category: 'interaction/button'
tags: ['CSS', '체크박스', 'appearance', 'has', 'form']
draft: false
---

눌러 보고 마음에 드는 체크박스를 HTML·CSS 그대로 복사해 쓰면 된다. 모두 진짜 `input type="checkbox"`라서 Tab으로 들어가고 `Space`로 체크한다. 색은 각 코드 맨 위의 `--main` 변수로 바꾼다. JS는 전체 선택 하나에만 있다. `appearance: none`으로 기본 모양을 지우는 원리는 [체크박스·라디오·셀렉트 커스텀 구현](/blog/form-control-custom/)에, 라디오는 [라디오 버튼 디자인 모음](/blog/radio-button-styles/)에 정리했다.

## 그려지는 체크

체크 표시가 왼쪽부터 펜으로 긋듯이 나타난다. 체크 모양 SVG를 `clip-path`로 가려 두었다가 왼쪽부터 연다.

```html demo=draw
<fieldset class="check-draw">
  <legend>관심 분야</legend>
  <label><input type="checkbox" checked> 퍼블리싱</label>
  <label><input type="checkbox"> 디자인</label>
  <label><input type="checkbox"> 프론트엔드</label>
</fieldset>
```

```css demo=draw
.check-draw {
  --main: #1a73e8;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin: 0;
  padding: 0;
  border: 0;
}
.check-draw legend {
  width: 100%;
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.check-draw label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.check-draw input {
  appearance: none;
  position: relative;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin: 0;
  border: 2px solid #767676;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s;
}
/* 체크 표시: 평소엔 오른쪽 끝까지 가려 둔다 */
.check-draw input::before {
  content: "";
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.5 3.5L13 5' fill='none' stroke='%23fff' stroke-width='2.5'/%3E%3C/svg%3E") center / 14px no-repeat;
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.25s ease 0.05s;
}
.check-draw input:checked {
  border-color: var(--main);
  background: var(--main);
}
.check-draw input:checked::before {
  clip-path: inset(0);
}
.check-draw input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .check-draw input,
  .check-draw input::before { transition: none; }
}
```

## 튀어나오는 체크

체크하는 순간 상자가 살짝 커졌다 돌아온다.

```html demo=pop
<fieldset class="check-pop">
  <legend>받을 알림</legend>
  <label><input type="checkbox" checked> 댓글</label>
  <label><input type="checkbox"> 좋아요</label>
  <label><input type="checkbox"> 새 글</label>
</fieldset>
```

```css demo=pop
.check-pop {
  --main: #1a73e8;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin: 0;
  padding: 0;
  border: 0;
}
.check-pop legend {
  width: 100%;
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.check-pop label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.check-pop input {
  appearance: none;
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  margin: 0;
  border: 2px solid #767676;
  border-radius: 6px;
  background: #fff center / 14px no-repeat;
  cursor: pointer;
}
.check-pop input:checked {
  border-color: var(--main);
  background-color: var(--main);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.5 3.5L13 5' fill='none' stroke='%23fff' stroke-width='2.5'/%3E%3C/svg%3E");
  animation: check-pop 0.3s ease;
}
@keyframes check-pop {
  40% { scale: 1.2; }
}
.check-pop input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .check-pop input:checked { animation: none; }
}
```

## 토글 스위치

켜고 끄는 설정에 쓴다. `role="switch"`를 달면 스크린리더가 "체크됨" 대신 "켜짐", "꺼짐"으로 읽는다.

```html demo=switch
<div class="check-switch">
  <label><input type="checkbox" role="switch" checked> 다크 모드</label>
  <label><input type="checkbox" role="switch"> 자동 재생</label>
  <label><input type="checkbox" role="switch" disabled> 실험 기능</label>
</div>
```

```css demo=switch
.check-switch {
  --main: #1a73e8;
  display: grid;
  gap: 14px;
  width: 220px;
}
.check-switch label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  cursor: pointer;
}
.check-switch input {
  appearance: none;
  position: relative;
  order: 1; /* 스위치를 글자 오른쪽으로 */
  flex-shrink: 0;
  width: 44px;
  height: 24px;
  margin: 0;
  border-radius: 999px;
  background: #767676;
  cursor: pointer;
  transition: background-color 0.2s;
}
/* 동그란 손잡이 */
.check-switch input::before {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.3);
  transition: translate 0.2s;
}
.check-switch input:checked {
  background: var(--main);
}
.check-switch input:checked::before {
  translate: 20px 0;
}
.check-switch input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}
.check-switch input:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.check-switch label:has(input:disabled) {
  color: #6b7280;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .check-switch input,
  .check-switch input::before { transition: none; }
}
```

## 좋아요 하트

하트 모양 그대로 체크박스다. 하트 SVG를 `mask-image`로 씌우고 배경색만 바꾼다. 글자가 없으니 `aria-label`로 이름을 붙인다. `mask`가 포커스 테두리까지 잘라내서 하트를 `label`로 감싸고 테두리는 `label`에 그린다.

```html demo=heart
<div class="check-heart">
  <label><input type="checkbox" aria-label="좋아요"></label>
  <label><input type="checkbox" aria-label="좋아요" checked></label>
</div>
```

```css demo=heart
.check-heart {
  --main: #1a73e8;
  --on: #e0245e;
  display: flex;
  gap: 12px;
}
.check-heart label {
  display: inline-flex;
  padding: 4px;
  border-radius: 8px;
  cursor: pointer;
}
.check-heart input {
  appearance: none;
  width: 32px;
  height: 32px;
  margin: 0;
  background: #8a8f98;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z'/%3E%3C/svg%3E") center / contain no-repeat;
  cursor: pointer;
  transition: background-color 0.15s;
}
.check-heart input:checked {
  background: var(--on);
  animation: heart-pop 0.35s ease;
}
@keyframes heart-pop {
  40% { scale: 1.3; }
}
.check-heart label:has(input:focus-visible) {
  outline: 2px solid var(--main);
}

@media (prefers-reduced-motion: reduce) {
  .check-heart input { transition: none; }
  .check-heart input:checked { animation: none; }
}
```

## 태그 칩

여러 개를 고르는 관심사 선택에 쓴다. 고르면 앞에 체크 표시가 생긴다.

```html demo=chip
<fieldset class="check-chip">
  <legend>관심 태그</legend>
  <label><input type="checkbox" checked>CSS</label>
  <label><input type="checkbox">JavaScript</label>
  <label><input type="checkbox" checked>접근성</label>
  <label><input type="checkbox">애니메이션</label>
  <label><input type="checkbox">Git</label>
</fieldset>
```

```css demo=chip
.check-chip {
  --main: #1a73e8;
  --main-text: #1557b0; /* 연한 배경 위 글자 */
  --main-bg: #e8f0fe;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  max-width: 360px;
  margin: 0;
  padding: 0;
  border: 0;
}
.check-chip legend {
  width: 100%;
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.check-chip label {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0 14px;
  border: 1px solid #8a8f98;
  border-radius: 999px;
  background: #fff;
  color: #444;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
/* 체크 표시: 평소엔 너비 0, 고르면 펼쳐진다 */
.check-chip label::before {
  content: "";
  width: 0;
  height: 14px;
  margin-right: 0;
  background: currentColor;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.5 3.5L13 5' fill='none' stroke='%23000' stroke-width='2.5'/%3E%3C/svg%3E") center / 14px no-repeat;
  transition: width 0.15s, margin-right 0.15s;
}
.check-chip input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: inherit;
  cursor: pointer;
}
.check-chip label:has(input:checked) {
  border-color: var(--main);
  background: var(--main-bg);
  color: var(--main-text);
  font-weight: 600;
}
.check-chip label:has(input:checked)::before {
  width: 14px;
  margin-right: 6px;
}
.check-chip label:has(input:focus-visible) {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .check-chip label,
  .check-chip label::before { transition: none; }
}
```

## 옵션 카드

주문할 때 추가 옵션을 고르는 카드다. 오른쪽 위의 네모가 실제 `input`이다.

```html demo=card
<fieldset class="check-card">
  <legend>추가 옵션</legend>
  <label>
    <input type="checkbox" checked>
    <strong>선물 포장</strong>
    <span class="check-card-price">+ 2,000원</span>
  </label>
  <label>
    <input type="checkbox">
    <strong>손편지 카드</strong>
    <span class="check-card-price">+ 1,000원</span>
  </label>
</fieldset>
```

```css demo=card
.check-card {
  --main: #1a73e8;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
  width: 100%;
  max-width: 400px;
  margin: 0;
  padding: 0;
  border: 0;
}
.check-card legend {
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.check-card label {
  position: relative;
  display: grid;
  gap: 2px;
  padding: 16px 44px 16px 16px;
  border: 1px solid #d0d5dd;
  border-radius: 12px;
  background: #fff;
  cursor: pointer;
  transition: border-color 0.15s, box-shadow 0.15s, background-color 0.15s;
}
.check-card input {
  appearance: none;
  position: absolute;
  top: 16px;
  right: 16px;
  width: 20px;
  height: 20px;
  margin: 0;
  border: 2px solid #767676;
  border-radius: 4px;
  background: #fff center / 14px no-repeat;
  cursor: pointer;
}
.check-card input:checked {
  border-color: var(--main);
  background-color: var(--main);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.5 3.5L13 5' fill='none' stroke='%23fff' stroke-width='2.5'/%3E%3C/svg%3E");
}
.check-card-price {
  font-size: 14px;
  color: #5f6368;
}
/* 테두리 두께는 그대로, 그림자로 굵게 보여서 카드가 움찔하지 않는다 */
.check-card label:has(input:checked) {
  border-color: var(--main);
  background: #f3f8ff;
  box-shadow: inset 0 0 0 1px var(--main);
}
.check-card label:has(input:focus-visible) {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .check-card label { transition: none; }
}
```

## 전체 선택

일부만 고르면 전체 선택 칸이 가로줄(–)로 바뀐다. 이 "일부 선택" 상태는 `indeterminate` 속성인데 HTML로는 줄 수 없고 JS로만 켤 수 있다. 그래서 이 항목만 JS가 있다.

```html demo=all
<fieldset class="check-all">
  <legend class="sr-only">약관 동의</legend>
  <label class="check-all-head"><input type="checkbox" data-check-all> 전체 동의</label>
  <label><input type="checkbox" checked> 서비스 이용약관 (필수)</label>
  <label><input type="checkbox"> 개인정보 수집·이용 (필수)</label>
  <label><input type="checkbox"> 마케팅 정보 수신 (선택)</label>
</fieldset>
```

```css demo=all
.check-all {
  --main: #1a73e8;
  display: grid;
  gap: 12px;
  width: 280px;
  margin: 0;
  padding: 0;
  border: 0;
}
.check-all label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.check-all-head {
  padding-bottom: 12px;
  border-bottom: 1px solid #d0d5dd;
  font-weight: 600;
}
.check-all input {
  appearance: none;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin: 0;
  border: 2px solid #767676;
  border-radius: 4px;
  background: #fff center / 14px no-repeat;
  cursor: pointer;
}
.check-all input:checked {
  border-color: var(--main);
  background-color: var(--main);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.5 3.5L13 5' fill='none' stroke='%23fff' stroke-width='2.5'/%3E%3C/svg%3E");
}
/* 일부만 고른 상태: 가로줄 */
.check-all input:indeterminate {
  border-color: var(--main);
  background-color: var(--main);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8h8' stroke='%23fff' stroke-width='2.5'/%3E%3C/svg%3E");
}
.check-all input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

```js demo=all
document.querySelectorAll('.check-all').forEach((group) => {
  const all = group.querySelector('[data-check-all]');
  const items = [...group.querySelectorAll('input:not([data-check-all])')];

  // 항목 상태를 보고 전체 선택 칸을 맞춘다
  const sync = () => {
    const count = items.filter((item) => item.checked).length;
    all.checked = count === items.length;
    all.indeterminate = count > 0 && count < items.length;
  };

  all.addEventListener('change', () => {
    items.forEach((item) => { item.checked = all.checked; });
  });
  items.forEach((item) => item.addEventListener('change', sync));
  sync();
});
```

## 할 일 목록

체크하면 글자에 취소선이 그어지고 흐려진다. 상자는 동그랗게 만들었다.

```html demo=todo
<ul class="check-todo">
  <li><label><input type="checkbox" checked> 시안 받기</label></li>
  <li><label><input type="checkbox" checked> 메인 마크업</label></li>
  <li><label><input type="checkbox"> 반응형 확인</label></li>
  <li><label><input type="checkbox"> 웹 접근성 점검</label></li>
</ul>
```

```css demo=todo
.check-todo {
  --main: #1a73e8;
  display: grid;
  gap: 4px;
  width: 260px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.check-todo label {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: color 0.2s;
}
.check-todo label:hover {
  background: #f1f3f4;
}
.check-todo input {
  appearance: none;
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  margin: 0;
  border: 2px solid #767676;
  border-radius: 50%;
  background: #fff center / 12px no-repeat;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s;
}
.check-todo input:checked {
  border-color: var(--main);
  background-color: var(--main);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.5 3.5L13 5' fill='none' stroke='%23fff' stroke-width='2.5'/%3E%3C/svg%3E");
}
.check-todo label:has(input:checked) {
  color: #5f6368;
  text-decoration: line-through;
}
.check-todo input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .check-todo label,
  .check-todo input { transition: none; }
}
```

## 쓰기 전에

- 체크박스는 여러 개를 동시에 고를 수 있다. 하나만 골라야 하면 라디오를 쓴다.
- 체크하지 않은 체크박스는 폼을 보낼 때 아예 빠진다. 서버에서 "값이 없으면 꺼짐"으로 처리해야 한다.
- 스위치, 하트, 태그 칩, 옵션 카드, 할 일 목록은 `:has()`를 쓴다. Chrome 105, Firefox 121, Safari 15.4부터 된다.
- 하트는 `mask`를 쓴다. 접두사 없이 쓰면 Chrome 120, Firefox 53, Safari 15.4부터 된다.
- 모두 크롬에서 동작을 확인했고, 파이어폭스 127에서도 같은 모양으로 나온다. 사파리는 확인하지 못했다.

```css demo hidden
html { background: #f6f7f9; }
body {
  display: grid;
  place-items: center;
  min-height: 170px;
  margin: 0;
  padding: 24px;
  box-sizing: border-box;
  color: #1f2328;
}
```
