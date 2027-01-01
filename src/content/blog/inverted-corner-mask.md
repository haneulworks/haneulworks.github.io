---
title: '반전된 둥근 모서리 구현'
description: '메인 비주얼 모서리에 박스가 파고드는 디자인에서, 박스와 만나는 곳의 둥근 모서리를 이미지 대신 radial-gradient 마스크 조각으로 만들었다. 페이드 슬라이드가 넘어가도 모서리가 유지되는 구조와 탭 이음새 응용까지.'
pubDate: '2027-01-01'
category: 'dev/html-css'
level: 'intermediate'
tags: ['CSS', 'mask', 'radial-gradient', '메인 비주얼', 'Swiper']
draft: false
---

![둥근 사각형 메인 비주얼의 왼쪽 아래에 흰 박스가 파고들어 있다. 박스 위쪽 왼쪽 끝과 박스 오른쪽 아래 끝, 비주얼이 안쪽으로 꺾이는 두 곳이 둥글게 처리되어 있고 각각 ::before, ::after라고 빨간 점선 동그라미로 표시했다.](./images/inverted-corner-visual.svg)

메인 비주얼을 둥근 사각형으로 만들고 왼쪽 아래에 흰 박스가 파고드는 디자인이 있다. 바깥 네 모서리는 `border-radius`로 끝나지만, 박스와 만나는 두 곳은 그렇게 안 된다. 박스 위쪽 왼쪽 끝과 박스 오른쪽 아래 끝이다. 비주얼이 박스를 피해 안쪽으로 꺾이는 자리라, 여기도 둥글게 하려면 흰 조각으로 모서리를 덮어야 한다.

보통은 이 조각을 모서리 모양 이미지로 만들어 `::before`, `::after`에 넣는다. 이미지 없이 코드로 만들어 봤다.

## 기본 조각

정사각형에서 한쪽 꼭짓점을 중심으로 원을 뚫으면, 남은 부분이 안쪽으로 파인 모서리 조각이 된다. 이미지로 넣던 그 조각이다.

```html
<div class="corner-cut corner-cut--top-left"></div>
<div class="corner-cut corner-cut--top-right"></div>
<div class="corner-cut corner-cut--bottom-left"></div>
<div class="corner-cut corner-cut--bottom-right"></div>
```

처음에는 이렇게 짰다.

```css
.corner-cut {
    width: 200px;
    height: 200px;
    background: black;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
}

/* 왼쪽 위 모서리 깎기 */
.corner-cut--top-left {
    -webkit-mask-image: radial-gradient(circle at 0 0, transparent 0 200px, black 200px);
    mask-image: radial-gradient(circle at 0 0, transparent 0 200px, black 200px);
}

/* 오른쪽 위 모서리 깎기 */
.corner-cut--top-right {
    -webkit-mask-image: radial-gradient(circle at 100% 0, transparent 0 200px, black 200px);
    mask-image: radial-gradient(circle at 100% 0, transparent 0 200px, black 200px);
}

/* 왼쪽 아래 모서리 깎기 */
.corner-cut--bottom-left {
    -webkit-mask-image: radial-gradient(circle at 0 100%, transparent 0 200px, black 200px);
    mask-image: radial-gradient(circle at 0 100%, transparent 0 200px, black 200px);
}

/* 오른쪽 아래 모서리 깎기 */
.corner-cut--bottom-right {
    -webkit-mask-image: radial-gradient(circle at 100% 100%, transparent 0 200px, black 200px);
    mask-image: radial-gradient(circle at 100% 100%, transparent 0 200px, black 200px);
}
```

마스크는 불투명한 부분만 보이고 투명한 부분은 지운다. `circle at 0 0`은 왼쪽 위 꼭짓점을 중심으로 한 원이고, 반지름 200px까지 `transparent`라 그 안이 지워진다. 상자 크기와 반지름이 같으니 사분원이 빠지고 오른쪽 아래만 남는다. 원의 중심을 어느 꼭짓점에 두느냐에 따라 파이는 방향이 바뀐다.

### 지금 기준으로 줄이기

같은 동작을 크기 변수 하나와 방향 변수 하나로 줄였다.

```css
.corner-cut {
  --r: 80px; /* 파낼 반지름 = 조각 크기 */
  width: var(--r);
  height: var(--r);
  background: #1f2328;
  mask: radial-gradient(circle at var(--at), #0000 var(--r), #000 calc(var(--r) + 1px));
}
.corner-cut--top-left { --at: 0 0; }
.corner-cut--top-right { --at: 100% 0; }
.corner-cut--bottom-left { --at: 0 100%; }
.corner-cut--bottom-right { --at: 100% 100%; }
```

