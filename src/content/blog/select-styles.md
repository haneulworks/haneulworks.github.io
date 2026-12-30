---
title: '커스텀 셀렉트 디자인 모음'
description: 'ul·li로 만들어 키보드와 스크린리더까지 챙긴 커스텀 셀렉트. 설명·아바타·그룹·여러 개 고르기, 글자를 쳐서 거르는 검색 셀렉트, select 그대로 목록까지 꾸미는 base-select까지 눌러 보고 복사해 쓰는 모음.'
pubDate: '2026-12-29'
category: 'interaction/button'
tags: ['CSS', '셀렉트', 'appearance', 'base-select', 'combobox']
draft: false
---

`select`는 펼쳤을 때 나오는 목록을 CSS로 꾸밀 수 없어서, 디자인대로 만들려면 `ul`·`li`로 직접 짜야 한다. 눌러 보고 마음에 드는 것을 복사해 쓰면 된다. 색은 각 코드 맨 위의 `--main` 변수로 바꾼다. 닫힌 모양(화살표)만 바꾸는 방법은 [체크박스·라디오·셀렉트 커스텀 구현](/blog/form-control-custom/)에 정리했다.

| 이럴 때 | 쓸 것 |
|---|---|
| 모든 브라우저에서 같은 모양 | 커스텀 셀렉트 4종 |
| 여러 개를 고를 때 | 여러 개 고르는 셀렉트 |
| 항목이 많아 찾아서 고를 때 | 검색 셀렉트 |
| 크롬 계열만 챙기면 될 때 | `base-select` |

## 커스텀 셀렉트

`ul`·`li`로 만든 셀렉트다. `select`를 쓰지 않고 직접 만들기 때문에 키보드와 스크린리더 처리를 전부 JS로 해야 한다. 구조는 [WAI-ARIA의 셀렉트형 콤보박스 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/)을 따랐다.

- 열기: 클릭, `Enter`, `Space`, 위아래 방향키
- 목록 안에서: 위아래 방향키로 이동, `Home`·`End`로 처음·끝, `Enter`·`Space`로 선택
- 닫기: `Esc`, 바깥 클릭, `Tab`(지금 항목을 고르고 다음 칸으로)

고른 값은 숨겨진 `input`에 들어가서 폼으로 보낼 수 있다.

```html demo=custom height=320
<div class="cselect">
  <span class="cselect-label" id="memo-label">배송 메모</span>
  <div class="cselect-box" id="memo-box" role="combobox" tabindex="0"
       aria-haspopup="listbox" aria-expanded="false" aria-controls="memo-list"
       aria-labelledby="memo-label memo-box">문 앞에 놓아 주세요</div>
  <ul class="cselect-list" id="memo-list" role="listbox" aria-labelledby="memo-label" tabindex="-1">
    <li id="memo-1" role="option" data-value="door" aria-selected="true">문 앞에 놓아 주세요</li>
    <li id="memo-2" role="option" data-value="guard" aria-selected="false">경비실에 맡겨 주세요</li>
    <li id="memo-3" role="option" data-value="call" aria-selected="false">도착 전에 전화 주세요</li>
    <li id="memo-4" role="option" data-value="box" aria-selected="false">택배함에 넣어 주세요</li>
  </ul>
  <input type="hidden" name="memo" value="door">
</div>
```

```css demo=custom
.cselect {
  --main: #1a73e8;
  position: relative;
  display: grid;
  gap: 6px;
  width: 260px;
}
.cselect-label {
  font-size: 14px;
  font-weight: 600;
}
.cselect-box {
  padding: 10px 40px 10px 14px;
  border: 1px solid #767676;
  border-radius: 8px;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23333' stroke-width='2'/%3E%3C/svg%3E") no-repeat right 14px center / 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  user-select: none;
}
.cselect-box:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}
.cselect-list {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  display: none;
  max-height: 200px;
  margin: 6px 0 0;
  padding: 6px;
  overflow-y: auto;
  border: 1px solid #d0d5dd;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.12);
  list-style: none;
}
.cselect.is-open .cselect-list {
  display: block;
}
.cselect-list [role="option"] {
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
}
/* 키보드나 마우스로 지금 가리키는 항목 */
.cselect-list [role="option"].is-active,
.cselect-list [role="option"]:hover {
  background: #f1f3f4;
}
.cselect-list [aria-selected="true"] {
  color: #1557b0;
  font-weight: 600;
}
```

