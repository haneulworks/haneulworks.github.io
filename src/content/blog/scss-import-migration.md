---
title: 'SCSS @import 마이그레이션'
description: 'Sass가 @import를 쓰지 않기로 했고, 12월 16일에 나온 Sass 2.0에서는 / 나눗셈과 darken() 같은 색 함수가 오류 없이 깨진 CSS로 나온다. 공식 마이그레이션 도구로 division, color, module 순서로 바꾸고, 도구가 놓치는 부분까지 직접 실행해 확인했다.'
pubDate: '2026-12-19'
category: 'dev/html-css'
level: 'intermediate'
tags: ['SCSS', 'Sass', '@use', '마이그레이션']
draft: false
---

오래된 SCSS 프로젝트를 빌드했더니 경고가 줄줄이 나왔다.

```text
DEPRECATION WARNING [import]: Sass @import rules are deprecated and will be removed in Dart Sass 3.0.0.
DEPRECATION WARNING [slash-div]: Using / for division outside of calc() is deprecated and will be removed in Dart Sass 2.0.0.
DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.
DEPRECATION WARNING [color-functions]: darken() is deprecated. Suggestions:
```

Sass 팀이 `@import`를 더 이상 쓰지 않기로 했다(deprecated). Dart Sass 1.80.0(2024년 10월)부터 경고가 나오고, 실제로 없애는 건 3.0.0에서다. 대신 `@use`와 `@forward`를 쓴다.

경고만 나오는 동안은 미뤄도 됐다. 그런데 2026년 12월 16일에 Sass 2.0.0이 나오면서 경고에 적힌 것 중 일부가 실제로 없어졌다.

## 한눈에 보기

| 바뀌는 것 | Sass 2.0에서 |
|---|---|
| `/` 나눗셈 | 없어짐. 계산 안 된 채 CSS로 나간다 |
| `darken()` 같은 색 함수 | 없어짐. 함수 이름이 그대로 CSS로 나간다 |
| `@import` | 경고만 나온다. 3.0.0에서 없어질 예정 |

셋 다 공식 마이그레이션 도구로 바꿀 수 있다.

## Sass 2.0으로 올리면 생기는 일

이런 예전 방식 코드로 확인했다.

```scss
// style.scss
@import 'abstracts/variables';
@import 'abstracts/mixins';
@import 'components/button';
@import 'components/card';

// components/_button.scss
.btn {
  padding: $gutter / 2 $gutter;
  background: $primary;
  &:hover { background: darken($primary, 10%); }
}
```

Sass 1.99.0과 2.2.0에서 각각 컴파일했다. 2.2.0은 경고만 내고 오류 없이 끝난다. 그런데 결과 CSS가 다르다.

```text
/* Sass 1.99.0 */
.btn {
  padding: 12px 24px;
}
.btn:hover {
  background: rgb(18.5714285714, 76.1428571429, 202.4285714286);
}

/* Sass 2.2.0 */
.btn {
  padding: 24px / 2 24px;
}
.btn:hover {
  background: darken(#2563eb, 10%);
}
```

`24px / 2`와 `darken()`은 브라우저가 모르는 값이라 그 줄이 통째로 무시된다. 크롬에서 확인해 보니 hover 배경색도, 여백도 적용되지 않았다. 빌드는 성공했으니 화면을 보기 전까지는 모른다. `package.json`에 `"sass": "^1.x"`처럼 적혀 있으면 2.0으로 저절로 올라가지는 않는다. 새로 설치하거나 버전을 올릴 때 조심해야 한다.

## 자동 변환 도구로 바꾸기

Sass가 공식으로 만든 `sass-migrator`가 있다. 바꿀 종류마다 명령을 따로 실행한다. 나는 아래 순서로 실행했다.

```bash
npx sass-migrator division --migrate-deps scss/style.scss
npx sass-migrator color --migrate-deps scss/style.scss
npx sass-migrator module --migrate-deps scss/style.scss
```

`scss/style.scss`에는 다른 파일들을 불러오는 맨 위 파일(진입 파일)을 쓴다. `--migrate-deps`를 붙이면 그 파일이 불러오는 파일까지 따라가며 바꾼다.

> [!WARNING]
> 도구가 파일을 바로 덮어쓴다. 실행하기 전에 커밋하거나 폴더를 복사해 둔다. 명령에 `-n`을 붙이면 파일은 그대로 두고 바뀔 내용만 보여 준다.

### 1. division

`/` 나눗셈을 바꾼다. `math.div()`로 바꾸고, 2로 나누는 것처럼 간단한 경우는 곱셈으로 바꾼다.

```scss
// 전
padding: $gutter / 2 $gutter;
.third { width: $container / 3; }

// 후
padding: $gutter * 0.5 $gutter;
.third { width: math.div($container, 3); }
```

`math.div()`를 쓴 파일 맨 위에는 `@use "sass:math";`가 자동으로 들어간다.

### 2. color

