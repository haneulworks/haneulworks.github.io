---
title: 'Swiper 페이지네이션 모음'
description: '늘어나는 점, 인스타그램식 점, 원형·가로 게이지, 1 / 5 숫자 배지, 텍스트 탭, 썸네일, 스크롤바까지. 슬라이드 점·숫자·게이지와 화살표를 모아 Swiper 14 기준으로 바로 복사해 쓰는 모음.'
pubDate: '2026-12-11'
category: 'interaction/library'
tags: ['Swiper', '페이지네이션', '슬라이드', '접근성']
draft: false
---

슬라이드는 그대로 두고 점, 숫자, 게이지 같은 페이지네이션과 화살표만 모았다. 넘겨 보고 마음에 드는 걸 HTML·CSS·JS 그대로 복사해 쓰면 된다. Swiper 14 기준이고, 페이지에 아래 두 줄을 먼저 넣는다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@14/swiper-bundle.min.css">
<script src="https://cdn.jsdelivr.net/npm/swiper@14/swiper-bundle.min.js"></script>
```

14부터는 Chrome·Edge 110, Safari 16.4, Firefox 110 이상만 지원한다. 그보다 오래된 브라우저까지 맞춰야 하면 주소의 `swiper@14`를 `swiper@12`로 바꾼다. 아래 옵션은 12에서도 그대로 쓴다.

몇 가지는 모든 예제에 똑같이 해 두었다.

- 한 페이지에 슬라이드를 여러 개 둘 때 엉키지 않도록 화살표·점 선택자는 슬라이드 클래스로 시작하게 썼다.
- 화살표와 점을 스크린리더가 읽어 주는 문구는 기본이 영어라서 `a11y` 옵션으로 한국어로 바꿨다.
- 슬라이드 배경색은 HTML에 직접 넣었다. `loop`를 켜면 Swiper가 슬라이드 순서를 DOM에서 바꾸기 때문에 `nth-child`로 준 색은 밀린다.

## 늘어나는 점

지금 보고 있는 점만 가로로 길어진다. 점 모양은 Swiper가 붙여 주는 `.swiper-pagination-bullet-active` 클래스에 너비만 다르게 주면 된다.

```html demo=pill lib=swiper
<div class="swiper pill">
  <div class="swiper-wrapper">
    <div class="swiper-slide" style="background: #3b5bdb"><strong>봄 기획전</strong><span>새로 들어온 상품 모아 보기</span></div>
    <div class="swiper-slide" style="background: #c2255c"><strong>회원 혜택</strong><span>가입하면 바로 쓰는 쿠폰</span></div>
    <div class="swiper-slide" style="background: #5f3dc4"><strong>이번 주 추천</strong><span>편집자가 고른 다섯 가지</span></div>
    <div class="swiper-slide" style="background: #0b7285"><strong>무료 배송</strong><span>3만 원 이상 구매 시</span></div>
  </div>
  <div class="swiper-pagination"></div>
</div>
```

```css demo=pill
.pill {
  --swiper-pagination-color: #fff;
  --swiper-pagination-bullet-inactive-color: #fff;
  --swiper-pagination-bullet-inactive-opacity: 0.5;
  --swiper-pagination-bottom: 16px;
  max-width: 640px;
  border-radius: 16px;
}
.pill .swiper-slide {
  display: grid;
  align-content: center;
  gap: 6px;
  height: 220px;
  padding: 0 28px;
  box-sizing: border-box;
  color: #fff;
}
.pill .swiper-slide strong { font-size: 1.5rem; }

.pill .swiper-pagination-bullet {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  transition: width 0.3s, opacity 0.3s;
}
.pill .swiper-pagination-bullet-active { width: 24px; }