```js demo=custom
document.querySelectorAll('.cselect').forEach((root) => {
  const box = root.querySelector('[role="combobox"]');
  const list = root.querySelector('[role="listbox"]');
  const options = [...list.querySelectorAll('[role="option"]')];
  const input = root.querySelector('input[type="hidden"]');
  let active = Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true'));

  const isOpen = () => root.classList.contains('is-open');

  // 지금 가리키는 항목을 표시하고, 스크린리더에 알려 준다
  const setActive = (i) => {
    active = Math.min(Math.max(i, 0), options.length - 1);
    options.forEach((o, n) => o.classList.toggle('is-active', n === active));
    box.setAttribute('aria-activedescendant', options[active].id);
    options[active].scrollIntoView({ block: 'nearest' });
  };
  const open = () => {
    root.classList.add('is-open');
    box.setAttribute('aria-expanded', 'true');
    setActive(active);
  };
  const close = () => {
    root.classList.remove('is-open');
    box.setAttribute('aria-expanded', 'false');
    box.removeAttribute('aria-activedescendant');
  };
  const choose = (i) => {
    options.forEach((o, n) => o.setAttribute('aria-selected', String(n === i)));
    box.textContent = options[i].textContent;
    input.value = options[i].dataset.value;
    active = i;
    close();
  };

  box.addEventListener('click', () => (isOpen() ? close() : open()));
  box.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        isOpen() ? setActive(active + 1) : open();
        break;
      case 'ArrowUp':
        e.preventDefault();
        isOpen() ? setActive(active - 1) : open();
        break;
      case 'Home':
      case 'End':
        if (!isOpen()) break;
        e.preventDefault();
        setActive(e.key === 'Home' ? 0 : options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        isOpen() ? choose(active) : open();
        break;
      case 'Escape':
        if (isOpen()) {
          e.preventDefault();
          close();
        }
        break;
      case 'Tab':
        if (isOpen()) choose(active);
        break;
    }
  });

  options.forEach((o, i) => {
    o.addEventListener('click', () => {
      choose(i);
      box.focus();
    });
  });
  // 목록을 눌러도 포커스가 상자에 남게 한다
  list.addEventListener('mousedown', (e) => e.preventDefault());
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) close();
  });
});
```

## 설명 붙은 셀렉트

항목마다 설명과 가격을 붙인 셀렉트다. 닫힌 칸에는 이름만 보인다. 목록은 살짝 내려오면서 열리고, 열려 있는 동안 화살표가 위를 향한다.

```html demo=ship height=420
<div class="cs-ship">
  <span class="cs-ship-label" id="ship-label">배송 방법</span>
  <div class="cs-ship-box" id="ship-box" role="combobox" tabindex="0"
       aria-haspopup="listbox" aria-expanded="false" aria-controls="ship-list"
       aria-labelledby="ship-label ship-box">일반 배송</div>
  <ul class="cs-ship-list" id="ship-list" role="listbox" aria-labelledby="ship-label" tabindex="-1">
    <li id="ship-1" role="option" data-value="normal" aria-selected="true">
      <span class="cs-ship-name">일반 배송</span>
      <span class="cs-ship-price">3,000원</span>
      <span class="cs-ship-desc">2~3일 안에 도착</span>
    </li>
    <li id="ship-2" role="option" data-value="fast" aria-selected="false">
      <span class="cs-ship-name">빠른 배송</span>
      <span class="cs-ship-price">5,000원</span>
      <span class="cs-ship-desc">밤 12시 전 주문하면 내일 도착</span>
    </li>
    <li id="ship-3" role="option" data-value="dawn" aria-selected="false">
      <span class="cs-ship-name">새벽 배송</span>
      <span class="cs-ship-price">6,000원</span>
      <span class="cs-ship-desc">밤 11시 전 주문하면 아침 7시 전 도착</span>
    </li>
    <li id="ship-4" role="option" data-value="pickup" aria-selected="false">
      <span class="cs-ship-name">매장 픽업</span>
      <span class="cs-ship-price">무료</span>
      <span class="cs-ship-desc">준비되면 문자로 알려 드려요</span>
    </li>
  </ul>
  <input type="hidden" name="ship" value="normal">
</div>
```

```css demo=ship
.cs-ship {
  --main: #1a73e8;
  position: relative;
  display: grid;
  gap: 6px;
  width: 300px;
}
.cs-ship-label {
  font-size: 14px;
  font-weight: 600;
}
.cs-ship-box {
  position: relative;
  padding: 10px 40px 10px 14px;
  border: 1px solid #767676;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  user-select: none;
}
/* 화살표를 가상 요소로 그려서 열릴 때 돌린다 */
.cs-ship-box::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 14px;
  width: 12px;
  height: 8px;
  margin-top: -4px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23333' stroke-width='2'/%3E%3C/svg%3E") no-repeat center / contain;
  transition: rotate 0.2s;
}
.cs-ship.is-open .cs-ship-box::after {
  rotate: 180deg;
}
.cs-ship-box:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}
.cs-ship-list {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  max-height: 320px;
  margin: 6px 0 0;
  padding: 6px;
  overflow-y: auto;
  border: 1px solid #d0d5dd;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.12);
  list-style: none;
  /* 닫혀 있을 때는 보이지 않고, 눌러지지도 않는다 */
  opacity: 0;
  visibility: hidden;
  translate: 0 -6px;
  transition: opacity 0.15s, translate 0.15s, visibility 0.15s;
}
.cs-ship.is-open .cs-ship-list {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}
.cs-ship-list [role="option"] {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px 12px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
}
.cs-ship-list [role="option"].is-active,
.cs-ship-list [role="option"]:hover {
  background: #f1f3f4;
}
.cs-ship-list [aria-selected="true"] {
  background: #e8f0fe;
}
.cs-ship-list [aria-selected="true"].is-active,
.cs-ship-list [aria-selected="true"]:hover {
  background: #dbe7fd;
}
.cs-ship-name {
  font-weight: 600;
}
[aria-selected="true"] .cs-ship-name {
  color: #1557b0;
}
.cs-ship-price {
  font-size: 14px;
  font-weight: 600;
}
.cs-ship-desc {
  grid-column: 1 / -1;
  font-size: 13px;
  color: #5f6368;
}

@media (prefers-reduced-motion: reduce) {
  .cs-ship-box::after,
  .cs-ship-list { transition: none; }
}
```