`darken()`, `lighten()` 같은 예전 색 함수를 `color.adjust()`로 바꾼다.

```scss
// 전
&:hover { background: darken($primary, 10%); }

// 후
@use "sass:color";

&:hover { background: color.adjust($primary, $lightness: -10%, $space: hsl); }
```

### 3. module

`@import`를 `@use`로 바꾼다. 이게 가장 크게 바뀐다.

```scss
// style.scss
@use 'abstracts/variables';
@use 'abstracts/mixins';
@use 'components/button';
@use 'components/card';

.inner { max-width: variables.$container; margin: 0 auto; }

// components/_card.scss
@use "../abstracts/mixins";
@use "../abstracts/variables";

.card-list {
  gap: variables.$gutter;
  @include mixins.mobile { .card { width: 100%; } }
}
```

`@import`는 한 번 불러오면 모든 파일에서 변수를 같이 썼다. `@use`는 파일마다 필요한 파일을 직접 불러오고, 변수 앞에 파일 이름을 붙인다(`variables.$gutter`). 어느 파일의 변수인지 바로 보이고, 같은 파일을 여러 번 불러와도 CSS는 한 번만 나온다.

세 단계를 마친 코드는 Sass 2.2.0에서 경고 없이 컴파일됐고, `padding: 12px 24px`처럼 제대로 계산된 값이 나왔다.

## 파일 경로를 `**/*.scss`로 넘길 때

진입 파일 대신 `**/*.scss`로 모든 파일을 한 번에 넘기는 방법도 있다. 그런데 터미널마다 결과가 달랐다.

```bash
npx sass-migrator division **/*.scss
```

| 넘긴 경로 | Git Bash | PowerShell |
|---|---|---|
| `**/*.scss` | 안 바뀜 | 바뀜 |
| `'**/*.scss'` | 바뀜 | 바뀜 |
| `**\*.scss` | 바뀜 | 안 바뀜 |

Git Bash는 명령을 실행하기 전에 `**/*.scss`를 직접 파일 이름으로 바꾸는데, 기본 설정에서는 하위 폴더까지 들어가지 않는다. 그래서 `style.scss` 하나만 넘어가고 `Nothing to migrate!`만 나온다. 따옴표로 감싸면 경로가 그대로 넘어가서 도구가 직접 찾는다. 따옴표로 감싼 방법은 두 터미널에서 모두 됐다. PowerShell은 경로를 건드리지 않고 그대로 넘겨서 따옴표 없이도 된다.

헷갈리면 진입 파일과 `--migrate-deps`를 쓰는 게 터미널에 상관없이 같은 결과가 나온다. Sass 공식 문서도 이 방법을 안내한다.

## 도구가 고치지 않는 것

`width: 100% / 3`은 세 단계를 다 거쳐도 그대로 남았다.

```text
/* Sass 1.99.0 */
width: 100%/3;

/* Sass 2.2.0 */
width: 100% / 3;
```

숫자끼리 쓴 `/`는 Sass 1에서도 나눗셈이 아니라 그대로 출력됐다. 원래부터 동작하지 않던 코드라 도구도 건드리지 않는다. 이런 곳은 `/`로 검색해서 직접 고친다.

```scss
@use "sass:math";

.card { width: math.div(100%, 3); }    // 33.3333333333%
.card { width: calc(100% / 3); }       // 33.3333333333%
.card { width: calc(100% / 3 - 24px); } // calc(33.3333333333% - 24px)
```

`calc()` 안의 `/`는 Sass 2.0에서도 나눗셈이다. 숫자끼리면 Sass가 미리 계산해 주고, 단위가 섞이면 `calc()`로 남긴다. `font: 16px / 1.5 sans-serif`처럼 원래 `/`로 구분하는 CSS 값은 고칠 필요가 없다.

## 변수 앞에 파일 이름 붙이기가 번거로우면

변수와 믹스인 파일이 여러 개라면 `_index.scss`에 `@forward`로 모아 두고 한 번에 불러온다. `as *`를 붙이면 앞에 이름을 붙이지 않아도 된다.

```scss
// abstracts/_index.scss
@forward "variables";
@forward "mixins";

// components/_button.scss
@use "../abstracts" as *;

.btn {
  padding: $gutter;
  @include mobile { padding: 0; }
}
```

폴더 이름만 쓰면 그 안의 `_index.scss`를 불러온다. 편하지만 `as *`를 쓰면 다시 어느 파일의 변수인지 안 보이게 된다. 변수가 적은 프로젝트에서만 쓰는 게 낫다.

> [!INFO]
> 이 글의 결과는 예제 프로젝트를 만들어 Sass 1.99.0, 2.2.0과 sass-migrator 2.7.0으로 직접 실행해 확인했다(Windows, Git Bash·PowerShell). 자세한 변경 내용은 [Sass 공식 문서](https://sass-lang.com/documentation/breaking-changes/import/)와 [Dart Sass 변경 기록](https://github.com/sass/dart-sass/blob/main/CHANGELOG.md)에 있다.