바꾼 이유는 세 가지다.

- **`-webkit-` 접두사를 뺐다.** 접두사 없는 `mask`는 아래 버전부터 된다 (MDN 호환성 데이터 기준).

  | 브라우저 | 접두사 없는 `mask` |
  |---|---|
  | 크롬·엣지 | 120 |
  | 파이어폭스 | 53 |
  | 사파리 | 15.4 |

- **`mask-repeat`, `mask-size`를 뺐다.** 그라데이션 마스크는 크기를 안 주면 상자 크기에 맞춰 그려져서 반복될 일이 없다. 빼고 그려 봐도 모양이 같았다.
- **경계에 1px 폭을 줬다.** `transparent 200px, black 200px`처럼 딱 끊으면 일반 모니터(1배율)에서 곡선이 계단처럼 보인다. 고해상도 화면(4배율)에서는 차이가 없었지만, 1배율 캡처를 픽셀 단위로 키워 보면 끊은 쪽만 계단이 생긴다. `#0000 r`에서 `#000 r + 1px`로 1px에 걸쳐 바뀌게 하면 가장자리가 부드럽게 섞인다.

## 메인 비주얼에 붙이기

박스에 `::before`, `::after`로 조각을 하나씩 붙인다. 조각 색은 박스와 같은 흰색(페이지 배경색)이다.

```html
<section class="visual">
  <div class="visual-box">
    <p class="visual-label">2027 S/S</p>
    <h2 class="visual-title">가볍게 걸치는<br>린넨 컬렉션</h2>
  </div>
</section>
```

```css
.visual {
  --r: 24px; /* 바깥 모서리와 조각 반지름을 같이 맞춘다 */
  position: relative;
  min-height: 320px;
  border-radius: var(--r);
  background: linear-gradient(135deg, #8fb4ee, #a99be8 55%, #e8b4cf);
  /* 실제로는 사진: background: url('visual.jpg') center / cover; */
}
.visual-box {
  position: absolute;
  left: 0;
  bottom: 0;
  padding: 24px 32px 0 0;
  border-top-right-radius: var(--r);
  background: #fff; /* 페이지 배경색과 같게 */
}
/* 동그라미 친 두 곳: 기본 조각과 같은 마스크 */
.visual-box::before,
.visual-box::after {
  content: '';
  position: absolute;
  width: var(--r);
  height: var(--r);
  background: inherit;
  mask: radial-gradient(circle at 100% 0, #0000 var(--r), #000 calc(var(--r) + 1px));
}
.visual-box::before { /* 박스 위, 왼쪽 끝 */
  left: 0;
  bottom: 100%;
}
.visual-box::after { /* 박스 오른쪽, 아래 끝 */
  left: 100%;
  bottom: 0;
}
```

두 조각 모두 `circle at 100% 0`이다. 박스 위 조각은 비주얼 왼쪽 변과 만나는 자리라, 오른쪽 위를 중심으로 파야 왼쪽 아래에 흰 부분이 남아 비주얼 모서리가 둥글어진다. 박스 오른쪽 조각도 비주얼 아래 변과 만나는 자리라 모양이 같다. 박스 자체의 오른쪽 위는 `border-top-right-radius`로 둥글게 한다.

조각은 `background: inherit`로 박스 색을 그대로 받는다. 박스 색만 바꾸면 조각도 따라 바뀐다. 반지름 `--r`를 비주얼 바깥 모서리와 같은 값으로 쓰면 곡선 네 개가 모두 같은 크기로 맞는다.

### 슬라이드일 때

메인 비주얼은 보통 슬라이드다. 이미지가 넘어가도 모서리는 그대로여야 하니, 슬라이더와 박스를 형제로 두고 박스를 슬라이더 위에 얹는다. 조각은 박스에 붙어 있어서 뒤에서 어떤 이미지가 지나가도 같은 자리를 덮는다. 넘기기 버튼과 장수 표시는 박스 안에 넣었다.

```html demo lib=swiper
<section class="visual">
  <div class="swiper visual-slider">
    <div class="swiper-wrapper">
      <!-- 실제로는 사진: <img src="visual-1.jpg" alt="..."> -->
      <div class="swiper-slide" style="background: linear-gradient(135deg, #8fb4ee, #a99be8 55%, #e8b4cf)"></div>
      <div class="swiper-slide" style="background: linear-gradient(135deg, #f7d08a, #f19a8e 60%, #e58bb4)"></div>
      <div class="swiper-slide" style="background: linear-gradient(135deg, #8fd9c4, #6fb6e0 60%, #7f95e6)"></div>
    </div>
  </div>
  <div class="visual-box">
    <p class="visual-label">2027 S/S</p>
    <h2 class="visual-title">가볍게 걸치는<br>린넨 컬렉션</h2>
    <div class="visual-controls">
      <button type="button" class="visual-prev"></button>
      <span class="visual-fraction"></span>
      <button type="button" class="visual-next"></button>
      <button type="button" class="visual-toggle" aria-label="자동 재생 정지"></button>
    </div>
  </div>
</section>
```