```js demo=ship
document.querySelectorAll('.cs-ship').forEach((root) => {
  const box = root.querySelector('[role="combobox"]');
  const list = root.querySelector('[role="listbox"]');
  const options = [...list.querySelectorAll('[role="option"]')];
  const input = root.querySelector('input[type="hidden"]');
  let active = Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true'));

  const isOpen = () => root.classList.contains('is-open');
  const setActive = (i) => {
    active = Math.min(Math.max(i, 0), options.length - 1);
    options.forEach((o, n) => o.classList.toggle('is-active', n === active));
    box.setAttribute('aria-activedescendant', options[active].id);
    options[active].scrollIntoView({ block: 'nearest' });
  };
  const open = () => {
    root.classList.add('is-open');
    box.setAttribute('aria-expanded', 'true');
    setActive(active);
  };
  const close = () => {
    root.classList.remove('is-open');
    box.setAttribute('aria-expanded', 'false');
    box.removeAttribute('aria-activedescendant');
  };
  const choose = (i) => {
    options.forEach((o, n) => o.setAttribute('aria-selected', String(n === i)));
    // 닫힌 칸에는 설명 없이 이름만
    box.textContent = options[i].querySelector('.cs-ship-name').textContent;
    input.value = options[i].dataset.value;
    active = i;
    close();
  };

  box.addEventListener('click', () => (isOpen() ? close() : open()));
  box.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen()) open();
        else setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
        break;
      case 'Home':
      case 'End':
        if (!isOpen()) break;
        e.preventDefault();
        setActive(e.key === 'Home' ? 0 : options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        isOpen() ? choose(active) : open();
        break;
      case 'Escape':
        if (isOpen()) {
          e.preventDefault();
          close();
        }
        break;
      case 'Tab':
        if (isOpen()) choose(active);
        break;
    }
  });

  options.forEach((o, i) => o.addEventListener('click', () => choose(i)));
  list.addEventListener('mousedown', (e) => e.preventDefault());
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) close();
  });
});
```

## 담당자 셀렉트

사람을 고르는 셀렉트다. 이름 앞에 첫 글자 아바타를 붙이고, 고르면 닫힌 칸에도 아바타가 같이 보인다. 아바타 글자는 이름과 겹쳐 읽히지 않게 `aria-hidden`으로 숨겼다.

```html demo=person height=340
<div class="cs-person">
  <span class="cs-person-label" id="person-label">담당자</span>
  <div class="cs-person-box" id="person-box" role="combobox" tabindex="0"
       aria-haspopup="listbox" aria-expanded="false" aria-controls="person-list"
       aria-labelledby="person-label person-box">
    <span class="cs-person-avatar" aria-hidden="true" style="--bg: #e8f0fe; --fg: #1557b0">김</span>
    <span class="cs-person-name">김하늘</span>
  </div>
  <ul class="cs-person-list" id="person-list" role="listbox" aria-labelledby="person-label" tabindex="-1">
    <li id="person-1" role="option" data-value="kim" aria-selected="true">
      <span class="cs-person-avatar" aria-hidden="true" style="--bg: #e8f0fe; --fg: #1557b0">김</span>
      <span class="cs-person-name">김하늘</span>
      <span class="cs-person-team">퍼블리싱</span>
    </li>
    <li id="person-2" role="option" data-value="lee" aria-selected="false">
      <span class="cs-person-avatar" aria-hidden="true" style="--bg: #e6f4ea; --fg: #137333">이</span>
      <span class="cs-person-name">이도윤</span>
      <span class="cs-person-team">프론트엔드</span>
    </li>
    <li id="person-3" role="option" data-value="park" aria-selected="false">
      <span class="cs-person-avatar" aria-hidden="true" style="--bg: #fce8e6; --fg: #c5221f">박</span>
      <span class="cs-person-name">박서연</span>
      <span class="cs-person-team">디자인</span>
    </li>
    <li id="person-4" role="option" data-value="choi" aria-selected="false">
      <span class="cs-person-avatar" aria-hidden="true" style="--bg: #fef7e0; --fg: #985200">최</span>
      <span class="cs-person-name">최민준</span>
      <span class="cs-person-team">기획</span>
    </li>
  </ul>
  <input type="hidden" name="person" value="kim">
</div>
```

