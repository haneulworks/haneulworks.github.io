---
title: '동적 요소 이벤트 위임 구현'
description: '나중에 추가되는 버튼에도 이벤트가 걸리도록 부모에 한 번만 등록하는 이벤트 위임. jQuery on 코드를 바닐라 JS closest로 옮기고, 버블링하지 않는 이벤트와 stopPropagation 문제까지 직접 확인했다.'
pubDate: '2026-12-07'
category: 'dev/javascript'
level: 'intermediate'
tags: ['JavaScript', '이벤트 위임', '버블링', 'jQuery']
draft: false
---

목록에 항목을 추가하는 기능을 만들면, 처음부터 있던 삭제 버튼은 잘 동작하는데 나중에 추가한 항목의 삭제 버튼은 눌러도 반응이 없다. `addEventListener`나 `$('.btn').on('click')`은 실행되는 순간 화면에 있는 요소에만 이벤트를 건다. 그 뒤에 생긴 요소는 모른다.

## 원래 쓰던 코드

```js
$(document).on('click', '.dynamic-button', function() {
  // 동적으로 추가된 버튼도 감지 가능
});
```

버블링을 활용한 방법이다. 버튼을 클릭하면 이벤트가 버튼에서 끝나지 않고 부모, 그 부모를 거쳐 `document`까지 올라간다. 그래서 `document`에 이벤트를 하나만 걸어 두고, 올라온 이벤트가 `.dynamic-button`에서 시작됐는지만 확인한다. 이벤트를 거는 시점에 버튼이 없어도 상관없다.

## 바닐라 JS로 바꾸기

jQuery 없이 쓰면 이렇다. 할 일 목록에서 삭제 버튼을 처리하는 코드다.

```js demo
const list = document.querySelector('.todo-list');

// 목록(부모)에 한 번만 건다 — 나중에 추가된 항목의 삭제 버튼도 처리된다
list.addEventListener('click', (e) => {
  const delBtn = e.target.closest('.todo-del');
  if (!delBtn || !list.contains(delBtn)) return;

  const item = delBtn.closest('.todo-item');
  // 삭제 뒤 포커스를 다음 항목(없으면 입력창)으로 옮긴다
  const next = item.nextElementSibling ?? item.previousElementSibling;
  item.remove();
  (next?.querySelector('.todo-del') ?? document.querySelector('.todo-form input')).focus();
});
```

### `matches` 대신 `closest`를 쓰는 이유

`e.target`은 실제로 클릭한 가장 안쪽 요소다. 삭제 버튼 안에 아이콘 `<span>`이 들어 있으면, 아이콘을 눌렀을 때 `e.target`은 버튼이 아니라 `<span>`이 된다.

| 아이콘을 클릭했을 때 | 결과 |
|---|---|
| `e.target.matches('.todo-del')` | `false` — 버튼 안을 눌렀는데 못 찾음 |
| `e.target.closest('.todo-del')` | 삭제 버튼 — 자기 자신부터 위로 올라가며 찾음 |

테스트 페이지에서 확인한 결과다. jQuery의 `on('click', '.todo-del', ...)`은 안에서 이 처리를 해 주기 때문에 원래 코드에서는 신경 쓸 일이 없었다. 바닐라로 옮길 때 `matches`로 쓰면 아이콘을 누를 때만 안 되는 버그가 생긴다.

`list.contains(delBtn)` 확인은 목록 바깥에 같은 클래스의 요소가 있을 때를 막는다. `closest`는 목록을 넘어 `document`까지 올라가며 찾기 때문이다.

### `document` 대신 가까운 부모에

원래 코드는 `document`에 걸었다. 페이지 어디를 클릭하든 이 함수가 실행되고, 매번 선택자를 확인한다. 동적 요소가 들어가는 범위가 정해져 있으면 그 부모(위 예제에서는 `.todo-list`)에 거는 게 범위도 분명하고 불필요한 실행도 줄어든다. jQuery로도 똑같이 쓸 수 있다.

