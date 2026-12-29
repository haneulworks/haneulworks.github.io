---
title: '체크박스·라디오·셀렉트 커스텀 구현'
description: '시안대로 체크박스·라디오·셀렉트 모양을 바꾸는 방법. input을 숨기고 span으로 그리던 코드에서 포커스가 안 보이고 체크할 때 박스 크기가 바뀌는 문제를 확인하고, appearance: none으로 input 자체를 꾸미는 방식으로 바꿨다.'
pubDate: '2026-12-23'
category: 'dev/html-css'
level: 'intermediate'
tags: ['CSS', 'form', 'appearance', '접근성', 'SCSS']
draft: false
---

시안에 있는 체크박스는 파란 네모에 흰 체크, 라디오는 고르면 테두리가 굵어지는 파란 링이다. 브라우저 기본 모양과 다르니 CSS로 바꿔야 한다. 셀렉트도 기본 화살표 대신 시안의 화살표 아이콘을 써야 한다.

방법은 세 가지다. 색만 바꾸면 되는 경우, `input`을 숨기고 다른 요소로 그리는 경우, `input` 자체를 꾸미는 경우다.

## 색만 바꿀 때: `accent-color`

모양은 기본 그대로 두고 체크된 색만 브랜드 색으로 바꾸면 되는 경우가 있다. 이때는 한 줄이면 된다.

```css
input[type="checkbox"],
input[type="radio"] {
  accent-color: #1a73e8;
}
```

체크박스, 라디오, `range`, `progress`에 적용된다. 크기, 테두리 두께, 체크 표시 모양은 바꿀 수 없다. 관리자 화면처럼 시안이 따로 없는 곳에 쓰기 좋다.

## `input`을 숨기고 `span`으로 그리기

예전부터 많이 쓰던 방식이다. 실제 `input`은 투명하게 만들고, 바로 뒤에 둔 `span`에 체크박스 모양을 그린다. `label`로 감싸서 `span`을 눌러도 체크된다.

```html
<label class="custom_label">
  <input type="checkbox">
  <span class="check_mark"></span>
  <span class="check_txt">이메일 수신 동의</span>
</label>
```

```scss
.custom_label{display: inline-block;position: relative;cursor: pointer;font-size: 1rem;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;height: auto;line-height: 1.15;color: #333;padding: 0rem 0 0rem 3rem !important;margin: 0;
    .check_mark{position: absolute;top: 0px;left: 0;height: 20px;width: 20px;border: 2px solid $color-lightgray;border-radius: 3px;background-color: $color-white;}
    .check_mark:after{content: '';position: absolute;display: none;left: 6px;top: 2px;width: 6px;height: 11px;border: solid $color-main-light;border-width: 0 3px 3px 0;-webkit-transform: rotate(45deg);-ms-transform: rotate(45deg);transform: rotate(45deg);}
    input{ position: absolute; opacity: 0; cursor: pointer;}
    input:checked ~ .check_mark:after{ display: block;}
    input:checked + .check_mark{background-color: $color-main;border: 1px solid $color-main;}
    input:checked + .check_mark:after{border: solid $color-white;border-width: 0 2px 2px 0;}
    .check_txt{font-family: 'NSKM';font-size: 1.8rem;color: $color-realblack;}

    &.round{
        .check_mark{ border-radius: 5px;}
        input:checked + .check_mark:after{}
    }
    &.rounder{
        .check_mark{ border-radius: 15px;}
        .check_mark:after{ left: 5px; top: 5px; width: 5px; height: 5px; }
        input:checked + .check_mark:after{ border-width: 4px 4px 4px 4px;}
    }
}
```

체크 표시는 `:after`의 오른쪽·아래 테두리만 남기고 45도 돌려서 만든다. `.rounder`는 동그란 박스에 네모 점을 넣어 라디오처럼 보이게 한 것이다.

`input`을 `display: none`으로 숨기지 않고 `opacity: 0`으로 둔 건 맞게 한 부분이다. `display: none`이면 Tab 키로 갈 수 없고 스크린리더도 읽지 않는다.

### 테스트하면서 찾은 문제

크롬과 파이어폭스에 띄워 놓고 확인해 보니 두 가지가 걸렸다.

**체크하면 박스가 2px 줄어든다.** 체크 전에는 테두리가 `2px`, 체크하면 `1px`이다. 측정해 보니 박스가 `24×24`에서 `22×22`로 바뀌었다. 체크할 때마다 박스가 살짝 움찔한다.

**키보드 포커스가 보이지 않는다.** Tab을 누르면 포커스는 투명한 `input`에 간다. 브라우저의 포커스 테두리도 그 투명한 `input`에 그려지니 화면에는 아무것도 안 보인다. 마우스를 못 쓰는 사람은 지금 어디에 있는지 알 수 없다.

### 보완한 부분

같은 구조를 유지해야 할 때는 이렇게 고친다. `vendor prefix`와 `!important`도 정리했다.

