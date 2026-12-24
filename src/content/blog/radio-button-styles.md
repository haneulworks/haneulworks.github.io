---
title: '라디오 버튼 디자인 모음'
description: '두꺼운 링, 튀어나오는 점, 체크형, 알약 버튼, 슬라이드 세그먼트, 요금제 카드, 색상 선택, 별점까지. 눌러 보고 마음에 드는 라디오를 HTML·CSS 그대로 복사해 쓰는 모음.'
pubDate: '2026-12-24'
category: 'interaction/button'
tags: ['CSS', '라디오 버튼', 'appearance', 'has', 'form']
draft: false
---

눌러 보고 마음에 드는 라디오를 HTML·CSS 그대로 복사해 쓰면 된다. 모두 JS 없이 진짜 `input type="radio"`로 만들어서 Tab으로 들어가고 방향키로 옆 항목을 고를 수 있다. 색은 각 코드 맨 위의 `--main` 변수로 바꾼다. `appearance: none`으로 기본 모양을 지우는 원리와 포커스를 챙기는 이유는 [체크박스·라디오·셀렉트 커스텀 구현](/blog/form-control-custom/)에 정리했다.

## 두꺼운 링

```html demo=ring
<fieldset class="radio-ring">
  <legend>알림 주기</legend>
  <label><input type="radio" name="ring" checked> 바로</label>
  <label><input type="radio" name="ring"> 하루 한 번</label>
  <label><input type="radio" name="ring"> 일주일 한 번</label>
</fieldset>
```

```css demo=ring
.radio-ring {
  --main: #1a73e8;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin: 0;
  padding: 0;
  border: 0;
}
.radio-ring legend {
  width: 100%;
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.radio-ring label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.radio-ring input {
  appearance: none;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin: 0;
  border: 2px solid #767676;
  border-radius: 50%;
  background: #fff;
  cursor: pointer;
  transition: border-width 0.15s;
}
.radio-ring input:checked {
  border: 6px solid var(--main);
}
.radio-ring input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .radio-ring input { transition: none; }
}
```

## 튀어나오는 점

```html demo=pop
<fieldset class="radio-pop">
  <legend>배송 방법</legend>
  <label><input type="radio" name="pop" checked> 일반 배송</label>
  <label><input type="radio" name="pop"> 새벽 배송</label>
  <label><input type="radio" name="pop"> 매장 픽업</label>
</fieldset>
```

```css demo=pop
.radio-pop {
  --main: #1a73e8;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin: 0;
  padding: 0;
  border: 0;
}
.radio-pop legend {
  width: 100%;
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.radio-pop label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.radio-pop input {
  appearance: none;
  position: relative;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin: 0;
  border: 2px solid #767676;
  border-radius: 50%;
  background: #fff;
  cursor: pointer;
  transition: border-color 0.2s;
}
/* 가운데 점: 평소엔 0배, 고르면 살짝 넘쳤다가 돌아온다 */
.radio-pop input::before {
  content: "";
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: var(--main);
  scale: 0;
  transition: scale 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.radio-pop input:checked {
  border-color: var(--main);
}
.radio-pop input:checked::before {
  scale: 1;
}
.radio-pop input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .radio-pop input,
  .radio-pop input::before { transition: none; }
}
```

## 체크형

```html demo=check
<fieldset class="radio-check">
  <legend>결제 수단</legend>
  <label><input type="radio" name="check" checked> 카드</label>
  <label><input type="radio" name="check"> 계좌이체</label>
  <label><input type="radio" name="check"> 휴대폰</label>
</fieldset>
```

```css demo=check
.radio-check {
  --main: #1a73e8;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin: 0;
  padding: 0;
  border: 0;
}
.radio-check legend {
  width: 100%;
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.radio-check label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
.radio-check input {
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
.radio-check input:checked {
  border-color: var(--main);
  background-color: var(--main);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.5 3.5L13 5' fill='none' stroke='%23fff' stroke-width='2.5'/%3E%3C/svg%3E");
}
.radio-check input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .radio-check input { transition: none; }
}
```

## 알약 버튼

```html demo=pill
<fieldset class="radio-pill">
  <legend>사이즈</legend>
  <label><input type="radio" name="pill"> S</label>
  <label><input type="radio" name="pill" checked> M</label>
  <label><input type="radio" name="pill"> L</label>
  <label><input type="radio" name="pill" disabled> XL 품절</label>
</fieldset>
```

```css demo=pill
.radio-pill {
  --main: #1a73e8;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  border: 0;
}
.radio-pill legend {
  width: 100%;
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.radio-pill label {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 18px;
  border: 1px solid #8a8f98;
  border-radius: 999px;
  background: #fff;
  color: #444;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
/* input은 모양만 지우고 버튼 전체에 겹쳐 둔다 */
.radio-pill input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: inherit;
  cursor: pointer;
}
.radio-pill label:has(input:checked) {
  border-color: var(--main);
  background: var(--main);
  color: #fff;
  font-weight: 600;
}
.radio-pill label:has(input:focus-visible) {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}
.radio-pill label:has(input:disabled) {
  border-style: dashed;
  color: #8a8f98;
  cursor: not-allowed;
}
.radio-pill input:disabled {
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .radio-pill label { transition: none; }
}
```