```css demo
.visual {
  --r: 24px;
  position: relative;
}
.visual-slider {
  height: 320px;
  border-radius: var(--r); /* 슬라이드가 넘어가는 동안에도 바깥 모서리를 자른다 */
}
.visual-box {
  position: absolute;
  left: 0;
  bottom: 0;
  z-index: 2; /* 슬라이더 위에 */
  padding: 24px 32px 0 0;
  border-top-right-radius: var(--r);
  background: #fff;
}
.visual-box::before,
.visual-box::after {
  content: '';
  position: absolute;
  width: var(--r);
  height: var(--r);
  background: inherit;
  mask: radial-gradient(circle at 100% 0, #0000 var(--r), #000 calc(var(--r) + 1px));
}
.visual-box::before {
  left: 0;
  bottom: 100%;
}
.visual-box::after {
  left: 100%;
  bottom: 0;
}
.visual-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
}
.visual-controls button {
  position: relative;
  flex: none;
  width: 36px;
  height: 36px;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  background: #fff;
  color: #1f2328;
  cursor: pointer;
}
.visual-controls button:hover {
  border-color: #1f2328;
}
.visual-controls button:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: 2px;
}
.visual-controls button::before {
  content: '';
  position: absolute;
  inset: 0;
  margin: auto;
}
.visual-prev::before,
.visual-next::before {
  width: 8px;
  height: 8px;
  border-top: 2px solid currentColor;
  border-right: 2px solid currentColor;
}
.visual-prev::before { rotate: -135deg; translate: 2px 0; }
.visual-next::before { rotate: 45deg; translate: -2px 0; }
.visual-toggle::before { /* 정지: 두 줄 */
  width: 10px;
  height: 12px;
  background: linear-gradient(90deg, currentColor 0 35%, transparent 35% 65%, currentColor 65%);
}
.visual-toggle.is-paused::before { /* 재생: 삼각형 */
  width: 10px;
  height: 12px;
  translate: 1px 0;
  background: currentColor;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
.visual-fraction {
  min-width: 44px;
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  color: #4b5563;
}
```

```js demo
const visual = new Swiper('.visual-slider', {
  loop: true,
  effect: 'fade',
  fadeEffect: { crossFade: true },
  speed: 800,
  autoplay: { delay: 2500, disableOnInteraction: false },
  navigation: { prevEl: '.visual-prev', nextEl: '.visual-next' },
  pagination: { el: '.visual-fraction', type: 'fraction' },
  a11y: { prevSlideMessage: '이전 슬라이드', nextSlideMessage: '다음 슬라이드' },
});

const visualToggle = document.querySelector('.visual-toggle');

function setVisualPlaying(play) {
  if (play) visual.autoplay.start();
  else visual.autoplay.stop();
  visualToggle.classList.toggle('is-paused', !play);
  visualToggle.setAttribute('aria-label', play ? '자동 재생 정지' : '자동 재생 시작');
}

visualToggle.addEventListener('click', () => setVisualPlaying(!visual.autoplay.running));

if (matchMedia('(prefers-reduced-motion: reduce)').matches) setVisualPlaying(false);
```

바깥 모서리는 슬라이더 자체에 `border-radius`를 준다. Swiper 기본 CSS에 `overflow: hidden`이 들어 있어서 장이 바뀌는 동안에도 둥근 모서리 밖은 잘린다. 장은 `effect: 'fade'`로 겹치듯 바뀐다. 박스는 `z-index`로 슬라이드 위에 올렸다. 자동 재생은 움직임 줄이기 설정이 켜져 있으면 처음부터 멈춰 두고, 정지 버튼으로 언제든 멈출 수 있게 했다.

## 탭 아래 이음새

같은 조각을 탭에도 쓴다. 활성 탭의 양옆 아래에 붙이면 탭과 패널이 곡선으로 이어진다.

```html demo
<div class="tab-area">
  <nav class="tabs" aria-label="상품 정보">
    <a class="tab" href="#" aria-current="page">상세 정보</a>
    <a class="tab" href="#">리뷰 128</a>
    <a class="tab" href="#">배송·교환</a>
  </nav>
  <div class="tab-panel">
    <p>탭 양옆 아래가 패널 쪽으로 둥글게 벌어진다.</p>
  </div>
</div>
```