```css demo=person
.cs-person {
  --main: #1a73e8;
  position: relative;
  display: grid;
  gap: 6px;
  width: 260px;
}
.cs-person-label {
  font-size: 14px;
  font-weight: 600;
}
.cs-person-box {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 40px 8px 10px;
  border: 1px solid #767676;
  border-radius: 999px;
  background: #fff;
  cursor: pointer;
  user-select: none;
}
.cs-person-box::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 16px;
  width: 12px;
  height: 8px;
  margin-top: -4px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23333' stroke-width='2'/%3E%3C/svg%3E") no-repeat center / contain;
  transition: rotate 0.2s;
}
.cs-person.is-open .cs-person-box::after {
  rotate: 180deg;
}
.cs-person-box:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}
.cs-person-avatar {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--bg);
  color: var(--fg);
  font-size: 13px;
  font-weight: 700;
}
.cs-person-list {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  max-height: 240px;
  margin: 6px 0 0;
  padding: 6px;
  overflow-y: auto;
  border: 1px solid #d0d5dd;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.12);
  list-style: none;
  opacity: 0;
  visibility: hidden;
  translate: 0 -6px;
  transition: opacity 0.15s, translate 0.15s, visibility 0.15s;
}
.cs-person.is-open .cs-person-list {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}
.cs-person-list [role="option"] {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 36px 8px 8px;
  border-radius: 10px;
  cursor: pointer;
}
.cs-person-list [role="option"].is-active,
.cs-person-list [role="option"]:hover {
  background: #f1f3f4;
}
.cs-person-team {
  margin-left: auto;
  font-size: 13px;
  color: #5f6368;
}
/* 고른 사람 오른쪽에 체크 */
.cs-person-list [aria-selected="true"]::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 12px;
  width: 14px;
  height: 14px;
  margin-top: -7px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.2 3L13 4.5' fill='none' stroke='%231557b0' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat center / contain;
}
.cs-person-list [aria-selected="true"] .cs-person-name {
  color: #1557b0;
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .cs-person-box::after,
  .cs-person-list { transition: none; }
}
```

```js demo=person
document.querySelectorAll('.cs-person').forEach((root) => {
  const box = root.querySelector('[role="combobox"]');
  const list = root.querySelector('[role="listbox"]');
  const options = [...list.querySelectorAll('[role="option"]')];
  const input = root.querySelector('input[type="hidden"]');
  let active = Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true'));

  const isOpen = () => root.classList.contains('is-open');
  const setActive = (i) => {
    active = Math.min(Math.max(i, 0), options.length - 1);
    options.forEach((o, n) => o.classList.toggle('is-active', n === active));
    box.setAttribute('aria-activedescendant', options[active].id);
    options[active].scrollIntoView({ block: 'nearest' });
  };
  const open = () => {
    root.classList.add('is-open');
    box.setAttribute('aria-expanded', 'true');
    setActive(active);
  };
  const close = () => {
    root.classList.remove('is-open');
    box.setAttribute('aria-expanded', 'false');
    box.removeAttribute('aria-activedescendant');
  };
  const choose = (i) => {
    const o = options[i];
    options.forEach((item, n) => item.setAttribute('aria-selected', String(n === i)));
    // 아바타와 이름을 복사해서 닫힌 칸에 넣는다
    box.replaceChildren(
      o.querySelector('.cs-person-avatar').cloneNode(true),
      o.querySelector('.cs-person-name').cloneNode(true)
    );
    input.value = o.dataset.value;
    active = i;
    close();
  };

  box.addEventListener('click', () => (isOpen() ? close() : open()));
  box.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen()) open();
        else setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
        break;
      case 'Home':
      case 'End':
        if (!isOpen()) break;
        e.preventDefault();
        setActive(e.key === 'Home' ? 0 : options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        isOpen() ? choose(active) : open();
        break;
      case 'Escape':
        if (isOpen()) {
          e.preventDefault();
          close();
        }
        break;
      case 'Tab':
        if (isOpen()) choose(active);
        break;
    }
  });

  options.forEach((o, i) => o.addEventListener('click', () => choose(i)));
  list.addEventListener('mousedown', (e) => e.preventDefault());
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) close();
  });
});
```

## 그룹 나눈 셀렉트

예약 시간처럼 항목을 묶어서 보여 줄 때 쓴다. 묶음은 `role="group"`으로 나누고 제목을 `aria-labelledby`로 이어서, 스크린리더가 "오후" 묶음 안이라는 것도 읽는다. 마감된 시간은 `aria-disabled`를 달아서 보이기만 하고, 방향키로 움직일 때는 건너뛴다.

```html demo=time height=380
<div class="cs-time">
  <span class="cs-time-label" id="time-label">방문 시간</span>
  <div class="cs-time-box" id="time-box" role="combobox" tabindex="0"
       aria-haspopup="listbox" aria-expanded="false" aria-controls="time-list"
       aria-labelledby="time-label time-box">오전 10:00</div>
  <div class="cs-time-list" id="time-list" role="listbox" aria-labelledby="time-label" tabindex="-1">
    <ul role="group" aria-labelledby="time-am">
      <li class="cs-time-group" id="time-am" role="presentation">오전</li>
      <li id="time-1" role="option" data-value="09:00" aria-selected="false">09:00</li>
      <li id="time-2" role="option" data-value="10:00" aria-selected="true">10:00</li>
      <li id="time-3" role="option" data-value="11:00" aria-disabled="true">11:00 <span>마감</span></li>
    </ul>
    <ul role="group" aria-labelledby="time-pm">
      <li class="cs-time-group" id="time-pm" role="presentation">오후</li>
      <li id="time-4" role="option" data-value="13:00" aria-selected="false">13:00</li>
      <li id="time-5" role="option" data-value="14:00" aria-selected="false">14:00</li>
      <li id="time-6" role="option" data-value="15:00" aria-disabled="true">15:00 <span>마감</span></li>
      <li id="time-7" role="option" data-value="16:00" aria-selected="false">16:00</li>
      <li id="time-8" role="option" data-value="17:00" aria-selected="false">17:00</li>
    </ul>
  </div>
  <input type="hidden" name="time" value="10:00">
</div>
```

