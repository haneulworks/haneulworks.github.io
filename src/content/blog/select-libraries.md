---
title: '셀렉트 라이브러리 모음'
description: 'Select2, Tom Select, Choices.js로 검색되는 셀렉트와 여러 개 고르는 태그 입력을 같은 예제로 만들어 비교했다. 한국어 문구, 디자인 덮어쓰기, 값 읽는 법까지 복사해 쓰는 모음.'
pubDate: '2026-12-30'
category: 'interaction/library'
tags: ['Select2', 'Tom Select', 'Choices.js', '셀렉트', 'jQuery']
draft: false
---

검색, 여러 개 고르기, 직접 항목 추가까지 필요하면 셀렉트를 직접 짜기보다 라이브러리를 쓰는 편이 빠르다. 셋 다 이미 있는 `select`에 붙이는 방식이라 고른 값은 원래 `select`에 그대로 들어가고, 폼 전송도 따로 챙기지 않아도 된다. 같은 예제(검색되는 도시 셀렉트 + 관심 분야 태그)를 세 라이브러리로 만들었으니 눌러 보고 고르면 된다.

| 라이브러리 | 이럴 때 |
|---|---|
| Select2 | jQuery를 이미 쓰는 사이트, 관리자 화면 |
| Tom Select | jQuery 없이, 기능이 많이 필요할 때 |
| Choices.js | jQuery 없이, 가볍게 쓸 때 |

라이브러리 없이 `ul`·`li`로 직접 만드는 방법은 따로 모았다.

<a class="link-card" href="/blog/select-styles/">
  <span class="link-card-label">인터랙션 › 버튼</span>
  <strong class="link-card-title">커스텀 셀렉트 디자인 모음</strong>
  <span class="link-card-desc">ul·li로 만든 커스텀 셀렉트, 여러 개 고르기, 검색 셀렉트, base-select까지 복사해 쓰는 셀렉트 모음</span>
</a>

## Select2

jQuery 플러그인이다. 4.1.0-rc.0(2021년)에서 오래 멈춰 있다가 올해 4.1.0이 정식으로 나왔고, 11월에 4.2.0까지 나왔다. 4.2.0에서는 한글 입력 중에 방향키나 `Enter`를 누르면 검색이 두 번 되던 문제도 고쳐졌다.

한국어 문구 파일(`i18n/ko.js`)이 있어서 `language`에 `'ko'`를 주면 "결과가 없습니다" 같은 문구가 한국어로 나온다. 다만 태그 삭제 버튼과 검색창 이름("Remove item", "Search")은 이 파일에 빠져 있어서 영어로 남는다. 4.2.0부터는 언어 코드 뒤에 문구 객체를 같이 주면 그쪽을 먼저 쓰니, 빠진 두 개만 채우면 된다.

하나 고르는 칸은 Select2가 `aria-labelledby`를 자기 글자 영역으로 덮어써서, 칸 이름이 라벨 "도시" 대신 "도시를 고르세요"로 잡힌다. 초기화한 뒤에 라벨 `id`를 앞에 붙여 주면 "도시 부산"처럼 잡힌다. 여러 개 고르는 칸은 원래 `select`에 `aria-labelledby`를 달면 넘겨받는다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/select2@4.2/dist/css/select2.min.css">
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/select2@4.2/dist/js/select2.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/select2@4.2/dist/js/i18n/ko.js"></script>
```

```html demo=s2 lib=select2 height=420
<div class="field">
  <label for="s2-city" id="s2-city-label">도시</label>
  <select id="s2-city">
    <option value=""></option>
    <option value="seoul">서울</option>
    <option value="busan">부산</option>
    <option value="incheon">인천</option>
    <option value="daegu">대구</option>
    <option value="daejeon">대전</option>
    <option value="gwangju">광주</option>
    <option value="ulsan">울산</option>
    <option value="sejong">세종</option>
  </select>
</div>
<div class="field">
  <label for="s2-tags" id="s2-tags-label">관심 분야</label>
  <select id="s2-tags" multiple aria-labelledby="s2-tags-label">
    <option selected>퍼블리싱</option>
    <option>프론트엔드</option>
    <option>디자인</option>
    <option>기획</option>
  </select>