```js
$('.todo-list').on('click', '.todo-del', function () {
  $(this).closest('.todo-item').remove();
});
```

| | jQuery `on` | 바닐라 `addEventListener` + `closest` |
|---|---|---|
| 클릭한 요소 찾기 | `this`가 선택자에 맞는 요소 | `e.target.closest(선택자)`로 직접 찾음 |
| 버튼 안 아이콘 클릭 | 알아서 처리 | `closest`를 써야 처리됨 |
| `focus`·`blur` 위임 | 그대로 써도 동작 | `focusin`·`focusout`으로 바꿔야 함 |
| 필요한 것 | jQuery | 없음 |

## 주의할 점

### 버블링하지 않는 이벤트

위임은 버블링에 기대는 방법이라, 버블링하지 않는 이벤트에는 쓸 수 없다. 대표적인 게 `focus`, `blur`, `mouseenter`, `mouseleave`다. 부모에 `focus`를 걸어 두고 안쪽 버튼에 포커스를 주면 실행되지 않는다. 대신 버블링하는 `focusin`, `focusout`, `mouseover`, `mouseout`을 쓴다.

```js
// 실행 안 됨
list.addEventListener('focus', (e) => { /* ... */ });

// 실행됨
list.addEventListener('focusin', (e) => { /* ... */ });
```

jQuery는 위임으로 건 `focus`를 안에서 `focusin`으로 바꿔 처리해서, `$(list).on('focus', '.todo-del', ...)`은 동작한다. 테스트 페이지에서 둘 다 확인했다.

### 자식에서 `stopPropagation()`을 하면 위임이 끊긴다

안쪽 요소에서 `e.stopPropagation()`을 호출하면 이벤트가 그 자리에서 멈춰 부모까지 올라가지 않는다. 부모에 건 위임 함수도, `$(document).on(...)`도 실행되지 않는다. 위임을 쓰는 영역에서는 `stopPropagation()`을 피하고, 꼭 막아야 하면 위임 함수 안에서 조건으로 거른다.

### 클릭 대상은 `<button>`으로

위임과 별개로, 클릭으로 동작하는 요소는 `<div>`가 아니라 `<button type="button">`으로 만든다. 키보드 Enter·Space로도 `click` 이벤트가 발생해서 위임 코드 하나로 마우스와 키보드를 같이 처리할 수 있다. 아이콘만 있는 버튼은 `aria-label`로 이름을 붙인다. 위 예제에서는 항목을 지운 뒤 포커스가 사라지지 않도록 다음 항목의 삭제 버튼이나 입력창으로 옮겼다.

## 미리보기 코드

항목을 추가하는 부분이다. 새로 만든 항목에는 이벤트를 따로 걸지 않는다.

```html demo
<section class="todo">
  <h2 class="todo-title">오늘 할 일</h2>
  <ul class="todo-list">
    <li class="todo-item">
      <span class="todo-text">기획서 검토</span>
      <button type="button" class="todo-del" aria-label="기획서 검토 삭제"><span class="icon" aria-hidden="true"></span></button>
    </li>
    <li class="todo-item">
      <span class="todo-text">디자인 검토</span>
      <button type="button" class="todo-del" aria-label="디자인 검토 삭제"><span class="icon" aria-hidden="true"></span></button>
    </li>
    <li class="todo-item">
      <span class="todo-text">디렉토리 구성</span>
      <button type="button" class="todo-del" aria-label="디렉토리 구성 삭제"><span class="icon" aria-hidden="true"></span></button>
    </li>
    <li class="todo-item">
      <span class="todo-text">기본 레이아웃 퍼블리싱</span>
      <button type="button" class="todo-del" aria-label="기본 레이아웃 퍼블리싱 삭제"><span class="icon" aria-hidden="true"></span></button>
    </li>
  </ul>
  <form class="todo-form">
    <label class="sr-only" for="todo-input">할 일</label>
    <input id="todo-input" type="text" placeholder="할 일을 입력하세요" autocomplete="off">
    <button type="submit">추가</button>
  </form>
</section>
```

