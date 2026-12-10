---
title: '아코디언 높이 auto 구현'
description: '아코디언을 열 때 height: auto는 transition이 안 먹는다. grid-template-rows 0fr → 1fr로 JS 없이 높이를 펼치고, 포커스·padding 문제와 max-height 방식과의 차이까지 정리.'
pubDate: '2026-12-02'
category: 'dev/html-css'
level: 'intermediate'
tags: ['CSS', 'grid', 'transition', '아코디언', '접근성']
draft: false
---

아코디언이나 더보기 영역을 만들 때 `height: 0`에서 `height: auto`로 `transition`을 걸면 애니메이션 없이 툭 열린다. `auto`는 숫자가 아니라서 브라우저가 중간값을 계산하지 못하기 때문이다.

그래서 보통 `max-height`에 큰 값을 넣거나 JS로 `scrollHeight`를 재서 넣는데, 둘 다 번거롭다. `grid`를 쓰면 CSS만으로 된다.

## 코드

실제로 썼던 코드다. 제목에 마우스를 올리면 아래 내용이 펼쳐진다.

```html
<div class="height-toggle--wrap">
  <h2>title</h2>
  <div class="toggle-content">
    <div class="inner">높이값 토글 될 컨텐츠</div>
  </div>
</div>
```

```css
.toggle-content {
  display: grid;
  grid-template-rows: 0fr;
  transition: 250ms grid-template-rows ease;
}
.toggle-content .inner {
  overflow: hidden;
}

.height-toggle--wrap:hover .toggle-content {
  grid-template-rows: 1fr;
}
```

## 왜 되는가

`height`는 `auto`라서 애니메이션이 안 되지만, `grid-template-rows`의 `fr` 값은 숫자라서 `0fr`에서 `1fr`로 중간값이 계산된다.

- `0fr`: 행이 내용 높이의 0만큼 → 접힘
- `1fr`: 행이 남는 공간을 다 차지 → 컨테이너 높이가 `auto`라 결국 내용 높이만큼 펼쳐짐

`.inner`의 `overflow: hidden`이 꼭 있어야 한다. 없으면 grid 아이템의 최소 높이가 내용 높이로 잡혀서 `0fr`이어도 접히지 않는다.

내용 높이를 몰라도 되고, 내용이 바뀌어도 따로 계산할 필요가 없다는 게 이 방법의 장점이다.

## 다른 방법과 비교

| 방법 | 이럴 때 | 장점 | 단점 |
|---|---|---|---|
| `max-height: 0 → 큰 값` | 오래된 브라우저까지 맞춰야 할 때 | 어디서나 동작 | 실제 높이와 최댓값 차이만큼 속도가 어긋남. 닫을 때 한참 멈췄다가 줄어든다 |
| JS로 `scrollHeight` 계산 | 열고 닫는 시점에 다른 동작도 같이 해야 할 때 | 정확한 높이로 애니메이션 | 코드가 늘고, 내용이 바뀌면 다시 계산해야 함 |
| `grid-template-rows: 0fr → 1fr` | 대부분의 경우 | CSS만으로 정확한 높이, 내용 변화에도 대응 | 감싸는 요소가 하나 더 필요 |
| `interpolate-size: allow-keywords` | Chrome 전용 화면, 점진적 개선용 | `height: auto`에 바로 `transition` | Firefox·Safari 정식 버전 미지원 |

`max-height` 방식은 테스트해 보니 차이가 컸다. 내용이 96px인데 `max-height: 1000px`, 1초 `linear`로 걸었더니, 닫을 때 0.9초 넘게 아무 변화가 없다가 마지막에 갑자기 접혔다. 1000px에서 96px까지 줄어드는 동안은 눈에 보이는 높이가 그대로라서 그렇다.

grid 방식의 지원 범위는 Chrome·Edge 107, Firefox 66, Safari 16부터다(caniuse 기준). 지금 쓰기에는 문제없다.

## 주의할 점

### `.inner`에 `padding`을 주면 다 안 접힌다

`.inner`에 바로 `padding: 20px`을 줬더니 접힌 상태에서도 높이가 40px 남았다. `padding`은 `0fr`이어도 줄어들지 않는다.

여백은 `.inner` 안쪽 요소에 준다.

```html
<div class="toggle-content">
  <div class="inner">
    <div class="inner-box">높이값 토글 될 컨텐츠</div>
  </div>
</div>
```

```css
.toggle-content .inner-box {
  padding: 20px;
}
```

### 접혀 있어도 안쪽 링크에 포커스가 간다

높이만 0이지 요소는 그대로 있어서, 접힌 내용 안에 링크나 버튼이 있으면 Tab 키로 포커스가 들어간다. 키보드 사용자는 안 보이는 곳에 포커스가 가 있게 된다.