</div>
<p class="result">고른 값: <output id="s2-out"></output></p>
```

```css demo=s2
/* 기본 테마를 블로그 셀렉트 모양에 맞춰 덮어쓴다 */
.select2-container {
  --main: #1a73e8;
  font-size: 16px;
}
.select2-container--default .select2-selection {
  min-height: 44px;
  border: 1px solid #767676;
  border-radius: 8px;
}
.select2-container--default .select2-selection--single .select2-selection__rendered {
  padding: 0 56px 0 14px;
  line-height: 42px;
}
/* 기본 #999는 대비가 2.85:1이라 진하게 */
.select2-container--default .select2-selection__placeholder,
.select2-container--default .select2-search__field::placeholder {
  color: #6b7280;
}
.select2-container--default .select2-selection--single .select2-selection__arrow {
  height: 42px;
  right: 8px;
}
/* allowClear의 x 버튼: 화살표와 띄우고 세로 가운데로 */
.select2-container--default .select2-selection--single .select2-selection__clear {
  height: 42px;
  margin-right: 32px;
  color: #5f6368;
  font-size: 18px;
}
.select2-container--default .select2-search--dropdown .select2-search__field {
  padding: 6px 10px;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
}
.select2-container--default .select2-search--dropdown .select2-search__field:focus {
  outline: 2px solid var(--main);
  outline-offset: -1px;
}
.select2-container--default.select2-container--focus .select2-selection,
.select2-container--default.select2-container--open .select2-selection {
  border-color: var(--main);
  outline: 2px solid var(--main);
  outline-offset: 1px;
}
.select2-dropdown {
  border-color: #d0d5dd;
  border-radius: 8px;
  overflow: hidden;
}
.select2-container--default .select2-results__option--highlighted.select2-results__option--selectable {
  background: #e8f0fe;
  color: #1557b0;
}
.select2-container--default .select2-selection--multiple {
  padding: 0 8px 7px 3px;
}
.select2-container--default .select2-selection--multiple .select2-selection__choice {
  display: inline-flex;
  align-items: center;
  height: 28px;
  margin-top: 7px;
  padding: 0 4px 0 26px;
  border: 0;
  border-radius: 999px;
  background: #e8f0fe;
  color: #1557b0;
}
.select2-container--default .select2-selection--multiple .select2-selection__choice__remove {
  height: 100%;
  padding: 0 4px 0 10px;
  border: 0;
  border-radius: 999px 0 0 999px;
  color: #1557b0;
  font-size: 16px;
}
.select2-container--default .select2-selection--multiple .select2-selection__choice__remove:hover,
.select2-container--default .select2-selection--multiple .select2-selection__choice__remove:focus {
  background: #dbe7fd;
  color: #0b3d80;
}
.select2-container--default .select2-search--inline .select2-search__field {
  height: 28px;
  margin-top: 7px;
}
```

```js demo=s2
const $city = $('#s2-city');
const $tags = $('#s2-tags');
// ko.js에 빠진 "Remove item", "Search" 두 문구를 채운다
const language = ['ko', { removeItem: () => '삭제', search: () => '검색' }];

$city.select2({
  language,
  placeholder: '도시를 고르세요',
  allowClear: true, // x 버튼으로 비우기
  width: '100%',
});
$tags.select2({
  language,
  placeholder: '관심 분야를 고르세요',
  tags: true, // 목록에 없는 말도 입력해서 추가
  width: '100%',
});

// 하나 고르는 칸은 Select2가 aria-labelledby를 덮어써서 라벨이 안 읽힌다 → 앞에 다시 붙인다
const $box = $city.next('.select2').find('.select2-selection');
$box.attr('aria-labelledby', `s2-city-label ${$box.attr('aria-labelledby')}`);

