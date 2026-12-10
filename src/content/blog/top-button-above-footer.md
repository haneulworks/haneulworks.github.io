---
title: 'footer와 겹치지 않는 TOP 버튼 구현'
description: 'fixed TOP 버튼이 footer를 가리지 않게 위치를 보정하고, 스크롤 성능·접근성까지 챙긴 방법. JS 계산 없이 sticky로 푸는 방법도 함께.'
pubDate: '2026-12-01T12:00:00+09:00' # 같은 날 올린 '블로그를 시작합니다'보다 뒤에 오도록 시각 지정
category: 'dev/javascript'
level: 'intermediate'
tags: ['jQuery', 'CSS', 'position', '접근성']
draft: false
---

TOP 버튼을 `position: fixed`로 화면 오른쪽 아래에 고정해 두면, 페이지 맨 아래까지 내렸을 때 footer 위에 버튼이 올라가서 footer 내용(회사 정보, 링크 등)을 가리게 된다.

이번 작업에서 필요했던 조건은 이랬다.

- 처음 로딩 시에는 숨기고, 100px 이상 스크롤하면 노출
- 클릭하면 부드럽게 최상단으로 이동
- footer가 화면에 들어오면 footer 위로 밀려 올라가기
- footer와의 간격은 PC 40px, 모바일 20px

## 마크업

버튼은 footer 안에 넣었다. `position: fixed`는 뷰포트 기준이라 DOM 위치와 상관없이 화면에 고정된다.

```html demo hidden
<header id="header" tabindex="-1">
  <strong class="logo">haneulworks</strong>
  <span class="hint">아래로 스크롤해 보세요 ↓</span>
</header>
<main class="content">
  <div class="card"></div><div class="card"></div><div class="card"></div>
  <div class="card"></div><div class="card"></div><div class="card"></div>
</main>
```

```css demo hidden
body { margin: 0; background: #f6f7f9; }
#header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px; height: 56px;
  background: #fff; border-bottom: 1px solid #e7eaee;
}
#header:focus { outline: none; }
.logo { font-size: 17px; letter-spacing: -0.02em; color: #1f2328; }
.hint { font-size: 13px; color: #6b7280; }
.content { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); align-content: start; gap: 16px; min-height: 800px; padding: 24px; }
.card { height: 140px; border-radius: 12px; background: #fff; box-shadow: 0 1px 3px rgba(16, 24, 40, 0.06); }
.footer { height: 140px; padding: 28px 24px; background: #1f2328; color: #9da3ab; font-size: 0; /* 마크업의 ... 숨김 */ }
.footer::before { content: "© 2026 haneulworks  ·  회사소개  ·  이용약관  ·  개인정보처리방침"; font-size: 13px; white-space: pre; }
.go-top {
  width: 52px; height: 52px; padding: 0;
  border: 1px solid #e7eaee; border-radius: 50%;
  background: #fff; color: #1f2328;
  font: 700 10px/1 sans-serif; letter-spacing: 0.08em;
  box-shadow: 0 6px 18px rgba(16, 24, 40, 0.14);
  cursor: pointer;
  transition: background 0.2s, color 0.2s, transform 0.2s;
}
.go-top::before {
  content: ''; display: block;
  width: 8px; height: 8px; margin: 3px auto 5px;
  border-top: 2px solid currentColor; border-left: 2px solid currentColor;
  transform: rotate(45deg);
}
.go-top:hover { background: #1f2328; color: #fff; transform: translateY(-2px); }
.go-top:focus-visible { outline: 2px solid #2a72c9; outline-offset: 3px; }
```

```html demo
<footer class="footer">
  ...
  <button type="button" class="go-top" aria-label="페이지 상단으로 이동">TOP</button>
</footer>
```

링크(`<a href="#">`)가 아니라 `<button>`을 쓴 이유는, 페이지 이동이 아니라 동작이기 때문이다. `type="button"`이니 클릭 핸들러에서 `preventDefault()`도 필요 없다.

## CSS

```css demo
.go-top {
  position: fixed;
  right: 2rem;
  bottom: 40px;
  z-index: 2;
  display: none; /* 초기 숨김 — jQuery fadeIn/fadeOut으로 제어 */
}

@media (max-width: 768px) {
  .go-top {
    right: 1rem;
    bottom: 20px;
  }
}
```

## jQuery 코드

핵심은 **화면 하단 위치(`scrollTop + 창 높이`)가 footer 시작 위치를 넘어선 만큼 `bottom` 값을 올려주는 것**이다.

```js demo lib=jquery height=360
$(function () {
  const $win = $(window);
  const $goTop = $('.go-top');
  const $footer = $('.footer');

  const SHOW_OFFSET = 100;   // 이만큼 내려가면 노출
  const MOBILE_WIDTH = 768;
  const GAP = { pc: 40, mobile: 20 }; // footer와의 간격

  let isVisible = false;
  let ticking = false;

  function update() {
    ticking = false;

    const scrollTop = $win.scrollTop();
    const shouldShow = scrollTop > SHOW_OFFSET;

    // 1. 노출 상태가 바뀔 때만 fade 실행
    if (shouldShow !== isVisible) {
      isVisible = shouldShow;
      $goTop.stop(true, true)[shouldShow ? 'fadeIn' : 'fadeOut'](200);
    }
    if (!shouldShow) return;

    // 2. footer와 겹친 만큼 bottom 올리기
    const gap = window.innerWidth <= MOBILE_WIDTH ? GAP.mobile : GAP.pc;
    const overlap = scrollTop + $win.height() - $footer.offset().top;

    $goTop.css('bottom', Math.max(overlap, 0) + gap);
  }

  // 스크롤 이벤트는 프레임당 한 번만 계산
  $win.on('scroll resize', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  });

  update(); // 새로고침으로 중간 위치에서 시작하는 경우 대비

  // 3. 클릭 시 최상단 이동
  $goTop.on('click', function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    $('html, body').stop().animate({ scrollTop: 0 }, reduceMotion ? 0 : 400, function () {
      // 키보드 사용자도 상단에서 다시 시작할 수 있게 포커스 이동
      document.getElementById('header').focus({ preventScroll: true });
    });
  });
});
```

