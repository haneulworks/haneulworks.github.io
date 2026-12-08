---
title: 'CSS 조건문 정리'
description: '자식 상태로 부모를 바꾸는 :has()부터 :not·:is·:where, @media·@supports·@container, 새로 나온 if()와 아직 못 쓰는 @when까지. CSS에서 조건을 거는 방법을 직접 테스트해 지원 범위와 함께 정리했다.'
pubDate: '2026-12-08'
category: 'dev/html-css'
level: 'intermediate'
tags: ['CSS', ':has', '선택자', '@container', 'if()']
draft: false
---

CSS에도 "~일 때"를 거는 방법이 여럿 있다. 자식 상태에 따라 부모 스타일을 바꾸는 선택자, 화면 크기나 부모 폭을 보는 규칙, 속성 값 안에서 분기하는 함수까지 정리했다.

## 한눈에 보기

| 조건 | 무엇을 보고 판단하나 | 예 | 지원 |
|---|---|---|---|
| `:has()` | 안에 든 요소, 뒤따르는 형제 | `.card:has(:checked)` | Chrome 105, Safari 15.4, Firefox 121 |
| `:not()` | 선택자에 맞지 않을 때 | `li:not(.done)` | 모든 브라우저 (목록 형태는 Chrome 88) |
| `:is()` · `:where()` | 여러 선택자 중 하나 | `:is(h2, h3) a` | Chrome 88, Safari 14, Firefox 78 |
| `@media` | 화면 크기, 기기 설정 | `@media (width >= 768px)` | 모든 브라우저 (범위 문법은 Chrome 104, Safari 16.4, Firefox 102) |
| `@supports` | 브라우저가 지원하는 기능 | `@supports selector(:has(a))` | 모든 브라우저 (`selector()`는 Chrome 83) |
| `@container` | 부모 요소의 크기·변수 값 | `@container (width > 400px)` | Chrome 105, Safari 16, Firefox 110 (스타일 쿼리는 Chrome 111, Safari 18, Firefox 151) |
| `if()` | 속성 값 하나 안에서 분기 | `if(style(--size: lg): 20px; else: 16px)` | Chrome 137, Safari 27.3, Firefox 미지원 |
| `@when` · `@else` | — | — | 지원 브라우저 없음 |