// 고른 값은 원래 select에 들어간다
const show = () => {
  $('#s2-out').text(`${$city.val() || '없음'} / ${$tags.val().join(', ') || '없음'}`);
};
$city.add($tags).on('change', show);
show();
```

## Tom Select

jQuery 없이 쓰는 라이브러리다. jQuery 기반이던 selectize.js에서 갈라져 나와 jQuery를 걷어낸 것이다. 검색, 태그, 서버에서 불러오기에 플러그인(삭제 버튼, 드래그로 순서 바꾸기 등)까지 있다. 라벨은 따로 손대지 않아도 "도시", "관심 분야"로 제대로 이어진다.

한국어 문구 파일은 없어서 "결과 없음", "추가" 문구는 `render`로, 삭제 버튼 이름은 `remove_button` 플러그인의 `title`로 바꾼다. CSS는 화살표가 들어 있는 `tom-select.default.css`를 불러온다. `tom-select.css`에는 화살표가 없다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tom-select@2.7/dist/css/tom-select.default.min.css">
<script src="https://cdn.jsdelivr.net/npm/tom-select@2.7/dist/js/tom-select.complete.min.js"></script>
```

```html demo=ts lib=tomselect height=420
<div class="field">
  <label for="ts-city">도시</label>
  <select id="ts-city">
    <option value="">도시를 고르세요</option>
    <option value="seoul">서울</option>
    <option value="busan">부산</option>
    <option value="incheon">인천</option>
    <option value="daegu">대구</option>
    <option value="daejeon">대전</option>
    <option value="gwangju">광주</option>
    <option value="ulsan">울산</option>
    <option value="sejong">세종</option>
  </select>
</div>
<div class="field">
  <label for="ts-tags">관심 분야</label>
  <select id="ts-tags" multiple placeholder="관심 분야를 고르세요">
    <option selected>퍼블리싱</option>
    <option>프론트엔드</option>
    <option>디자인</option>
    <option>기획</option>
  </select>
</div>
<p class="result">고른 값: <output id="ts-out"></output></p>
```

```css demo=ts
.ts-wrapper {
  --main: #1a73e8;
}
.ts-control {
  min-height: 44px;
  padding: 8px 14px;
  border: 1px solid #767676;
  border-radius: 8px;
}
/* 기본 13px은 작아서 키운다 */
.ts-control,
.ts-control input,
.ts-dropdown {
  font-size: 16px;
}
.ts-control {
  align-items: center;
}
/* 입력칸이 태그 옆에 붙어 있게 */
.ts-control > input {
  flex: 1 1 60px;
  min-width: 60px;
}
/* 기본 테마의 그라데이션·그림자 빼기 */
.ts-wrapper.single .ts-control,
.ts-wrapper.multi .ts-control > .item {
  background-image: none;
  box-shadow: none;
}
.ts-wrapper.single .ts-control {
  padding-right: 40px; /* 화살표 자리 */
  border-color: #767676; /* 기본 #b8b8b8은 대비 2:1이라 진하게 */
  background-color: #fff;
}
.ts-dropdown .option,
.ts-dropdown .create,
.ts-dropdown .no-results {
  padding: 8px 14px;
}
.ts-dropdown .create {
  color: #5f6368;
}
.ts-dropdown [data-selectable] .highlight {
  background: none;
  font-weight: 700;
}
.ts-wrapper.focus .ts-control {
  border-color: var(--main);
  box-shadow: none;
  outline: 2px solid var(--main);
  outline-offset: 1px;
}
.ts-dropdown {
  border-color: #d0d5dd;
  border-radius: 8px;
  font-size: 16px;
}
.ts-dropdown .active {
  background: #e8f0fe;
  color: #1557b0;
}
.ts-wrapper.multi .ts-control {
  padding: 6px 8px;
}
.ts-wrapper.multi .ts-control > .item {
  margin: 2px 6px 2px 0;
  padding: 2px 4px 2px 12px;
  border: 0;
  border-radius: 999px;
  background: #e8f0fe;
  color: #1557b0;
}
.ts-wrapper.plugin-remove_button:not(.rtl) .item .remove {
  margin-left: 6px;
  padding: 0 8px;
  border-left: 0;
  border-radius: 0 999px 999px 0;
  color: #1557b0;
  font-size: 16px;
}
.ts-wrapper.plugin-remove_button .item .remove:hover {
  background: #dbe7fd;
}
```