```scss
.custom_label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  position: relative;
  cursor: pointer;

  input {
    position: absolute;
    opacity: 0;
  }

  .check_mark {
    position: relative;
    width: 20px;
    height: 20px;
    border: 2px solid $color-lightgray;
    border-radius: 3px;
    background-color: $color-white;
  }

  // 체크해도 테두리 두께는 그대로, 색만 바꾼다
  input:checked + .check_mark {
    border-color: $color-main;
    background-color: $color-main;
  }

  // 체크 표시 .check_mark:after는 원래 코드 그대로 쓴다

  // 포커스를 span에 대신 보여 준다
  input:focus-visible + .check_mark {
    outline: 2px solid $color-main;
    outline-offset: 2px;
  }
}
```

`:focus-visible`은 키보드로 왔을 때만 테두리를 보여 준다. 마우스로 누를 때는 나오지 않아서 디자인을 해치지 않는다.

## `appearance: none`으로 `input` 자체를 꾸미기

요즘은 `span`을 따로 두지 않는다. `appearance: none`을 주면 브라우저 기본 모양이 사라지고, `input`이 빈 상자처럼 된다. 여기에 바로 테두리와 배경을 준다.

```html
<label class="check">
  <input type="checkbox" name="agree">
  이메일 수신 동의
</label>
```

```css demo
.check {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.check input {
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

.check input[type="radio"] {
  border-radius: 50%;
  transition: border-width 0.15s;
}

/* 라디오: 가운데 점 대신 테두리를 굵게 */
.check input[type="radio"]:checked {
  border: 6px solid #1a73e8;
}

/* 체크박스: 체크 표시는 SVG 배경으로 */
.check input[type="checkbox"]:checked {
  border-color: #1a73e8;
  background-color: #1a73e8;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.5 3.5L13 5' fill='none' stroke='%23fff' stroke-width='2.5'/%3E%3C/svg%3E");
}

.check input:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: 2px;
}

.check input:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
```

포커스는 `input`에 가니까 `outline`이 그대로 보인다. `Space`로 체크하는 것, `label`을 눌러 체크하는 것도 기본 `input`과 똑같이 동작한다. `:checked`, `:disabled`도 `input`에 바로 걸 수 있어서 형제 선택자(`+`, `~`)를 쓰지 않아도 된다.

체크 표시는 가상 요소 대신 SVG 배경으로 넣었다. 요소 하나로 끝난다.

<a class="link-card" href="/blog/checkbox-styles/">
  <span class="link-card-label">인터랙션 › 버튼</span>
  <strong class="link-card-title">체크박스 디자인 모음</strong>
  <span class="link-card-desc">그려지는 체크, 토글 스위치, 태그 칩, 전체 선택까지 복사해 쓰는 체크박스 모음</span>
</a>

라디오는 가운데 점을 따로 그리지 않고 테두리만 굵게 만든다. 고르면 `2px`이던 테두리가 `6px`이 되면서 안쪽 흰 원이 작아진다. `transition`을 걸어 두면 링이 조여드는 움직임이 생긴다.

체크박스·라디오는 브라우저 기본값이 `box-sizing: border-box`라서 테두리가 굵어져도 바깥 크기는 `20×20` 그대로다. 측정해 보니 체크 전후 크기가 같았다. 앞에서 본 `span` 방식처럼 박스가 움찔하지 않는다.

<a class="link-card" href="/blog/radio-button-styles/">
  <span class="link-card-label">인터랙션 › 버튼</span>
  <strong class="link-card-title">라디오 버튼 디자인 모음</strong>
  <span class="link-card-desc">두꺼운 링, 알약 버튼, 세그먼트, 카드, 별점까지 복사해 쓰는 라디오 모음</span>
</a>

> [!INFO]
> 테두리 색 `#767676`은 흰 배경과 대비가 4.5:1이다. 체크박스 테두리 같은 UI 요소는 3:1 이상이면 되는데, 연한 회색(`#ccc` 등)을 쓰면 이 기준에 못 미친다.

## 셀렉트 화살표 바꾸기

셀렉트는 기본 화살표를 지우고 배경 이미지로 화살표를 넣는다.

```scss
.select_item{
    min-width: 50%; max-width: 100%; font-family: 'NSKR'; font-size: $fs-big; line-height: 1.8; text-indent: 0.5rem; padding: 1rem 0;
    border: 1px solid $color-border-wrap; background-image: url('../img/inc/ico_select_down.png'); background-size: 13px; background-position: right 10px center; background-repeat: no-repeat;
    &:focus{ outline: 1px solid $color-main;}
}
```

이 코드만 단독으로 띄우면 화살표가 두 개 겹쳐 보인다. 브라우저 기본 화살표를 지우는 `appearance: none`이 없어서다. 리셋 CSS에 들어 있어서 그동안 몰랐을 수 있다.