```css demo=time
.cs-time {
  --main: #1a73e8;
  position: relative;
  display: grid;
  gap: 6px;
  width: 240px;
}
.cs-time-label {
  font-size: 14px;
  font-weight: 600;
}
.cs-time-box {
  position: relative;
  padding: 10px 40px 10px 40px;
  border: 1px solid #767676;
  border-radius: 8px;
  /* 왼쪽 시계 아이콘 */
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235f6368' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 7v5l3 2'/%3E%3C/svg%3E") no-repeat left 12px center / 18px;
  cursor: pointer;
  user-select: none;
}
.cs-time-box::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 14px;
  width: 12px;
  height: 8px;
  margin-top: -4px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23333' stroke-width='2'/%3E%3C/svg%3E") no-repeat center / contain;
  transition: rotate 0.2s;
}
.cs-time.is-open .cs-time-box::after {
  rotate: 180deg;
}
.cs-time-box:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}
.cs-time-list {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  max-height: 240px; /* 넘치면 목록 안에서 스크롤 */
  margin-top: 6px;
  padding: 0 6px 6px;
  overflow-y: auto;
  border: 1px solid #d0d5dd;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.12);
  opacity: 0;
  visibility: hidden;
  translate: 0 -6px;
  transition: opacity 0.15s, translate 0.15s, visibility 0.15s;
}
.cs-time.is-open .cs-time-list {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}
.cs-time-list ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
/* 묶음 제목은 스크롤해도 위에 붙어 있게 */
.cs-time-group {
  position: sticky;
  top: 0;
  padding: 10px 10px 4px;
  background: #fff;
  font-size: 12px;
  font-weight: 700;
  color: #5f6368;
}
.cs-time-list [role="option"] {
  display: flex;
  justify-content: space-between;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
}
.cs-time-list [role="option"].is-active,
.cs-time-list [role="option"]:hover {
  background: #f1f3f4;
}
.cs-time-list [aria-selected="true"] {
  color: #1557b0;
  font-weight: 600;
}
.cs-time-list [aria-disabled="true"] {
  color: #80868b;
  cursor: not-allowed;
}
.cs-time-list [aria-disabled="true"]:hover {
  background: none;
}
.cs-time-list [aria-disabled="true"] span {
  padding: 1px 8px;
  border-radius: 999px;
  background: #f1f3f4;
  color: #5f6368;
  font-size: 12px;
}

@media (prefers-reduced-motion: reduce) {
  .cs-time-box::after,
  .cs-time-list { transition: none; }
}
```

```js demo=time
document.querySelectorAll('.cs-time').forEach((root) => {
  const box = root.querySelector('[role="combobox"]');
  const list = root.querySelector('[role="listbox"]');
  const all = [...list.querySelectorAll('[role="option"]')];
  // 마감된 시간은 빼고 이 목록 안에서만 움직인다
  const options = all.filter((o) => o.getAttribute('aria-disabled') !== 'true');
  const input = root.querySelector('input[type="hidden"]');
  let active = Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true'));

  const isOpen = () => root.classList.contains('is-open');
  const setActive = (i) => {
    active = Math.min(Math.max(i, 0), options.length - 1);
    options.forEach((o, n) => o.classList.toggle('is-active', n === active));
    box.setAttribute('aria-activedescendant', options[active].id);
    options[active].scrollIntoView({ block: 'nearest' });
  };
  const open = () => {
    root.classList.add('is-open');
    box.setAttribute('aria-expanded', 'true');
    setActive(active);
  };
  const close = () => {
    root.classList.remove('is-open');
    box.setAttribute('aria-expanded', 'false');
    box.removeAttribute('aria-activedescendant');
  };
  const choose = (i) => {
    const o = options[i];
    options.forEach((item, n) => item.setAttribute('aria-selected', String(n === i)));
    // 닫힌 칸에는 "오후 14:00"처럼 묶음 이름을 앞에 붙인다
    const group = o.closest('[role="group"]').querySelector('.cs-time-group').textContent;
    box.textContent = `${group} ${o.dataset.value}`;
    input.value = o.dataset.value;
    active = i;
    close();
  };

  box.addEventListener('click', () => (isOpen() ? close() : open()));
  box.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen()) open();
        else setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
        break;
      case 'Home':
      case 'End':
        if (!isOpen()) break;
        e.preventDefault();
        setActive(e.key === 'Home' ? 0 : options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        isOpen() ? choose(active) : open();
        break;
      case 'Escape':
        if (isOpen()) {
          e.preventDefault();
          close();
        }
        break;
      case 'Tab':
        if (isOpen()) choose(active);
        break;
    }
  });

  options.forEach((o, i) => o.addEventListener('click', () => choose(i)));
  list.addEventListener('mousedown', (e) => e.preventDefault());
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) close();
  });
});
```

## 여러 개 고르는 셀렉트