포커스를 받을 header에는 `tabindex="-1"`을 넣어둔다.

```html
<header id="header" tabindex="-1">...</header>
```

## 처음 버전에서 보완한 부분

처음에는 스크롤할 때마다 `fadeIn`/`fadeOut`과 위치 계산을 그대로 실행했는데, 동작은 해도 아쉬운 점이 있어서 손봤다.

**1. `fadeIn`·`fadeOut`을 상태가 바뀔 때만 호출**
스크롤 이벤트는 1초에 수십 번 발생한다. 이미 보이는 상태에서 `fadeIn`을 계속 호출하면 애니메이션 큐가 쌓여서, 빠르게 위아래로 스크롤할 때 버튼이 깜빡이거나 늦게 반응한다. `isVisible` 상태값을 두고 바뀔 때만 실행하도록 했다.

**2. `requestAnimationFrame`으로 계산 횟수 줄이기**
`offset()`, `height()`처럼 레이아웃 값을 읽는 코드는 매 이벤트마다 돌리면 부담이 된다. 화면이 다시 그려지는 주기(프레임)에 맞춰 한 번만 계산하도록 묶었다.

**3. 첫 로딩 시 한 번 실행**
새로고침하면 브라우저가 이전 스크롤 위치를 복원하는데, 이때는 스크롤 이벤트가 안 일어나서 버튼이 안 보이는 경우가 있었다. 마지막에 `update()`를 한 번 호출해서 해결했다.

**4. 접근성**
- 키보드로 TOP 버튼을 누르면 화면은 위로 가는데 포커스는 footer에 남아 있어서, Tab을 누르면 다시 맨 아래로 내려간다. 스크롤이 끝나면 header로 포커스를 옮겼다.
- OS에서 "동작 줄이기"를 켠 사용자(`prefers-reduced-motion`)에게는 스크롤 애니메이션 없이 바로 이동한다.

## JS 계산 없이: `position: sticky`로 해결하기

구조를 바꿀 수 있는 상황이라면, footer 겹침은 **CSS만으로도** 해결된다. `sticky`는 부모 영역 안에서만 붙어 있기 때문에, 부모가 끝나는 지점(= footer 시작 지점)에서 자연스럽게 멈춘다.

```html
<div class="wrap">
  <main>...</main>

  <div class="go-top-area">
    <button type="button" class="go-top" aria-label="페이지 상단으로 이동">TOP</button>
  </div>
</div>
<footer class="footer">...</footer>
```

```css
.go-top-area {
  position: sticky;
  bottom: 0;
  display: flex;
  justify-content: flex-end;
  align-items: flex-end; /* 높이 0인 영역에서 버튼이 위로 올라오게 */
  height: 0;             /* 레이아웃 공간을 차지하지 않게 */
  padding-right: 2rem;
}

.go-top {
  margin-bottom: 40px; /* footer·화면 하단과의 간격 */
}

@media (max-width: 768px) {
  .go-top-area { padding-right: 1rem; }
  .go-top { margin-bottom: 20px; }
}
```

> [!WARNING]
> `.go-top-area`의 부모(`.wrap`)가 **footer를 포함하지 않아야** 한다. footer까지 같은 부모 안에 있으면 `sticky`가 footer 영역까지 따라 내려가서 다시 겹친다.

이 방식이면 노출/숨김만 JS로 처리하면 된다.

```js
$(window).on('scroll', function () {
  $('.go-top').toggleClass('is-show', $(this).scrollTop() > 100);
});
```

```css
.go-top {
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s, visibility 0.2s;
}
.go-top.is-show {
  opacity: 1;
  visibility: visible;
}
```

`display: none` 대신 `opacity` + `visibility`로 숨기면 `transition`으로 페이드가 되고, 숨겨진 동안에는 클릭과 Tab 포커스도 막힌다.

## 어떤 방법을 쓸까

| | jQuery로 계산 | `sticky` + 노출만 JS |
|---|---|---|
| 이럴 때 | 운영 중인 사이트라 마크업 구조를 바꾸기 어려울 때 | 새로 구축해서 레이아웃을 직접 잡을 수 있을 때 |
| 장점 | 버튼이 어디 있든 붙일 수 있다 | 스크롤 중 계산이 없어 가볍고, 위치가 튀지 않는다 |
| 단점 | 스크롤할 때마다 위치를 계산한다 | footer를 감싸지 않는 wrapper가 따로 필요하다 |

유지보수 중인 사이트는 계산 방식으로, 신규 구축이면 `sticky` 방식을 먼저 검토한다.