## 슬라이드 세그먼트

고른 칸으로 흰 배경이 미끄러져 간다. 항목 수가 바뀌면 `--count`와 아래 `nth-child` 줄을 같이 고친다.

```html demo=segment
<fieldset class="radio-segment">
  <legend>보기 방식</legend>
  <div class="radio-segment-track">
    <label><input type="radio" name="segment" checked> 일간</label>
    <label><input type="radio" name="segment"> 주간</label>
    <label><input type="radio" name="segment"> 월간</label>
  </div>
</fieldset>
```

```css demo=segment
.radio-segment {
  --main: #1a73e8;
  --count: 3;
  margin: 0;
  padding: 0;
  border: 0;
}
.radio-segment legend {
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.radio-segment-track {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--count), 1fr);
  width: 300px;
  max-width: 100%;
  padding: 4px;
  border-radius: 12px;
  background: #e8eaed;
}
/* 고른 칸을 따라다니는 흰 배경 */
.radio-segment-track::before {
  content: "";
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc((100% - 8px) / var(--count));
  border-radius: 9px;
  background: #fff;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.15);
  transition: translate 0.25s ease;
}
.radio-segment-track:has(label:nth-child(2) input:checked)::before { translate: 100%; }
.radio-segment-track:has(label:nth-child(3) input:checked)::before { translate: 200%; }

.radio-segment label {
  position: relative;
  z-index: 1;
  padding: 8px 0;
  border-radius: 9px;
  color: #555;
  text-align: center;
  cursor: pointer;
  transition: color 0.25s;
}
.radio-segment input {
  appearance: none;
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: inherit;
  cursor: pointer;
}
.radio-segment label:has(input:checked) {
  color: var(--main);
  font-weight: 600;
}
.radio-segment label:has(input:focus-visible) {
  outline: 2px solid var(--main);
  outline-offset: 1px;
}

@media (prefers-reduced-motion: reduce) {
  .radio-segment-track::before,
  .radio-segment label { transition: none; }
}
```

## 요금제 카드

```html demo=card
<fieldset class="radio-card">
  <legend>요금제 선택</legend>
  <label>
    <input type="radio" name="card">
    <strong>베이직</strong>
    <span class="radio-card-price">월 9,900원</span>
    <span class="radio-card-desc">혼자 쓰기 좋은 기본 기능</span>
  </label>
  <label>
    <input type="radio" name="card" checked>
    <strong>프로</strong>
    <span class="radio-card-price">월 19,900원</span>
    <span class="radio-card-desc">팀 공유와 무제한 저장공간</span>
  </label>
</fieldset>
```

```css demo=card
.radio-card {
  --main: #1a73e8;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
  width: 100%;
  max-width: 420px;
  margin: 0;
  padding: 0;
  border: 0;
}
.radio-card legend {
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.radio-card label {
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
/* 오른쪽 위의 동그라미가 실제 input이다 */
.radio-card input {
  appearance: none;
  position: absolute;
  top: 16px;
  right: 16px;
  width: 20px;
  height: 20px;
  margin: 0;
  border: 2px solid #767676;
  border-radius: 50%;
  background: #fff;
  cursor: pointer;
  transition: border-width 0.15s;
}
.radio-card input:checked {
  border: 6px solid var(--main);
}
.radio-card-price {
  font-size: 18px;
  font-weight: 700;
}
.radio-card-desc {
  font-size: 13px;
  color: #5f6368;
}
/* 테두리 두께는 그대로 두고 그림자로 굵게 보이게 해서 카드가 움찔하지 않게 한다 */
.radio-card label:has(input:checked) {
  border-color: var(--main);
  background: #f3f8ff;
  box-shadow: inset 0 0 0 1px var(--main);
}
.radio-card label:has(input:focus-visible) {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .radio-card label,
  .radio-card input { transition: none; }
}
```

## 색상 선택

색 이름은 평소에는 화면에 안 보이는 글자로 넣어 두고, 고른 색의 이름만 그 동그라미 바로 아래에 보여 준다. `label:has(input:checked)`로 고른 칸을 찾으니까 JS가 필요 없다. 색을 추가할 때도 HTML 한 줄만 늘리면 된다. 스크린리더는 평소에도 "블랙", "네이비"처럼 이름을 읽는다.

```html demo=color
<fieldset class="radio-color">
  <legend>색상</legend>
  <label style="--swatch: #222"><input type="radio" name="color" value="블랙" checked><span class="radio-color-name">블랙</span></label>
  <label style="--swatch: #2b4c7e"><input type="radio" name="color" value="네이비"><span class="radio-color-name">네이비</span></label>
  <label style="--swatch: #c0392b"><input type="radio" name="color" value="레드"><span class="radio-color-name">레드</span></label>
  <label style="--swatch: #e9e4d8"><input type="radio" name="color" value="아이보리"><span class="radio-color-name">아이보리</span></label>
</fieldset>
```