@media (prefers-reduced-motion: reduce) {
  .pill .swiper-pagination-bullet { transition: none; }
}
```

```js demo=pill
new Swiper('.pill', {
  loop: true,
  pagination: {
    el: '.pill .swiper-pagination',
    clickable: true,
  },
  a11y: {
    paginationBulletMessage: '{{index}}번 슬라이드로 이동',
  },
});
```

## 인스타그램식 점

장수가 많을 때 점이 줄줄이 늘어서지 않도록, 지금 위치 근처 점만 크게 보이고 바깥쪽은 작아지다 사라진다. `dynamicBullets: true` 한 줄이면 되고, 크게 보일 점 개수는 `dynamicMainBullets`로 정한다.

```html demo=dots lib=swiper
<div class="swiper dots">
  <div class="swiper-wrapper">
    <div class="swiper-slide" style="background: #3b5bdb">1</div>
    <div class="swiper-slide" style="background: #c2255c">2</div>
    <div class="swiper-slide" style="background: #5f3dc4">3</div>
    <div class="swiper-slide" style="background: #0b7285">4</div>
    <div class="swiper-slide" style="background: #364fc7">5</div>
    <div class="swiper-slide" style="background: #3b5bdb">6</div>
    <div class="swiper-slide" style="background: #c2255c">7</div>
    <div class="swiper-slide" style="background: #5f3dc4">8</div>
    <div class="swiper-slide" style="background: #0b7285">9</div>
    <div class="swiper-slide" style="background: #364fc7">10</div>
  </div>
  <div class="swiper-pagination"></div>
</div>
```

```css demo=dots
.dots {
  --swiper-pagination-color: #3b5bdb;
  --swiper-pagination-bottom: 0px;
  max-width: 360px;
  padding-bottom: 24px;
}
.dots .swiper-slide {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: 14px;
  color: #fff;
  font-size: 2rem;
  font-weight: 700;
}
```

```js demo=dots
new Swiper('.dots', {
  spaceBetween: 8,
  pagination: {
    el: '.dots .swiper-pagination',
    dynamicBullets: true,
    dynamicMainBullets: 3,
  },
});
```

## 원형 게이지

자동 재생 중인 점 둘레에 원이 차오르고, 다 차면 다음 장으로 넘어간다. Swiper가 `autoplayTimeLeft` 이벤트로 남은 시간 비율(1 → 0)을 알려 주니 그 값을 CSS 변수로 넘겨 원의 `stroke-dashoffset`을 바꾼다. 점은 `renderBullet`으로 SVG 원을 넣어서 만들었다. `renderBullet`을 쓰면 Swiper가 점에 `role`과 읽기 문구를 붙이지 않으니 직접 넣는다. 정지 버튼은 `stop()`·`start()` 대신 `pause()`·`resume()`을 써야 다시 재생할 때 게이지가 처음부터가 아니라 멈춘 자리에서 이어진다.

```html demo=ring lib=swiper
<div class="ring-wrap">
  <div class="swiper ring">
    <div class="swiper-wrapper">
      <div class="swiper-slide" style="background: #3b5bdb"><strong>여름 휴가</strong><span>숙소 미리 예약하기</span></div>
      <div class="swiper-slide" style="background: #c2255c"><strong>신규 회원</strong><span>첫 구매 무료 배송</span></div>
      <div class="swiper-slide" style="background: #5f3dc4"><strong>주말 특가</strong><span>토·일 이틀만</span></div>
      <div class="swiper-slide" style="background: #0b7285"><strong>앱 출시</strong><span>앱에서만 받는 쿠폰</span></div>
    </div>
  </div>
  <div class="ring-bar">
    <div class="ring-pagination"></div>
    <button type="button" class="ring-toggle" aria-label="자동 재생 정지"></button>
  </div>
</div>
```

```css demo=ring
.ring-wrap { max-width: 640px; }
.ring { border-radius: 16px; }
.ring .swiper-slide {
  display: grid;
  align-content: center;
  gap: 6px;
  height: 200px;
  padding: 0 28px;
  box-sizing: border-box;
  color: #fff;
}
.ring .swiper-slide strong { font-size: 1.5rem; }