```js demo=ts
// 영어 문구를 한국어로
const ko = {
  no_results: () => '<div class="no-results">결과가 없습니다</div>',
  option_create: (data, escape) => `<div class="create">"${escape(data.input)}" 추가</div>`,
};

const city = new TomSelect('#ts-city', {
  allowEmptyOption: false,
  render: ko,
});
const tags = new TomSelect('#ts-tags', {
  create: true, // 목록에 없는 말도 입력해서 추가
  plugins: { remove_button: { title: '삭제' } }, // 태그마다 x 버튼
  render: { ...ko, no_results: null }, // 추가할 수 있으니 "결과 없음"은 띄우지 않는다
});

const show = () => {
  document.querySelector('#ts-out').textContent =
    `${city.getValue() || '없음'} / ${tags.getValue().join(', ') || '없음'}`;
};
city.on('change', show);
tags.on('change', show);
show();
```

## Choices.js

jQuery 없이 쓰는, 셋 중 설정이 가장 단순한 라이브러리다. 문구는 `noResultsText` 같은 옵션으로 바로 바꿀 수 있다. 기본값으로 항목을 가나다순으로 다시 정렬하고 "Press to select" 안내를 띄우니, 원래 순서를 지키려면 `shouldSort: false`, 안내를 빼려면 `itemSelectText: ''`를 준다.

라벨은 원래 `select`에만 붙고 실제로 포커스를 받는 칸에는 이름이 없어서, `labelId`에 라벨 `id`를 넘긴다. 목록에 없는 말을 추가하게 하려면 `addChoices: true`가 있어야 한다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/choices.js@11/public/assets/styles/choices.min.css">
<script src="https://cdn.jsdelivr.net/npm/choices.js@11/public/assets/scripts/choices.min.js"></script>
```

```html demo=ch lib=choices height=420
<div class="field">
  <label for="ch-city" id="ch-city-label">도시</label>
  <select id="ch-city">
    <option value="">도시를 고르세요</option>
    <option value="seoul">서울</option>
    <option value="busan">부산</option>
    <option value="incheon">인천</option>
    <option value="daegu">대구</option>
    <option value="daejeon">대전</option>
    <option value="gwangju">광주</option>
    <option value="ulsan">울산</option>
    <option value="sejong">세종</option>
  </select>
</div>
<div class="field">
  <label for="ch-tags" id="ch-tags-label">관심 분야</label>
  <select id="ch-tags" multiple>
    <option selected>퍼블리싱</option>
    <option>프론트엔드</option>
    <option>디자인</option>
    <option>기획</option>
  </select>
</div>
<p class="result">고른 값: <output id="ch-out"></output></p>
```

```css demo=ch
.choices {
  --main: #1a73e8;
  margin-bottom: 0;
  font-size: 16px;
}
.choices__inner {
  box-sizing: border-box; /* 패딩이 폭에 더해지지 않게 */
  min-height: 44px;
  padding: 6px 10px;
  border: 1px solid #767676;
  border-radius: 8px;
  background: #fff;
  font-size: 16px;
}
/* 하나 고르는 칸: 글자를 세로 가운데로 */
.choices[data-type*="select-one"] .choices__inner {
  display: flex;
  align-items: center;
  padding: 0 40px 0 14px;
}
.choices[data-type*="select-one"] .choices__list--single {
  padding: 0;
}
/* 기본은 반투명이라 대비가 낮다 */
.choices__placeholder {
  opacity: 1;
  color: #6b7280;
}
.choices__list--dropdown .choices__item,
.choices__list[aria-expanded] .choices__item {
  font-size: 16px;
}
.choices.is-focused .choices__inner,
.choices.is-open .choices__inner {
  border-color: var(--main);
  border-radius: 8px;
  outline: 2px solid var(--main);
  outline-offset: 1px;
}
.choices__list--dropdown,
.choices__list[aria-expanded] {
  border-color: #d0d5dd;
  border-radius: 8px;
}
.choices__list--dropdown .choices__item--selectable.is-highlighted,
.choices__list[aria-expanded] .choices__item--selectable.is-highlighted {
  background: #e8f0fe;
  color: #1557b0;
}
.choices__list--multiple .choices__item {
  border: 0;
  border-radius: 999px;
  background: #e8f0fe;
  color: #1557b0;
  font-size: 14px;
}
/* 기본 x 아이콘은 흰색이라 연한 태그 위에서 안 보인다 → 파란 x로 */
.choices[data-type*="select-multiple"] .choices__button {
  margin-left: 6px;
  padding-left: 12px;
  border-left: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Cpath d='M1 1l8 8M9 1l-8 8' stroke='%231557b0' stroke-width='1.6'/%3E%3C/svg%3E");
  background-size: 9px;
  opacity: 1;
}
.choices__input {
  background: transparent;
}
```

```js demo=ch
const common = {
  shouldSort: false, // 원래 순서 그대로
  itemSelectText: '', // "Press to select" 안내 빼기
  noResultsText: '결과가 없습니다',
  noChoicesText: '더 고를 항목이 없습니다',
  addItemText: (value) => `Enter를 누르면 "${value}" 추가`,
  removeItemIconText: '삭제',
  removeItemLabelText: (value) => `${value} 삭제`,
};