```css demo=color
.radio-color {
  --main: #1a73e8;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 0;
  padding: 0 0 32px; /* 아래에 색 이름 자리 */
  border: 0;
}
.radio-color legend {
  width: 100%;
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.radio-color label {
  position: relative; /* 색 이름이 이 동그라미를 기준으로 붙는다 */
  display: inline-flex;
  cursor: pointer;
}
.radio-color input {
  appearance: none;
  width: 32px;
  height: 32px;
  margin: 0;
  border: 1px solid rgb(0 0 0 / 0.45); /* 밝은 색도 경계가 보이게 */
  border-radius: 50%;
  background: var(--swatch);
  cursor: pointer;
  transition: box-shadow 0.15s;
}
/* 흰 틈 + 바깥 링 */
.radio-color input:checked {
  box-shadow: 0 0 0 3px #fff, 0 0 0 5px #222;
}
.radio-color input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 6px;
}
/* 색 이름: 평소에는 화면에서 숨기고 스크린리더만 읽는다 */
.radio-color-name {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
/* 고른 색의 이름만 그 동그라미 바로 아래 가운데에 보인다 */
.radio-color label:has(input:checked) .radio-color-name {
  top: calc(100% + 8px);
  left: 50%;
  translate: -50% 0;
  width: auto;
  height: auto;
  margin: 0;
  clip-path: none;
  font-size: 14px;
  color: #5f6368;
}

@media (prefers-reduced-motion: reduce) {
  .radio-color input { transition: none; }
}
```

## 별점

고른 별과 그 앞의 별이 모두 채워진다. 마우스를 올리면 미리 채워 보여 준다. 앞쪽 별을 고르는 건 `:has()`로 "뒤에 체크된 별이 있는 별"을 찾아서 한다.

```html demo=star
<fieldset class="radio-star">
  <legend>만족도</legend>
  <div class="radio-star-list">
    <label><input type="radio" name="star" value="1"><span class="sr-only">1점</span></label>
    <label><input type="radio" name="star" value="2"><span class="sr-only">2점</span></label>
    <label><input type="radio" name="star" value="3"><span class="sr-only">3점</span></label>
    <label><input type="radio" name="star" value="4" checked><span class="sr-only">4점</span></label>
    <label><input type="radio" name="star" value="5"><span class="sr-only">5점</span></label>
  </div>
</fieldset>
```

```css demo=star
.radio-star {
  --main: #1a73e8;
  --on: #d97706;   /* 채워진 별 */
  --off: #8a8f98;  /* 빈 별 */
  margin: 0;
  padding: 0;
  border: 0;
}
.radio-star legend {
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
.radio-star-list {
  display: flex;
  gap: 4px;
}
.radio-star label {
  display: inline-flex;
  cursor: pointer;
}
.radio-star input {
  appearance: none;
  width: 32px;
  height: 32px;
  margin: 0;
  background: var(--off);
  clip-path: polygon(50% 3%, 61% 36%, 97% 36%, 68% 57%, 79% 92%, 50% 71%, 21% 92%, 32% 57%, 3% 36%, 39% 36%);
  cursor: pointer;
  transition: background-color 0.15s;
}

/* 고른 별 + 그 앞의 별 */
.radio-star label:has(input:checked) input,
.radio-star label:has(~ label input:checked) input {
  background: var(--on);
}

/* 마우스를 올리면 그 별까지 미리 채우고, 뒤의 별은 비운다 */
.radio-star-list:hover input { background: var(--off); }
.radio-star-list label:hover input,
.radio-star-list label:has(~ label:hover) input {
  background: var(--on);
}

/* clip-path가 outline까지 잘라서 포커스는 label에 그린다 */
.radio-star label:has(input:focus-visible) {
  outline: 2px solid var(--main);
  outline-offset: 2px;
  border-radius: 4px;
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

@media (prefers-reduced-motion: reduce) {
  .radio-star input { transition: none; }
}
```

## 쓰기 전에

- 같은 묶음의 라디오는 `name`을 똑같이 준다. 다르면 여러 개가 동시에 선택된다.
- `fieldset`과 `legend`로 묶어 두면 스크린리더가 묶음 제목을 같이 알려 준다.
- 알약 버튼, 세그먼트, 카드, 색상 선택, 별점은 `:has()`를 쓴다. Chrome 105, Firefox 121, Safari 15.4부터 된다. 그보다 오래된 브라우저에서는 고른 항목이 표시되지 않는다.
- 모두 크롬에서 마우스와 키보드로 확인했다. `:has()`를 쓰지 않는 링, 점, 체크형은 파이어폭스에서도 확인했다.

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