관심 분야처럼 여러 개를 고를 때 쓴다. 목록에 `aria-multiselectable="true"`를 달고, 항목을 골라도 목록이 닫히지 않는다. 두 개까지는 이름을 다 보여 주고, 그보다 많으면 "퍼블리싱 외 2개"처럼 줄인다. 고른 값은 쉼표로 이어서 숨겨진 `input`에 넣는다.

- `Enter`·`Space`: 지금 항목을 골랐다 뺐다 한다
- `Esc`·`Tab`·바깥 클릭: 닫는다

```html demo=multi height=380
<div class="cs-multi is-empty">
  <span class="cs-multi-label" id="multi-label">관심 분야</span>
  <div class="cs-multi-box" id="multi-box" role="combobox" tabindex="0"
       aria-haspopup="listbox" aria-expanded="false" aria-controls="multi-list"
       aria-labelledby="multi-label multi-box">선택하세요</div>
  <ul class="cs-multi-list" id="multi-list" role="listbox" aria-labelledby="multi-label"
      aria-multiselectable="true" tabindex="-1">
    <li id="multi-1" role="option" data-value="publish" aria-selected="false">퍼블리싱</li>
    <li id="multi-2" role="option" data-value="front" aria-selected="false">프론트엔드</li>
    <li id="multi-3" role="option" data-value="back" aria-selected="false">백엔드</li>
    <li id="multi-4" role="option" data-value="design" aria-selected="false">디자인</li>
    <li id="multi-5" role="option" data-value="plan" aria-selected="false">기획</li>
    <li id="multi-6" role="option" data-value="marketing" aria-selected="false">마케팅</li>
  </ul>
  <input type="hidden" name="interest" value="">
</div>
```

```css demo=multi
.cs-multi {
  --main: #1a73e8;
  position: relative;
  display: grid;
  gap: 6px;
  width: 260px;
}
.cs-multi-label {
  font-size: 14px;
  font-weight: 600;
}
.cs-multi-box {
  position: relative;
  padding: 10px 40px 10px 14px;
  border: 1px solid #767676;
  border-radius: 8px;
  background: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  user-select: none;
}
.cs-multi.is-empty .cs-multi-box {
  color: #6b7280;
}
.cs-multi-box::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 14px;
  width: 12px;
  height: 8px;
  margin-top: -4px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23333' stroke-width='2'/%3E%3C/svg%3E") no-repeat center / contain;
  transition: rotate 0.2s;
}
.cs-multi.is-open .cs-multi-box::after {
  rotate: 180deg;
}
.cs-multi-box:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}
.cs-multi-list {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  max-height: 260px;
  margin: 6px 0 0;
  padding: 6px;
  overflow-y: auto;
  border: 1px solid #d0d5dd;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.12);
  list-style: none;
  opacity: 0;
  visibility: hidden;
  translate: 0 -6px;
  transition: opacity 0.15s, translate 0.15s, visibility 0.15s;
}
.cs-multi.is-open .cs-multi-list {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}
.cs-multi-list [role="option"] {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
}
/* 네모 체크 칸 */
.cs-multi-list [role="option"]::before {
  content: "";
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  box-sizing: border-box;
  border: 2px solid #767676;
  border-radius: 5px;
  background: #fff no-repeat center / 12px;
}
.cs-multi-list [role="option"].is-active,
.cs-multi-list [role="option"]:hover {
  background: #f1f3f4;
}
.cs-multi-list [aria-selected="true"]::before {
  border-color: var(--main);
  background-color: var(--main);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.2 3L13 4.5' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}

@media (prefers-reduced-motion: reduce) {
  .cs-multi-box::after,
  .cs-multi-list { transition: none; }
}
```

```js demo=multi
document.querySelectorAll('.cs-multi').forEach((root) => {
  const box = root.querySelector('[role="combobox"]');
  const list = root.querySelector('[role="listbox"]');
  const options = [...list.querySelectorAll('[role="option"]')];
  const input = root.querySelector('input[type="hidden"]');
  let active = 0;

  const isOpen = () => root.classList.contains('is-open');
  const setActive = (i) => {
    active = Math.min(Math.max(i, 0), options.length - 1);
    options.forEach((o, n) => o.classList.toggle('is-active', n === active));
    box.setAttribute('aria-activedescendant', options[active].id);
    options[active].scrollIntoView({ block: 'nearest' });
  };
  const open = () => {
    root.classList.add('is-open');
    box.setAttribute('aria-expanded', 'true');
    setActive(active);
  };
  const close = () => {
    root.classList.remove('is-open');
    box.setAttribute('aria-expanded', 'false');
    box.removeAttribute('aria-activedescendant');
  };
  // 고른 것들로 닫힌 칸 글자와 input 값을 다시 만든다
  const update = () => {
    const picked = options.filter((o) => o.getAttribute('aria-selected') === 'true');
    const names = picked.map((o) => o.textContent);
    input.value = picked.map((o) => o.dataset.value).join(',');
    root.classList.toggle('is-empty', !picked.length);
    if (!picked.length) box.textContent = '선택하세요';
    else if (picked.length <= 2) box.textContent = names.join(', ');
    else box.textContent = `${names[0]} 외 ${picked.length - 1}개`;
  };
  const toggle = (i) => {
    const o = options[i];
    o.setAttribute('aria-selected', String(o.getAttribute('aria-selected') !== 'true'));
    setActive(i);
    update();
  };

  box.addEventListener('click', () => (isOpen() ? close() : open()));
  box.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen()) open();
        else setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
        break;
      case 'Home':
      case 'End':
        if (!isOpen()) break;
        e.preventDefault();
        setActive(e.key === 'Home' ? 0 : options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        isOpen() ? toggle(active) : open();
        break;
      case 'Escape':
        if (isOpen()) {
          e.preventDefault();
          close();
        }
        break;
      case 'Tab':
        close();
        break;
    }
  });

  options.forEach((o, i) => o.addEventListener('click', () => toggle(i)));
  list.addEventListener('mousedown', (e) => e.preventDefault());
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) close();
  });
});
```