const city = new Choices('#ch-city', {
  ...common,
  labelId: 'ch-city-label', // 바깥 칸에 라벨을 잇는다
  searchPlaceholderValue: '검색',
});
const tags = new Choices('#ch-tags', {
  ...common,
  labelId: 'ch-tags-label',
  addChoices: true, // 목록에 없는 말도 입력해서 추가
  removeItemButton: true, // 태그마다 x 버튼
  placeholderValue: '관심 분야를 고르세요',
});

const show = () => {
  const c = city.getValue(true) || '없음';
  const t = tags.getValue(true).join(', ') || '없음';
  document.querySelector('#ch-out').textContent = `${c} / ${t}`;
};
document.querySelector('#ch-city').addEventListener('change', show);
document.querySelector('#ch-tags').addEventListener('change', show);
show();
```

## 쓰기 전에

- 버전은 이 글을 쓴 날 기준 Select2 4.2.0, Tom Select 2.7.0, Choices.js 11.2.4다. CDN 주소의 `@4.2`는 4.2.x 중, `@11`은 11.x 중 가장 최신을 받아 온다. 운영 사이트에서는 `@4.2.0`처럼 끝까지 적어 고정하는 편이 안전하다.
- 셋 다 원래 `select`는 숨기고 그 자리에 새 요소를 그린다. 원래 `select`에 준 클래스·스타일은 새 요소에 넘어가지 않으니, 디자인은 위처럼 라이브러리 클래스에 덮어쓴다.
- 기본 테마 그대로 쓰면 대비가 모자란 곳이 있다. Select2 placeholder `#999`(2.85:1), Tom Select 하나 고르는 칸 테두리 `#b8b8b8`(1.98:1), Choices.js의 반투명 placeholder가 그렇다. 위 CSS에서 모두 진하게 바꿨다.
- 값을 JS로 바꿀 때는 원래 `select`의 `value`만 바꾸면 화면이 따라오지 않는다. Select2는 `$('#s2-city').val('busan').trigger('change')`, Tom Select는 `city.setValue('busan')`, Choices.js는 `city.setChoiceByValue('busan')`처럼 라이브러리 방법을 쓴다. Choices.js는 이렇게 바꿔도 `change` 이벤트가 일어나지 않으니, 값에 따라 움직이는 코드가 있으면 직접 불러 준다.
- 크롬에서 마우스와 키보드로 확인했다. 스크린리더는 실제로 켜 보지 않았고, 크롬 접근성 트리에 잡히는 이름만 확인했다.

```css demo hidden
html { background: #f6f7f9; }
body {
  display: grid;
  gap: 18px;
  align-content: start;
  justify-content: center;
  grid-template-columns: min(320px, 100%);
  margin: 0;
  padding: 24px;
  box-sizing: border-box;
  color: #1f2328;
}
.field {
  display: grid;
  gap: 6px;
}
.field label {
  font-size: 14px;
  font-weight: 600;
}
.result {
  margin: 0;
  font-size: 14px;
  color: #5f6368;
}
.result output {
  color: #1f2328;
  font-weight: 600;
}
```