```js demo
const form = document.querySelector('.todo-form');
const input = form.querySelector('input');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.className = 'todo-item';
  li.innerHTML = '<span class="todo-text"></span><button type="button" class="todo-del"><span class="icon" aria-hidden="true"></span></button>';
  li.querySelector('.todo-text').textContent = text; // 입력값은 textContent로 넣는다
  li.querySelector('.todo-del').setAttribute('aria-label', `${text} 삭제`);
  list.append(li); // 이벤트를 걸지 않아도 삭제가 동작한다

  input.value = '';
  input.focus();
});
```

```html demo hidden
<header class="demo-head">
  <strong>haneulworks</strong>
  <span>항목을 추가한 뒤 삭제해 보세요</span>
</header>
```

```css demo hidden
* { box-sizing: border-box; }
body {
  min-height: 500px;
  margin: 0;
  padding: 20px;
  background: #f6f7f9;
  color: #1f2328;
}
.sr-only {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap;
}
.demo-head {
  display: flex; align-items: baseline; justify-content: space-between; gap: 12px;
  max-width: 440px; margin: 0 auto 14px;
}
.demo-head strong { font-size: 15px; letter-spacing: -0.01em; }
.demo-head span { font-size: 13px; color: #6b7280; }
.todo {
  max-width: 440px; margin: 0 auto; padding: 22px 22px 18px;
  border: 1px solid #e7eaee; border-radius: 16px; background: #fff;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04), 0 8px 24px rgba(16, 24, 40, 0.06);
}
.todo-title { margin: 0 0 12px; font-size: 17px; }
.todo-list {
  max-height: 280px; margin: 0 0 14px; padding: 0; overflow-y: auto; list-style: none;
}
.todo-list:not(:has(li))::before {
  content: '할 일이 없습니다';
  display: block; padding: 22px 0; font-size: 14px; color: #6b7280; text-align: center;
}
.todo-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 4px 10px 12px; border-bottom: 1px solid #eef0f3;
  animation: item-in 0.2s ease-out;
}
.todo-text { flex: 1; min-width: 0; font-size: 15px; overflow-wrap: anywhere; }
.todo-del {
  position: relative; flex: none; width: 32px; height: 32px;
  border: 0; border-radius: 50%; background: transparent; color: #6b7280; cursor: pointer;
}
.todo-del .icon::before,
.todo-del .icon::after {
  content: ''; position: absolute; top: 50%; left: 50%;
  width: 12px; height: 1.5px; border-radius: 1px; background: currentColor;
}
.todo-del .icon::before { transform: translate(-50%, -50%) rotate(45deg); }
.todo-del .icon::after { transform: translate(-50%, -50%) rotate(-45deg); }
.todo-del:hover { background: #fbeef1; color: #8c2f4b; }
.todo-form { display: flex; gap: 8px; }
.todo-form input {
  flex: 1; min-width: 0; height: 42px; padding: 0 14px;
  border: 1px solid #d0d5dd; border-radius: 10px; font: inherit; font-size: 14px;
}
.todo-form button {
  flex: none; height: 42px; padding: 0 18px;
  border: 0; border-radius: 10px; background: #3f6b4f; color: #fff;
  font: inherit; font-size: 14px; font-weight: 600; cursor: pointer;
}
.todo-form button:hover { background: #355b43; }
:is(.todo-del, .todo-form button, .todo-form input):focus-visible {
  outline: 2px solid #3f6b4f; outline-offset: 2px;
}
@keyframes item-in { from { opacity: 0; transform: translateY(-4px); } }
@media (prefers-reduced-motion: reduce) { .todo-item { animation: none; } }
```