`visibility`를 같이 바꾸면 된다. `visibility`는 `transition`을 걸면 닫힐 때 애니메이션이 끝날 때까지 `visible`로 있다가 마지막에 `hidden`으로 바뀌어서, 접히는 모습은 그대로 보인다.

```css
.toggle-content {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 250ms ease, visibility 250ms;
}
.is-open .toggle-content {
  grid-template-rows: 1fr;
  visibility: visible;
}
```

`visibility: hidden`이면 스크린리더도 접힌 내용을 읽지 않는다.

## 보완한 부분

원래 코드는 `:hover`로 열리는데, 이러면 키보드로는 열 수 없고 모바일에서도 동작이 애매하다. 실제 아코디언으로 쓸 거라면 버튼으로 열고 닫게 바꾸는 게 낫다.

```html demo hidden
<p class="demo-guide">버튼을 눌러 열고 닫아 보세요</p>
```

```css demo hidden
body { box-sizing: border-box; min-height: 280px; margin: 0; padding: 32px 24px 40px; background: #f6f7f9; } /* 펼친 높이까지 미리 확보 → 여닫을 때 결과 창 높이가 안 바뀜 */
.demo-guide { max-width: 440px; margin: 0 auto 12px; font-size: 13px; color: #6b7280; }
.accordion {
  max-width: 440px; margin: 0 auto; overflow: hidden;
  border: 1px solid #e7eaee; border-radius: 14px;
  background: #fff; box-shadow: 0 4px 16px rgba(16, 24, 40, 0.06);
}
.accordion h2 { margin: 0; font-size: 16px; }
.accordion-btn {
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; padding: 18px 22px;
  border: 0; background: #fff; color: #1f2328;
  font: inherit; font-weight: 700; text-align: left; cursor: pointer;
  transition: background 0.2s;
}
.accordion-btn:hover { background: #f8fafc; }
.accordion-btn:focus-visible { outline: 2px solid #2a72c9; outline-offset: -3px; border-radius: 14px; }
.accordion-btn::after {
  content: ''; flex: none; width: 8px; height: 8px; margin: -4px 4px 0 16px;
  border-right: 2px solid #6b7280; border-bottom: 2px solid #6b7280;
  transform: rotate(45deg); transition: transform 0.25s, margin 0.25s;
}
.accordion-btn[aria-expanded='true']::after { margin-top: 4px; transform: rotate(-135deg); border-color: #2a72c9; }
.accordion-btn[aria-expanded='true'] { color: #2a72c9; }
.toggle-content .inner-box { border-top: 1px solid #eef0f3; color: #4b5563; font-size: 15px; line-height: 1.7; }
@media (prefers-reduced-motion: reduce) { .accordion-btn::after { transition: none; } }
```

```html demo
<div class="accordion">
  <h2>
    <button type="button" class="accordion-btn" aria-expanded="false" aria-controls="acc-1">
      title
    </button>
  </h2>
  <div class="toggle-content" id="acc-1">
    <div class="inner">
      <div class="inner-box">높이값 토글 될 컨텐츠</div>
    </div>
  </div>
</div>
```

```css demo
.toggle-content {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 250ms ease, visibility 250ms;
}
.toggle-content .inner {
  overflow: hidden;
}
.toggle-content .inner-box {
  padding: 20px;
}

.accordion-btn[aria-expanded='true'] + .toggle-content,
.accordion:has(.accordion-btn[aria-expanded='true']) .toggle-content {
  grid-template-rows: 1fr;
  visibility: visible;
}

@media (prefers-reduced-motion: reduce) {
  .toggle-content {
    transition: none;
  }
}
```

```js demo
document.querySelectorAll('.accordion-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
  });
});
```

- 열림 상태를 클래스 대신 `aria-expanded`로 관리했다. 스크린리더에 "펼쳐짐/접힘"이 전달되고, CSS도 이 값을 보고 움직이니 상태가 한 곳에만 있다.
- 버튼이 `h2` 안에 있어서 형제 선택자(`+`)로는 닿지 않는다. 그래서 `:has()`로 잡았다. 첫 번째 선택자는 버튼과 내용이 형제인 구조일 때를 위해 남겨 둔 것이라, 구조가 하나로 정해져 있으면 한쪽만 쓰면 된다.
- `prefers-reduced-motion`은 OS에서 움직임 줄이기를 켠 사용자에게 애니메이션을 끈다.

> [!INFO]
> `<details>`/`<summary>`로 만들면 키보드·스크린리더 처리가 기본으로 된다. 다만 `<details>`를 부드럽게 여닫으려면 `::details-content`와 `interpolate-size`를 같이 써야 하는데, `interpolate-size`가 아직 Chrome·Edge(129 이상)에서만 동작한다. 다른 브라우저에서는 애니메이션 없이 바로 열리고 닫힌다.
