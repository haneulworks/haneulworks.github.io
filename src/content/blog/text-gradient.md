---
title: '텍스트 그라데이션 구현'
description: '글자에 그라데이션을 넣는 background-clip: text 코드를 지금 기준으로 정리. IE용 코드는 빼고, 그라데이션이 잘려 보이는 문제와 색 대비까지 확인했다.'
pubDate: '2026-12-03'
category: 'dev/html-css'
level: 'beginner'
tags: ['CSS', 'background-clip', 'gradient', '접근성']
draft: false
---

메인 비주얼 제목이나 강조 문구에 글자색을 그라데이션으로 넣어야 할 때가 있다. `color`에는 그라데이션을 넣을 수 없어서, 배경에 그라데이션을 깔고 글자 모양대로 잘라내는 방식을 쓴다.

## 원래 쓰던 코드

```css
background: -webkit-gradient(linear, left top, right top, from(#1b85cb), to(#00b7bc));
background: linear-gradient(to right, #1b85cb, #00b7bc);
-ms-filter: progid:DXImageTransform.Microsoft.gradient(startColorstr='#1b85cb', endColorstr='#00b7bc');
	filter: progid:DXImageTransform.Microsoft.gradient(startColorstr='#1b85cb', endColorstr='#00b7bc');
-webkit-background-clip: text;
		background-clip: text;
-webkit-text-fill-color: transparent;
```

줄마다 하는 일은 이렇다.

| 코드 | 하는 일 |
|---|---|
| `-webkit-gradient(...)` | 아주 오래된 웹킷 브라우저용 그라데이션 문법 |
| `linear-gradient(...)` | 배경에 왼쪽 → 오른쪽 그라데이션 |
| `-ms-filter`, `filter: progid:...` | IE 8~9용 그라데이션 |
| `background-clip: text` | 배경을 글자 모양으로 잘라냄 |
| `-webkit-text-fill-color: transparent` | 글자 자체 색을 투명하게 해서 뒤의 배경이 보이게 함 |

핵심은 마지막 두 줄이다. 배경을 글자 모양으로 자르고, 글자를 투명하게 만들어 잘린 배경이 글자처럼 보이게 한다.

## 지금 기준으로 정리한 코드

```html demo hidden
<h2 class="text-gradient">텍스트 그라데이션 구현</h2>
<p class="text-gradient">짧은 글도 양 끝 색이 다 보인다</p>
```

```css demo hidden
h2, p { font-size: 32px; font-weight: 800; margin: 0 0 12px; }
```

```css demo
.text-gradient {
  width: fit-content;
  background: linear-gradient(to right, #1b6fae, #00838a);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

바꾼 부분은 이렇다.

- `-webkit-gradient`와 `filter: progid`는 뺐다. IE는 지원이 끝났고, `linear-gradient`는 모든 브라우저가 접두사 없이 지원한다.
- `-webkit-text-fill-color: transparent` 대신 `color: transparent`를 썼다. 결과는 같고 표준 속성이다.
- `-webkit-background-clip: text`는 남겨 뒀다. Chrome 156에서는 접두사 없이도 동작하는 걸 확인했는데, 브라우저마다 접두사 없는 버전을 언제부터 지원하는지는 확인하지 못했다. 한 줄 더 있다고 문제 될 것은 없다.
- `width: fit-content`와 색상은 아래 주의할 점 때문에 추가하고 바꿨다.

## 주의할 점

### 블록 요소에서는 그라데이션이 잘려 보인다

`h2`, `p` 같은 블록 요소는 글자가 짧아도 너비가 부모만큼 넓다. 배경 그라데이션은 요소 너비 전체에 깔리기 때문에, 글자가 짧으면 앞쪽 색만 보이고 뒤쪽 색은 글자가 없는 빈 공간에 깔린다.

테스트해 보니 900px 너비에 "block 짧은 글"을 넣었을 때 거의 파란색 하나로만 보였다. `width: fit-content`를 주면 요소 너비가 글자 길이에 맞춰져서 양 끝 색이 다 보인다. 가운데 정렬이 필요하면 `margin-inline: auto`를 같이 준다.

`span` 같은 인라인 요소는 처음부터 글자 길이만큼이라 이 문제가 없다.

### 여러 줄로 넘어가면

인라인 요소가 줄바꿈되면 그라데이션이 여러 줄에 이어서 나눠 깔린다. 첫 줄은 파란색 쪽, 마지막 줄은 청록색 쪽만 보인다. 줄마다 처음부터 끝까지 그라데이션을 다시 깔고 싶으면 `box-decoration-break: clone`을 준다.

```html demo hidden
<p class="label">box-decoration-break 없음</p>
<div class="box"><span class="text-gradient-inline" style="-webkit-box-decoration-break: slice; box-decoration-break: slice">여러 줄로 넘어가는 그라데이션 텍스트</span></div>
<p class="label">box-decoration-break: clone</p>
<div class="box"><span class="text-gradient-inline">여러 줄로 넘어가는 그라데이션 텍스트</span></div>
```

```css demo hidden
.box { width: 220px; margin-bottom: 16px; font-size: 26px; font-weight: 800; }
.label { margin: 0 0 4px; font-size: 13px; color: #555; }
```

```css demo
.text-gradient-inline {
  background: linear-gradient(to right, #1b6fae, #00838a);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
```

두 색이 비슷해서 차이가 잘 안 보이면, 글 끝 미리보기의 "코드 수정"에서 끝 색을 `#c2185b`처럼 확 다른 색으로 바꿔 보면 바로 보인다.

Chrome에서 두 경우를 비교해 차이를 확인했다. `box-decoration-break`는 MDN 기준으로 아직 모든 브라우저에서 지원되지 않는다(Limited availability). 지원하지 않는 브라우저에서는 이어지는 방식으로 보일 뿐 글자가 깨지지는 않는다.

### 그라데이션 양 끝 색 모두 대비를 확인한다

글자색이 그라데이션이면 가장 연한 쪽 색이 기준이 된다. 원래 색을 흰 배경에서 계산해 보면 이렇다.

| 색 | 흰 배경 대비 | WCAG AA (4.5:1) |
|---|---|---|
| `#1b85cb` (원래 시작 색) | 3.99:1 | 미달 |
| `#00b7bc` (원래 끝 색) | 2.47:1 | 미달 (큰 글자 기준 3:1도 미달) |
| `#1b6fae` (바꾼 시작 색) | 5.34:1 | 통과 |
| `#00838a` (바꾼 끝 색) | 4.55:1 | 통과 |

원래 색과 같은 계열을 유지하면서 조금 진하게 바꿨다. 어두운 배경 위에 쓸 때는 반대로 밝은 색 쪽으로 다시 계산해야 한다.

> [!TIP]
> 그라데이션 글자를 드래그해서 선택해도 Chrome에서는 선택된 글자가 흰색으로 잘 보였다. 글자색이 투명이라고 선택했을 때 안 보이는 문제는 없었다.