지원 버전은 [MDN 호환성 데이터](https://github.com/mdn/browser-compat-data) 기준이다. Edge는 Chrome과 같다.

## 선택자로 거는 조건

### `:has()` — 안에 무엇이 있으면

CSS로 부모를 고를 방법이 없어서, 자식에 `active`가 붙으면 JS로 부모에도 클래스를 따로 붙이곤 했다. `:has()`를 쓰면 CSS만으로 된다.

```html
<div class="parents">
  <div class="child active"></div>
</div>
<div class="parents">
  <div class="child"></div>
</div>
```

```css
.parents:has(.child.active) { ··· }
```

`.child.active`를 품고 있는 첫 번째 `.parents`에만 스타일이 들어간다. 부모 선택만 되는 것도 아니다. 괄호 안에 쓰는 선택자에 따라 여러 조건을 걸 수 있다.

```css
/* 체크된 체크박스를 품은 카드 */
.card:has(input:checked) { ··· }

/* 입력값이 틀린 칸이 있는 폼 */
form:has(:user-invalid) { ··· }

/* 바로 뒤에 p가 오는 h2 (이전 형제 선택) */
h2:has(+ p) { ··· }

/* 항목이 5개 이상인 목록 */
ul:has(> li:nth-child(5)) { ··· }

/* 이미지가 있는 카드만 2단 배치 */
.card:has(img) { display: grid; grid-template-columns: 120px 1fr; }
```

> [!WARNING]
> `:has()` 안에 `:has()`를 또 넣으면 규칙 전체가 무시된다. 괄호 안 선택자 중 하나라도 잘못되면 역시 규칙 전체가 무시된다. 테스트 페이지에서 둘 다 확인했다. 지원하지 않는 선택자를 섞어 쓸 때는 규칙을 따로 나눈다.

### `:not()` — 아니면

```css
/* 마지막 항목만 빼고 아래 선만 */
li:not(:last-child) { border-bottom: 1px solid #e7eaee; }

/* 여러 개를 한 번에 제외 */
button:not(.primary, .danger) { ··· }
```

`:has()`와 섞을 때는 순서에 따라 뜻이 완전히 달라진다.

| 선택자 | 뜻 | `.x`만 있음 | `.x`, `.y` 있음 | `.y`만 있음 |
|---|---|---|---|---|
| `.a:not(:has(.x))` | `.x`가 **하나도 없는** `.a` | - | - | 적용 |
| `.a:has(:not(.x))` | `.x`가 **아닌 자식이 하나라도 있는** `.a` | - | 적용 | 적용 |

"아무것도 체크되지 않았을 때"처럼 없을 때를 걸려면 `:not(:has())` 쪽이다.

### `:is()` · `:where()` — 이 중 하나면

긴 선택자 목록을 줄일 때 쓴다. 괄호 안에 잘못된 선택자가 섞여도 그것만 빼고 적용된다는 점이 `:has()`와 다르다. 둘의 차이는 우선순위다.

```css
/* 아래 두 줄은 같은 대상을 고른다 */
:is(.post, .page) :is(h2, h3) { margin-top: 2em; }
.post h2, .post h3, .page h2, .page h3 { margin-top: 2em; }
```

| | `:is()` | `:where()` |
|---|---|---|
| 우선순위 | 괄호 안에서 가장 높은 것 | 항상 0 |
| 이럴 때 | 일반 스타일 | 덮어쓰기 쉬워야 하는 기본 스타일 (리셋, 라이브러리) |

`:is(#box, .c) p`는 `.c` 요소 안의 `p`에도 id 우선순위가 붙는다. 뒤에 `.c p`로 덮어쓰려고 해도 안 바뀌어서 테스트 페이지에서 확인했다. `:where()`로 바꾸면 `.c p`가 이긴다.

## 환경으로 거는 조건

### `@media` — 화면·기기

```css
/* 예전 문법 */
@media (min-width: 768px) and (max-width: 1279px) { ··· }

/* 범위 문법 */
@media (768px <= width < 1280px) { ··· }

/* 크기 말고 기기 설정도 조건이 된다 */
@media (hover: hover) { ··· }               /* 마우스로 hover 가능 */
@media (prefers-reduced-motion: reduce) { ··· } /* 움직임 줄이기 설정 */
@media (prefers-color-scheme: dark) { ··· }     /* 다크 모드 */
```

범위 문법은 `max-width: 1279px`처럼 1px을 빼서 겹치지 않게 맞추는 계산이 필요 없다.

### `@supports` — 기능 지원

```css
/* 속성 지원 */
@supports (display: grid) { ··· }

/* 선택자 지원 */
@supports selector(:has(a)) { ··· }

/* 지원하지 않을 때 */
@supports not (aspect-ratio: 1) { ··· }
```

새 기능을 쓰되, 지원하지 않는 브라우저에는 다른 스타일을 주고 싶을 때 쓴다.

### `@container` — 부모 크기·변수 값

`@media`가 화면 전체를 본다면, `@container`는 가까운 부모 요소를 본다. 같은 카드가 넓은 본문과 좁은 사이드바 양쪽에 들어갈 때 유용하다.

```css
.card-wrap { container-type: inline-size; }

/* 감싸는 요소 폭이 400px 넘으면 가로 배치 */
@container (width > 400px) {
  .card { display: flex; }
}
```

변수 값으로도 조건을 걸 수 있다(스타일 쿼리).

```css
.section { --theme: warm; }

@container style(--theme: warm) {
  .card { background: #fdf6ee; }
}
```

## 값으로 거는 조건: `if()`

속성 값 하나 안에서 분기한다. 조건으로 `style()`, `media()`, `supports()`를 쓸 수 있고, 테스트 페이지에서 셋 다 동작했다 (Chrome 158).

```css
.btn {
  padding: if(
    style(--size: lg): 14px 24px;
    style(--size: sm): 6px 12px;
    else: 10px 16px
  );
}

.title {
  font-size: if(media(width >= 768px): 32px; else: 24px);
}
```

> [!WARNING]
> Firefox는 아직 지원하지 않는다. 지원하지 않는 브라우저에서는 그 줄이 통째로 무시되므로, 바로 위에 일반 값을 한 줄 먼저 써 둔다.
>
> ```css
> .title {
>   font-size: 24px;
>   font-size: if(media(width >= 768px): 32px; else: 24px);
> }
> ```

## 아직 못 쓰는 조건: `@when` · `@else`

```css
@when media(width >= 768px) and supports(display: grid) {
  ···
} @else {
  ···
}
```

`@media`와 `@supports`를 묶어 if-else처럼 쓰는 문법이다. 표준 초안(CSS Conditional Rules Level 5)에는 있지만 Chrome 158에서도 두 블록 모두 적용되지 않았다. 지금은 `@media`와 `@supports`를 중첩해서 쓴다.

```css
@media (width >= 768px) {
  @supports (display: grid) {
    ···
  }
}
```