## 검색 셀렉트

항목이 많을 때 글자를 쳐서 걸러 고른다. 입력창이 콤보박스 역할을 하고, 맞는 글자는 굵게 표시한다. 방향키로 고르고 `Enter`로 정한다. `Esc`를 누르면 목록이 닫히고, 한 번 더 누르면 입력이 지워진다.

```html demo=search height=340
<div class="csearch">
  <label class="csearch-label" for="city-input">도시</label>
  <input class="csearch-input" id="city-input" type="text" role="combobox"
         aria-autocomplete="list" aria-expanded="false" aria-controls="city-list"
         autocomplete="off" placeholder="도시 이름을 입력하세요">
  <ul class="csearch-list" id="city-list" role="listbox" aria-label="도시">
    <li id="city-1" role="option">서울</li>
    <li id="city-2" role="option">부산</li>
    <li id="city-3" role="option">인천</li>
    <li id="city-4" role="option">대구</li>
    <li id="city-5" role="option">대전</li>
    <li id="city-6" role="option">광주</li>
    <li id="city-7" role="option">울산</li>
    <li id="city-8" role="option">세종</li>
    <li id="city-9" role="option">수원</li>
    <li id="city-10" role="option">성남</li>
  </ul>
  <p class="csearch-empty" role="status"></p>
</div>
```

```css demo=search
.csearch {
  --main: #1a73e8;
  position: relative;
  display: grid;
  gap: 6px;
  width: 260px;
}
.csearch-label {
  font-size: 14px;
  font-weight: 600;
}
.csearch-input {
  padding: 10px 14px 10px 40px;
  border: 1px solid #767676;
  border-radius: 8px;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235f6368' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E") no-repeat left 12px center / 18px;
  color: #222;
  font: inherit;
}
.csearch-input::placeholder {
  color: #6b7280;
}
.csearch-input:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}
.csearch-list {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  display: none;
  max-height: 200px;
  margin: 6px 0 0;
  padding: 6px;
  overflow-y: auto;
  border: 1px solid #d0d5dd;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.12);
  list-style: none;
}
.csearch.is-open .csearch-list {
  display: block;
}
.csearch-list [role="option"] {
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
}
.csearch-list [role="option"].is-active,
.csearch-list [role="option"]:hover {
  background: #f1f3f4;
}
.csearch-list mark {
  background: none;
  color: #1557b0;
  font-weight: 700;
}
.csearch-empty {
  margin: 0;
  font-size: 13px;
  color: #5f6368;
}
.csearch-empty:empty {
  display: none;
}
```

```js demo=search
document.querySelectorAll('.csearch').forEach((root) => {
  const input = root.querySelector('[role="combobox"]');
  const options = [...root.querySelectorAll('[role="option"]')];
  const empty = root.querySelector('.csearch-empty');
  const names = options.map((o) => o.textContent);
  let shown = options;
  let active = -1;

  const isOpen = () => root.classList.contains('is-open');
  const open = () => {
    root.classList.add('is-open');
    input.setAttribute('aria-expanded', 'true');
  };
  const close = () => {
    root.classList.remove('is-open');
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    active = -1;
  };
  const setActive = (i) => {
    if (!shown.length) return;
    active = (i + shown.length) % shown.length;
    shown.forEach((o, n) => o.classList.toggle('is-active', n === active));
    input.setAttribute('aria-activedescendant', shown[active].id);
    shown[active].scrollIntoView({ block: 'nearest' });
  };

  // 입력한 글자로 거르고, 맞는 부분을 mark로 감싼다
  const filter = () => {
    const q = input.value.trim();
    shown = [];
    options.forEach((o, i) => {
      const name = names[i];
      const at = name.indexOf(q);
      o.classList.remove('is-active');
      o.hidden = at === -1;
      if (at === -1) return;

      shown.push(o);
      if (!q) {
        o.textContent = name;
        return;
      }
      const mark = document.createElement('mark');
      mark.textContent = name.slice(at, at + q.length);
      o.replaceChildren(name.slice(0, at), mark, name.slice(at + q.length));
    });
    active = -1;
    input.removeAttribute('aria-activedescendant');
    empty.textContent = shown.length ? '' : '검색 결과가 없습니다';
    shown.length ? open() : close();
  };
  const choose = (o) => {
    input.value = o.textContent;
    close();
  };

  input.addEventListener('input', filter);
  input.addEventListener('focus', () => { if (!input.value) filter(); });
  input.addEventListener('keydown', (e) => {
    if (e.isComposing) return; // 한글을 조합하는 중에 누른 키는 건너뛴다
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen()) filter();
      setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
    } else if (e.key === 'Enter' && isOpen() && active > -1) {
      e.preventDefault();
      choose(shown[active]);
    } else if (e.key === 'Escape') {
      if (isOpen()) {
        close();
      } else {
        input.value = '';
        filter(); // 걸러진 목록과 안내 문구를 처음 상태로
        close();
      }
    }
  });
  options.forEach((o) => {
    o.addEventListener('mousedown', (e) => e.preventDefault());
    o.addEventListener('click', () => choose(o));
  });
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) close();
  });
});
```