```css demo
.tabs {
  display: flex;
  gap: 4px;
}
.tab {
  --r: 12px;
  position: relative;
  padding: 10px 16px;
  white-space: nowrap;
  border-radius: var(--r) var(--r) 0 0;
  color: #4b5563;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}
.tab:hover {
  color: #1f2328;
}
.tab:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: -2px;
}
.tab[aria-current="page"] {
  background: #fff;
  color: #1f2328;
}
.tab[aria-current="page"]::before,
.tab[aria-current="page"]::after {
  content: '';
  position: absolute;
  bottom: 0;
  width: var(--r);
  height: var(--r);
  background: inherit;
}
.tab[aria-current="page"]::before {
  right: 100%;
  mask: radial-gradient(circle at 0 0, #0000 var(--r), #000 calc(var(--r) + 1px));
}
/* 첫 탭은 패널 왼쪽 끝에 붙어서 왼쪽 조각이 필요 없다 */
.tab:first-child::before {
  display: none;
}
.tab[aria-current="page"]::after {
  left: 100%;
  mask: radial-gradient(circle at 100% 0, #0000 var(--r), #000 calc(var(--r) + 1px));
}
.tab-panel {
  padding: 20px;
  border-radius: 12px;
  background: #fff;
}
/* 첫 탭이 선택됐을 때만 왼쪽 위를 직각으로: 탭 왼쪽 변이 패널로 곧게 이어진다 */
.tabs:has(.tab:first-child[aria-current="page"]) + .tab-panel {
  border-top-left-radius: 0;
}
```

```js demo
document.querySelectorAll('.tabs').forEach((tabs) => {
  tabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    e.preventDefault();
    tabs.querySelector('[aria-current]')?.removeAttribute('aria-current');
    tab.setAttribute('aria-current', 'page');
  });
});
```

메인 비주얼과 달리 여기서는 조각이 탭 색을 칠해서 패널 쪽으로 살을 붙이는 쪽이다. 왼쪽 조각은 오른쪽 아래만 남아야 하니 원의 중심이 `0 0`, 오른쪽 조각은 `100% 0`이다. 첫 탭은 패널 왼쪽 끝에 딱 붙여서 왼쪽 조각을 뺐다. 첫 탭이 선택됐을 때만 `:has()`로 패널 왼쪽 위를 직각으로 바꿔서 탭 왼쪽 변이 패널 왼쪽 변으로 곧게 이어지게 하고, 다른 탭이 선택되면 다시 둥글게 둔다. `:has()`는 크롬 105, 사파리 15.4, 파이어폭스 121부터 된다. 패널 모서리를 둥글게 둔 채 첫 탭 조각을 붙이면 두 곡선이 이어져서 첫 탭만 곡선이 커 보인다. 탭은 링크 메뉴(`aria-current`)로 만들었다. 한 페이지 안에서 패널만 바꾸는 진짜 탭이라면 `role="tab"`과 방향키 이동을 따로 붙여야 한다.

## 주의할 점

- **조각 색은 페이지 배경색과 같아야 한다.** 흰 조각으로 비주얼 모서리를 덮는 방식이라, 비주얼 바깥 배경이 단색일 때만 맞는다. 바깥이 그라데이션이나 사진이면 조각이 티가 난다.
- **다크 모드가 있으면 조각도 같이 바뀌어야 한다.** 박스 배경을 페이지 배경 변수(예: `var(--bg)`)로 주면 `background: inherit`라서 조각까지 한 번에 바뀐다. 이미지 조각이었다면 다크 모드용 이미지를 따로 만들어야 했던 부분이다.
- **조각 크기를 바꾸면 비주얼 모서리도 같이 바꾼다.** `--r` 하나로 비주얼 `border-radius`, 박스 `border-top-right-radius`, 조각 크기를 같이 쓰는 이유다. 값이 다르면 곡선 크기가 제각각이 된다.
- 크롬과 파이어폭스에서 확인했다. 사파리는 확인하지 못했다.

```css demo hidden
body {
  display: grid;
  grid-template-columns: min(560px, 100%);
  justify-content: center;
  gap: 32px;
  margin: 0;
  padding: 24px 20px 32px;
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: #1f2328;
  background: #fff;
}
.visual, .tab-area { min-width: 0; }
.visual-label { margin: 0 0 6px; font-size: 13px; font-weight: 700; letter-spacing: 0.12em; color: #1557b0; }
.visual-title { margin: 0; font-size: 22px; line-height: 1.35; }
.tab-area { padding: 16px 16px 16px; border-radius: 16px; background: #eef1f6; }
.tab-panel p { margin: 0; font-size: 14px; line-height: 1.6; color: #4b5563; }
```