옵션 글자가 길면 화살표 밑으로 글자가 들어가는 문제도 있다. 왼쪽 여백을 `text-indent`로 주고 오른쪽 여백은 없어서다. 화살표 자리만큼 `padding-right`를 줘야 글자가 화살표 앞에서 잘린다.

```css demo
.select {
  appearance: none;
  min-width: 240px;
  max-width: 100%;
  padding: 0.6rem 2.5rem 0.6rem 0.75rem; /* 오른쪽은 화살표 자리 */
  border: 1px solid #767676;
  border-radius: 6px;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23333' stroke-width='2'/%3E%3C/svg%3E") no-repeat right 12px center / 12px;
  font: inherit;
  color: #222;
}

.select:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: 2px;
}
```

화살표 PNG도 SVG로 바꿨다. 화면 배율이 높아도 흐려지지 않고, 색을 바꿀 때 `stroke` 값만 고치면 된다. 셀렉트를 펼쳤을 때 나오는 옵션 목록은 이 방법으로 꾸밀 수 없다. 목록까지 시안대로 만들어야 하면 셀렉트 대신 버튼과 목록으로 직접 만든다.

<a class="link-card" href="/blog/select-styles/">
  <span class="link-card-label">인터랙션 › 버튼</span>
  <strong class="link-card-title">커스텀 셀렉트 디자인 모음</strong>
  <span class="link-card-desc">ul·li로 만든 커스텀 셀렉트, 여러 개 고르기, 검색 셀렉트, base-select까지 복사해 쓰는 셀렉트 모음</span>
</a>

## 어떤 방법을 쓸까

| 이럴 때 | 방법 |
|---|---|
| 색만 바꾸면 될 때 | `accent-color` |
| 기존 마크업을 못 바꿀 때 | `input` 숨기고 `span` |
| 새로 만들 때 | `appearance: none` |

`accent-color`는 한 줄로 끝나지만 모양은 못 바꾼다. `span`으로 그리는 방식은 포커스와 상태 스타일을 `span`에 따로 챙겨야 한다. `appearance: none`은 마크업이 짧고 포커스가 그대로 보이는 대신, 체크 표시를 배경으로 직접 그려야 한다.

지원 범위는 이렇다. 이 글의 예제는 크롬과 파이어폭스에서 직접 확인했다. 사파리는 확인하지 못했다.

| 속성 | Chrome | Firefox | Safari |
|---|---|---|---|
| `accent-color` | 93 | 92 | 15.4 |
| `appearance` | 84 | 80 | 15.4 |
| `:focus-visible` | 86 | 85 | 15.4 |

`appearance`는 접두사 없이 쓸 때의 버전이다.

## 주의할 점

- 라디오처럼 보여도 `type="checkbox"`면 여러 개가 동시에 선택된다. 하나만 고르는 항목은 꼭 `type="radio"`에 같은 `name`을 준다.
- 라디오 묶음은 `fieldset`과 `legend`로 감싸면 스크린리더가 각 항목을 읽을 때 `legend`의 묶음 제목도 함께 알려 준다.
- `label`로 감싸지 않고 따로 둘 때는 `for`와 `id`를 연결해야 글자를 눌러도 체크된다.

```html demo hidden
<form class="demo-form">
  <h3>알림 설정</h3>

  <div class="row">
    <label class="check"><input type="checkbox" name="mail" checked> 이메일로 받기</label>
    <label class="check"><input type="checkbox" name="sms"> 문자로 받기</label>
    <label class="check"><input type="checkbox" name="push" disabled> 앱 푸시 (준비 중)</label>
  </div>

  <fieldset>
    <legend>알림 주기</legend>
    <label class="check"><input type="radio" name="cycle" checked> 바로</label>
    <label class="check"><input type="radio" name="cycle"> 하루 한 번</label>
    <label class="check"><input type="radio" name="cycle"> 일주일 한 번</label>
  </fieldset>

  <label class="field">
    <span>받을 지역</span>
    <select class="select">
      <option>서울특별시</option>
      <option>경기도 성남시 분당구 정자일로 아주 긴 주소 예시</option>
      <option>부산광역시</option>
    </select>
  </label>
</form>

<style>
  body { margin: 0; padding: 24px; background: #f4f6f9; font: 15px/1.5 system-ui, sans-serif; color: #222; }
  .demo-form { max-width: 420px; padding: 24px; border-radius: 12px; background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / 0.08); }
  .demo-form h3 { margin: 0 0 16px; font-size: 17px; }
  .row { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-bottom: 20px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 10px 20px; margin: 0 0 20px; padding: 0; border: 0; }
  legend { width: 100%; margin-bottom: 8px; padding: 0; font-size: 13px; font-weight: 600; color: #555; }
  .field { display: grid; gap: 8px; }
  .field > span { font-size: 13px; font-weight: 600; color: #555; }
</style>
```