## 펼친 목록까지 꾸미기: `base-select`

`select`와 목록(`::picker(select)`)에 `appearance: base-select`를 주면 펼쳐지는 목록까지 CSS로 꾸밀 수 있다. `option` 안에 색 점 같은 HTML도 넣을 수 있다. 키보드 조작, 폼 전송, 스크린리더는 그대로 브라우저가 처리한다.

Chrome·Edge 135부터 된다. 지원하지 않는 브라우저는 이 CSS를 무시하고 기본 셀렉트로 보여 준다. `option` 안의 색 점은 빠지고 글자만 남는다. 크롬 계열에서는 펼쳐서 확인해 보고, 다른 브라우저에서는 기본 셀렉트로 나오는지 본다.

```html demo=base height=300
<label class="select-base">
  <span>진행 상태</span>
  <select>
    <button><selectedcontent></selectedcontent></button>
    <option value="doing"><span class="dot" style="--dot: #1e8e3e"></span>진행 중</option>
    <option value="review" selected><span class="dot" style="--dot: #e37400"></span>검토 대기</option>
    <option value="hold"><span class="dot" style="--dot: #d93025"></span>보류</option>
    <option value="done"><span class="dot" style="--dot: #5f6368"></span>완료</option>
  </select>
</label>
```

```css demo=base
.select-base {
  --main: #1a73e8;
  display: grid;
  gap: 6px;
  width: 240px;
}
.select-base > span {
  font-size: 14px;
  font-weight: 600;
}
.select-base select {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #767676;
  border-radius: 10px;
  background: #fff;
  color: #222;
  font: inherit;
  cursor: pointer;
}

/* 지원하는 브라우저에서만 적용된다 */
.select-base select,
.select-base ::picker(select) {
  appearance: base-select;
}
/* 기본 삼각형 대신 다른 셀렉트와 같은 꺾쇠 */
.select-base select::picker-icon {
  content: "";
  align-self: center; /* 크기를 정하면 위로 붙으므로 세로 가운데로 */
  width: 12px;
  height: 8px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23333' stroke-width='2'/%3E%3C/svg%3E") no-repeat center / contain;
  transition: rotate 0.2s;
}
.select-base select:open::picker-icon {
  rotate: 180deg;
}
.select-base selectedcontent,
.select-base option {
  display: flex;
  align-items: center;
  gap: 10px;
}
.select-base ::picker(select) {
  margin-top: 6px;
  padding: 6px;
  border: 1px solid #d0d5dd;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.12);
}
.select-base option {
  padding: 8px 10px;
  border-radius: 8px;
}
.select-base option:hover {
  background: #f1f3f4;
}
.select-base option:checked {
  background: #e8f0fe;
  color: #1557b0;
  font-weight: 600;
}
.select-base option::checkmark {
  order: 1;
  margin-left: auto;
}
.select-base .dot {
  flex-shrink: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--dot);
}
.select-base select:focus-visible {
  outline: 2px solid var(--main);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .select-base select::picker-icon { transition: none; }
}
```

## 쓰기 전에

- 커스텀 셀렉트와 검색 셀렉트는 `select`가 아니다. 모바일에서도 휴대폰 기본 선택 창 대신 이 목록이 그대로 뜨고, 폼 전송 값은 숨겨진 `input`이나 입력창으로 따로 챙겨야 한다.
- `base-select`는 진짜 `select`라서 키보드·폼 전송을 따로 만들 필요가 없다. 크롬 계열만 챙기면 되는 화면이면 이쪽이 코드가 훨씬 짧다.
- 커스텀 셀렉트에는 글자를 눌러 그 글자로 시작하는 항목으로 바로 가는 기능을 넣지 않았다. 항목이 많으면 검색 셀렉트를 쓴다.
- 크롬에서 마우스와 키보드로 확인했고, 파이어폭스 127에서 `base-select`가 기본 셀렉트로 나오는 것을 확인했다. 사파리는 확인하지 못했다.

검색, 태그 입력, 서버에서 항목 불러오기까지 필요하면 직접 짜는 것보다 라이브러리가 빠르다.

<a class="link-card" href="/blog/select-libraries/">
  <span class="link-card-label">인터랙션 › 라이브러리</span>
  <strong class="link-card-title">셀렉트 라이브러리 모음</strong>
  <span class="link-card-desc">Select2, Tom Select, Choices.js로 같은 예제를 만들어 비교하고 한국어 문구·접근성까지 손본 모음</span>
</a>

```css demo hidden
html { background: #f6f7f9; }
body {
  display: grid;
  place-items: center;
  align-content: start;
  min-height: 170px;
  margin: 0;
  padding: 24px;
  box-sizing: border-box;
  color: #1f2328;
}
```