.ring-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;
  color: #222;
}
.ring-bar .ring-pagination {
  --swiper-pagination-bullet-size: 6px;
  --swiper-pagination-bullet-horizontal-gap: 12px;
  --swiper-pagination-color: currentColor;
  --swiper-pagination-bullet-inactive-color: currentColor;
  --swiper-pagination-bullet-inactive-opacity: 1;
  display: flex;
  align-items: center;
  width: auto;
}
.ring-pagination .swiper-pagination-bullet { position: relative; }
/* 점이 작아도 누르기 쉽게 터치 영역만 넓힌다 */
.ring-pagination .swiper-pagination-bullet::before {
  content: '';
  position: absolute;
  inset: -9px;
}
.ring-pagination svg {
  position: absolute;
  top: -9px;
  left: -9px;
  width: 24px;
  height: 24px;
  display: none;
  transform: rotate(-90deg); /* 12시 방향에서 시작 */
}
.ring-pagination .swiper-pagination-bullet-active svg { display: block; }
.ring-pagination circle {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-dasharray: 100;
  stroke-dashoffset: calc(var(--left, 1) * 100);
}

.ring-toggle {
  position: relative;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  cursor: pointer;
}
.ring-toggle::before {
  content: '';
  position: absolute;
  inset: 0;
  width: 10px;
  height: 12px;
  margin: auto;
  background: linear-gradient(90deg, currentColor 0 35%, transparent 35% 65%, currentColor 65%);
}
.ring-toggle.is-paused::before {
  width: 11px;
  height: 13px;
  margin-left: 11px;
  background: currentColor;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
.ring-toggle:focus-visible,
.ring-pagination .swiper-pagination-bullet:focus-visible {
  outline: 2px solid #3b5bdb;
  outline-offset: 4px;
}
```

```js demo=ring
const ring = new Swiper('.ring', {
  loop: true,
  autoplay: { delay: 4000 },
  pagination: {
    el: '.ring-pagination',
    clickable: true,
    renderBullet: (index, className) =>
      `<span class="${className}" role="button" aria-label="${index + 1}번 슬라이드로 이동"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" pathLength="100"/></svg></span>`,
  },
  on: {
    autoplayTimeLeft(swiper, time, left) {
      swiper.pagination.el.style.setProperty('--left', left);
    },
    // 멈춘 상태에서 점·스와이프로 넘기면 Swiper가 자동 재생을 다시 켜므로 도로 멈춘다
    slideChangeTransitionEnd(swiper) {
      if (!ringPlaying) swiper.autoplay.pause();
    },
  },
});

const ringToggle = document.querySelector('.ring-toggle');
let ringPlaying = true;

function setRingPlaying(play) {
  ringPlaying = play;
  if (play) ring.autoplay.resume();
  else ring.autoplay.pause();
  ringToggle.classList.toggle('is-paused', !play);
  ringToggle.setAttribute('aria-label', play ? '자동 재생 정지' : '자동 재생 시작');
}

ringToggle.addEventListener('click', () => setRingPlaying(!ringPlaying));

if (matchMedia('(prefers-reduced-motion: reduce)').matches) setRingPlaying(false);
```

## 가로 게이지

현재 번호와 전체 장수 사이의 막대가 시간에 맞춰 차오른다. 원리는 원형 게이지와 같고, 막대는 `width` 대신 `transform: scaleX()`로 늘려서 매 프레임 레이아웃을 다시 계산하지 않게 했다. 숫자와 막대는 화면용이라 `aria-hidden`으로 숨기고, 몇 번째 장인지는 Swiper가 슬라이드마다 붙이는 `1 / 5` 안내로 읽힌다.

```html demo=line lib=swiper
<div class="swiper line">
  <div class="swiper-wrapper">
    <div class="swiper-slide" style="background: #3b5bdb"><strong>가을 신상품</strong><span>니트·코트 새로 입고</span></div>
    <div class="swiper-slide" style="background: #c2255c"><strong>리뷰 이벤트</strong><span>사진 후기 적립금 2배</span></div>
    <div class="swiper-slide" style="background: #5f3dc4"><strong>오늘만 특가</strong><span>자정까지 20% 할인</span></div>
    <div class="swiper-slide" style="background: #0b7285"><strong>정기 배송</strong><span>매달 원하는 날 받기</span></div>
    <div class="swiper-slide" style="background: #364fc7"><strong>선물 포장</strong><span>메시지 카드 무료</span></div>
  </div>
  <div class="line-bar">
    <div class="line-progress" aria-hidden="true">
      <span class="line-current">1</span>
      <span class="line-track"><span class="line-fill"></span></span>
      <span class="line-total"></span>
    </div>
    <button type="button" class="line-toggle" aria-label="자동 재생 정지"></button>
  </div>
</div>
```

```css demo=line
.line {
  max-width: 640px;
  border-radius: 16px;
}
.line .swiper-slide {
  display: grid;
  align-content: center;
  gap: 6px;
  height: 220px;
  padding: 0 28px 24px;
  box-sizing: border-box;
  color: #fff;
}
.line .swiper-slide strong { font-size: 1.5rem; }

.line-bar {
  position: absolute;
  left: 28px;
  bottom: 18px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 6px;
  color: #fff;
}
.line-progress {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.875rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.line-track {
  position: relative;
  width: 120px;
  height: 2px;
  overflow: hidden;
  background: rgb(255 255 255 / 0.35);
}
.line-fill {
  position: absolute;
  inset: 0;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
}

.line-toggle {
  position: relative;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  cursor: pointer;
}
.line-toggle::before {
  content: '';
  position: absolute;
  inset: 0;
  width: 10px;
  height: 12px;
  margin: auto;
  background: linear-gradient(90deg, currentColor 0 35%, transparent 35% 65%, currentColor 65%);
}
.line-toggle.is-paused::before {
  width: 11px;
  height: 13px;
  margin-left: 11px;
  background: currentColor;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
.line-toggle:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
```

```js demo=line
const lineCurrent = document.querySelector('.line-current');
const lineFill = document.querySelector('.line-fill');
const lineToggle = document.querySelector('.line-toggle');
let linePlaying = true;

const line = new Swiper('.line', {
  loop: true,
  autoplay: { delay: 4000 },
  on: {
    init(swiper) {
      document.querySelector('.line-total').textContent = swiper.slides.length;
    },
    slideChange(swiper) {
      lineCurrent.textContent = swiper.realIndex + 1;
      lineFill.style.transform = 'scaleX(0)';
    },
    autoplayTimeLeft(swiper, time, left) {
      lineFill.style.transform = `scaleX(${1 - left})`;
    },
    // 멈춘 상태에서 넘기면 Swiper가 자동 재생을 다시 켜므로 도로 멈춘다
    slideChangeTransitionEnd(swiper) {
      if (!linePlaying) swiper.autoplay.pause();
    },
  },
});

function setLinePlaying(play) {
  linePlaying = play;
  if (play) line.autoplay.resume();
  else line.autoplay.pause();
  lineToggle.classList.toggle('is-paused', !play);
  lineToggle.setAttribute('aria-label', play ? '자동 재생 정지' : '자동 재생 시작');
}

lineToggle.addEventListener('click', () => setLinePlaying(!linePlaying));

if (matchMedia('(prefers-reduced-motion: reduce)').matches) setLinePlaying(false);
```

## 숫자 배지

쇼핑몰 배너나 상품 사진에서 많이 보는 모양이다. 화살표와 `1 / 5` 숫자를 반투명 캡슐 하나에 묶어 오른쪽 아래에 둔다. 숫자는 Swiper의 `type: 'fraction'`이 넣어 준다.

```html demo=badge lib=swiper
<div class="swiper badge">
  <div class="swiper-wrapper">
    <div class="swiper-slide" style="background: #3b5bdb"><strong>겨울 아우터</strong><span>최대 40% 할인</span></div>
    <div class="swiper-slide" style="background: #c2255c"><strong>홈 카페</strong><span>원두 정기 구독</span></div>
    <div class="swiper-slide" style="background: #5f3dc4"><strong>캠핑 용품</strong><span>주말 한정 특가</span></div>
    <div class="swiper-slide" style="background: #0b7285"><strong>반려동물</strong><span>사료 첫 구매 할인</span></div>
    <div class="swiper-slide" style="background: #364fc7"><strong>도서</strong><span>이달의 베스트셀러</span></div>
  </div>
  <div class="badge-nav">
    <button type="button" class="badge-prev"></button>
    <div class="badge-fraction"></div>
    <button type="button" class="badge-next"></button>
  </div>
</div>
```

```css demo=badge
.badge {
  max-width: 640px;
  border-radius: 16px;
}
.badge .swiper-slide {
  display: grid;
  align-content: center;
  gap: 6px;
  height: 220px;
  padding: 0 28px;
  box-sizing: border-box;
  color: #fff;
}
.badge .swiper-slide strong { font-size: 1.5rem; }

.badge-nav {
  position: absolute;
  right: 16px;
  bottom: 16px;
  z-index: 10;
  display: flex;
  align-items: center;
  padding: 2px;
  border-radius: 999px;
  background: rgb(0 0 0 / 0.45);
  color: #fff;
  font-size: 0.8125rem;
  font-variant-numeric: tabular-nums;
}
.badge-nav .badge-fraction {
  width: auto;
  min-width: 3.4em;
  text-align: center;
}
.badge-nav .swiper-pagination-total { opacity: 0.75; }
.badge-nav button {
  position: relative;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  cursor: pointer;
}
/* 꺾쇠 모양 화살표 */
.badge-nav button::before {
  content: '';
  position: absolute;
  inset: 0;
  width: 7px;
  height: 7px;
  margin: auto;
  border-top: 1.5px solid;
  border-left: 1.5px solid;
  transform: translateX(1.5px) rotate(-45deg);
}
.badge-nav .badge-next::before { transform: translateX(-1.5px) rotate(135deg); }
.badge-nav button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: -2px;
}
```

```js demo=badge
new Swiper('.badge', {
  loop: true,
  pagination: {
    el: '.badge-fraction',
    type: 'fraction',
  },
  navigation: {
    prevEl: '.badge-prev',
    nextEl: '.badge-next',
  },
  a11y: {
    prevSlideMessage: '이전 슬라이드',
    nextSlideMessage: '다음 슬라이드',
  },
});
```

## 텍스트 탭

점 대신 슬라이드 이름을 탭처럼 위에 늘어놓고, 지금 보고 있는 탭 아래에 밑줄을 긋는다. 점 안에 글자를 넣을 때는 `renderBullet`을 쓴다. 이때는 Swiper가 점에 `role`을 붙이지 않으니 `role="button"`을 직접 넣는다. 탭 글자가 그대로 읽히므로 따로 읽기 문구는 필요 없다.

```html demo=tabs lib=swiper
<div class="tabs-wrap">
  <div class="tabs-pagination"></div>
  <div class="swiper tabs">
    <div class="swiper-wrapper">
      <div class="swiper-slide" style="background: #3b5bdb" data-name="기획전"><strong>봄맞이 기획전</strong><span>3월 한 달 동안</span></div>
      <div class="swiper-slide" style="background: #c2255c" data-name="신상품"><strong>이번 주 신상품</strong><span>매주 월요일 업데이트</span></div>
      <div class="swiper-slide" style="background: #5f3dc4" data-name="베스트"><strong>판매 베스트</strong><span>지난주 많이 팔린 상품</span></div>
      <div class="swiper-slide" style="background: #0b7285" data-name="이벤트"><strong>진행 중인 이벤트</strong><span>참여하고 적립금 받기</span></div>
    </div>
  </div>
</div>
```

```css demo=tabs
.tabs-wrap { max-width: 640px; }
.tabs { border-radius: 16px; }
.tabs .swiper-slide {
  display: grid;
  align-content: center;
  gap: 6px;
  height: 200px;
  padding: 0 28px;
  box-sizing: border-box;
  color: #fff;
}
.tabs .swiper-slide strong { font-size: 1.5rem; }

.tabs-wrap .tabs-pagination {
  --swiper-pagination-bullet-horizontal-gap: 0;
  display: flex;
  margin-bottom: 12px;
  border-bottom: 1px solid #dee2e6;
}
.tabs-pagination .swiper-pagination-bullet {
  position: relative;
  width: auto;
  height: auto;
  padding: 10px 14px;
  border-radius: 0;
  background: none;
  opacity: 1;
  color: #666;
  font-size: 0.9375rem;
}
.tabs-pagination .swiper-pagination-bullet::after {
  content: '';
  position: absolute;
  right: 14px;
  bottom: -1px;
  left: 14px;
  height: 2px;
  background: #222;
  transform: scaleX(0);
  transition: transform 0.3s;
}
.tabs-pagination .swiper-pagination-bullet-active {
  color: #222;
  font-weight: 700;
}
.tabs-pagination .swiper-pagination-bullet-active::after { transform: scaleX(1); }
.tabs-pagination .swiper-pagination-bullet:focus-visible {
  outline: 2px solid #3b5bdb;
  outline-offset: -2px;
}

@media (prefers-reduced-motion: reduce) {
  .tabs-pagination .swiper-pagination-bullet::after { transition: none; }
}
```

```js demo=tabs
const tabNames = [...document.querySelectorAll('.tabs .swiper-slide')].map((el) => el.dataset.name);

new Swiper('.tabs', {
  pagination: {
    el: '.tabs-pagination',
    clickable: true,
    renderBullet: (index, className) =>
      `<span class="${className}" role="button">${tabNames[index]}</span>`,
  },
});
```

## 썸네일 연동

아래 썸네일을 누르면 위 큰 슬라이드가 바뀌고, 큰 슬라이드를 넘기면 썸네일 표시도 따라온다. 썸네일 쪽 Swiper를 먼저 만들어서 `thumbs.swiper`에 넘긴다.

```html demo=thumbs lib=swiper
<div class="swiper gallery">
  <div class="swiper-wrapper">
    <div class="swiper-slide" style="background: #3b5bdb">앞면</div>
    <div class="swiper-slide" style="background: #c2255c">옆면</div>
    <div class="swiper-slide" style="background: #5f3dc4">뒷면</div>
    <div class="swiper-slide" style="background: #0b7285">착용 사진</div>
    <div class="swiper-slide" style="background: #364fc7">포장</div>
  </div>
  <div class="swiper-button-prev"></div>
  <div class="swiper-button-next"></div>
</div>
<div class="swiper gallery-thumbs">
  <div class="swiper-wrapper">
    <div class="swiper-slide" style="background: #3b5bdb">앞면</div>
    <div class="swiper-slide" style="background: #c2255c">옆면</div>
    <div class="swiper-slide" style="background: #5f3dc4">뒷면</div>
    <div class="swiper-slide" style="background: #0b7285">착용</div>
    <div class="swiper-slide" style="background: #364fc7">포장</div>
  </div>
</div>
```

```css demo=thumbs
.gallery,
.gallery-thumbs {
  max-width: 480px;
}
.gallery {
  --swiper-theme-color: #fff;
  --swiper-navigation-size: 24px;
  border-radius: 14px;
}
.gallery .swiper-slide,
.gallery-thumbs .swiper-slide {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  color: #fff;
  font-weight: 700;
}
.gallery .swiper-slide { aspect-ratio: 4 / 3; font-size: 1.5rem; }

.gallery-thumbs { margin-top: 8px; }
.gallery-thumbs .swiper-slide {
  height: 64px;
  border-radius: 8px;
  font-size: 0.8125rem;
  cursor: pointer;
}
.gallery-thumbs .swiper-slide-thumb-active {
  box-shadow: inset 0 0 0 3px #111, inset 0 0 0 5px #fff;
}
```

```js demo=thumbs
const thumbs = new Swiper('.gallery-thumbs', {
  slidesPerView: 4,
  spaceBetween: 8,
  watchSlidesProgress: true,
});

new Swiper('.gallery', {
  spaceBetween: 8,
  navigation: {
    prevEl: '.gallery .swiper-button-prev',
    nextEl: '.gallery .swiper-button-next',
  },
  thumbs: { swiper: thumbs },
  a11y: {
    prevSlideMessage: '이전 슬라이드',
    nextSlideMessage: '다음 슬라이드',
  },
});
```

## 스크롤바와 바깥 화살표

카드를 여러 장 늘어놓는 목록에서는 점 대신 아래에 스크롤바를 두고, 화살표는 제목 오른쪽으로 뺀다. 스크롤바는 `draggable: true`로 잡아 끌 수 있고, 처음과 끝에서는 Swiper가 화살표 버튼에 `disabled`를 붙여 준다.

```html demo=shelf lib=swiper
<section class="shelf">
  <div class="shelf-head">
    <h3>추천 상품</h3>
    <div class="shelf-arrows">
      <button type="button" class="shelf-prev"></button>
      <button type="button" class="shelf-next"></button>
    </div>
  </div>
  <div class="swiper shelf-list">
    <div class="swiper-wrapper">
      <div class="swiper-slide"><div class="shelf-thumb" style="background: #3b5bdb"></div><p>울 블렌드 니트</p><strong>39,000원</strong></div>
      <div class="swiper-slide"><div class="shelf-thumb" style="background: #c2255c"></div><p>캔버스 토트백</p><strong>24,000원</strong></div>
      <div class="swiper-slide"><div class="shelf-thumb" style="background: #5f3dc4"></div><p>머그컵 2개 세트</p><strong>18,000원</strong></div>
      <div class="swiper-slide"><div class="shelf-thumb" style="background: #0b7285"></div><p>무선 충전 패드</p><strong>29,000원</strong></div>
      <div class="swiper-slide"><div class="shelf-thumb" style="background: #364fc7"></div><p>린넨 쿠션 커버</p><strong>15,000원</strong></div>
      <div class="swiper-slide"><div class="shelf-thumb" style="background: #3b5bdb"></div><p>스테인리스 텀블러</p><strong>22,000원</strong></div>
      <div class="swiper-slide"><div class="shelf-thumb" style="background: #c2255c"></div><p>데스크 매트</p><strong>19,000원</strong></div>
      <div class="swiper-slide"><div class="shelf-thumb" style="background: #5f3dc4"></div><p>향초 3종</p><strong>27,000원</strong></div>
    </div>
    <div class="swiper-scrollbar"></div>
  </div>
</section>
```

```css demo=shelf
.shelf { max-width: 640px; }
.shelf-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.shelf-head h3 {
  margin: 0;
  font-size: 1.125rem;
}
.shelf-arrows {
  display: flex;
  gap: 6px;
}
.shelf-arrows button {
  position: relative;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid #ced4da;
  border-radius: 50%;
  background: #fff;
  color: #222;
  cursor: pointer;
}
.shelf-arrows button::before {
  content: '';
  position: absolute;
  inset: 0;
  width: 8px;
  height: 8px;
  margin: auto;
  border-top: 1.5px solid;
  border-left: 1.5px solid;
  transform: translateX(2px) rotate(-45deg);
}
.shelf-arrows .shelf-next::before { transform: translateX(-2px) rotate(135deg); }
.shelf-arrows button:disabled {
  opacity: 0.35;
  cursor: default;
}
.shelf-arrows button:focus-visible {
  outline: 2px solid #3b5bdb;
  outline-offset: 2px;
}

.shelf-list {
  --swiper-scrollbar-size: 4px;
  --swiper-scrollbar-bg-color: #e9ecef;
  --swiper-scrollbar-drag-bg-color: #222;
  --swiper-scrollbar-bottom: 0px;
  --swiper-scrollbar-sides-offset: 0px;
  padding-bottom: 24px;
}
.shelf-list .swiper-slide p {
  margin: 8px 0 2px;
  font-size: 0.875rem;
  color: #555;
}
.shelf-list .swiper-slide strong { font-size: 0.9375rem; }
.shelf-thumb {
  aspect-ratio: 1;
  border-radius: 12px;
}
```

```js demo=shelf
new Swiper('.shelf-list', {
  slidesPerView: 2.3,
  spaceBetween: 12,
  navigation: {
    prevEl: '.shelf-prev',
    nextEl: '.shelf-next',
  },
  scrollbar: {
    el: '.shelf-list .swiper-scrollbar',
    draggable: true,
  },
  breakpoints: {
    560: { slidesPerView: 3.5, spaceBetween: 16 },
  },
  a11y: {
    prevSlideMessage: '이전 상품',
    nextSlideMessage: '다음 상품',
  },
});
```
