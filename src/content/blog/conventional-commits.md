---
title: 'Conventional Commits 커밋 메시지 규칙 정리'
description: '커밋 목록이 "수정", "진짜 수정"뿐이면 나중에 찾을 수가 없다. feat, fix 같은 종류를 앞에 붙이는 규칙과 CSS 작업에서 헷갈리는 style 구분, 나만의 종류 추가하기, 규칙에 안 맞는 커밋 막기까지 정리했다.'
pubDate: '2026-12-17'
category: 'tools/git'
level: 'beginner'
tags: ['Git', 'Conventional Commits', '커밋 메시지', 'commitlint']
draft: false
---

오픈한 지 두 달 지난 사이트에서 연락이 왔다. 모바일 메뉴가 언제부터 이상했는지 알려 달라고 한다. 커밋 목록을 열었더니 이렇다.

```text
수정
메뉴 수정
진짜 수정
최종
최종 2
```

내가 쓴 커밋인데도 하나씩 열어 보지 않으면 뭘 했는지 알 수 없다. 메뉴를 새로 만든 건지, 버그를 고친 건지, 들여쓰기만 바꾼 건지도 구분이 안 된다.

Conventional Commits는 커밋 메시지 맨 앞에 작업 종류를 적는 규칙이다. 앞 단어만 훑어도 무슨 작업이었는지 보인다.

```text
c8ed5d7 feat!: 버튼 클래스를 btn에서 button으로 변경
733ba03 feat(main): 배너 슬라이드 추가
0293b8c fix(footer): 360px에서 주소가 잘리는 문제 수정
86cf717 style: 들여쓰기를 탭으로 통일
55442a5 refactor(card): 카드 여백을 CSS 변수로 정리
7e7fa83 docs: README에 폴더 구조 추가
5f85546 fix(header): iOS에서 메뉴 뒤 화면이 스크롤되는 문제 수정
1ecbda3 feat(header): 모바일 메뉴 추가
```

## 기본 형식

```text
종류(범위): 설명
```

`종류`와 `설명`은 꼭 쓰고, `(범위)`는 필요할 때만 쓴다. 콜론 뒤에는 한 칸을 띄운다. 범위에는 `header`, `main`, `card`처럼 작업한 영역을 적는다. 설명은 한국어로 써도 된다.

이유까지 남기고 싶으면 한 줄 띄우고 본문을 쓴다. `-m`을 두 번 쓰면 두 번째가 본문이 된다.

```bash
git commit -m "fix(header): 메뉴 뒤 화면이 스크롤되는 문제 수정" -m "메뉴를 열 때 body에 overflow: hidden을 넣지 않고 있었다"
```

## 종류 고르기

| 종류 | 이럴 때 | 예시 |
|---|---|---|
| `feat` | 새로운 화면이나 기능을 추가 | `feat: 배너 슬라이드 추가` |
| `fix` | 잘못된 것을 고침 | `fix: 360px에서 주소가 잘리는 문제 수정` |
| `refactor` | 결과는 그대로, 코드만 정리 | `refactor: 카드 여백을 CSS 변수로 정리` |
| `style` | 들여쓰기·줄바꿈 같은 코드 서식 | `style: 들여쓰기를 탭으로 통일` |
| `perf` | 속도 개선 | `perf: 메인 이미지를 WebP로 교체` |
| `docs` | 문서만 수정 | `docs: README에 폴더 구조 추가` |
| `build` | 빌드 설정, 패키지 변경 | `build: Swiper 14로 업데이트` |
| `chore` | 위에 안 들어가는 잡일 | `chore: 안 쓰는 설정 파일 정리` |

이 밖에 `test`(테스트), `ci`(자동 배포 설정), `revert`(되돌리기)도 많이 쓴다. 처음에는 `feat`, `fix`, `refactor` 세 개만 구분해도 목록이 훨씬 잘 읽힌다.

## CSS를 고쳤으니 `style`일까

퍼블리셔가 가장 헷갈리는 부분이다. `style`은 화면 스타일이 아니라 **코드 서식**을 뜻한다. 공백, 줄바꿈, 세미콜론처럼 바꿔도 동작이 달라지지 않는 변경에 쓴다.

CSS 파일을 고쳤더라도 화면이 달라졌으면 `style`이 아니다. 파일 종류 말고 무엇이 달라졌는지로 고른다.

| CSS에서 한 일 | 종류 |
|---|---|
| 새 카드 디자인을 추가했다 | `feat` |
| 모바일에서 깨진 정렬을 고쳤다 | `fix` |
| 화면은 그대로 두고 중복 코드를 합쳤다 | `refactor` |
| 들여쓰기와 속성 순서만 맞췄다 | `style` |

속성 순서는 주의한다. `margin`과 `margin-top`처럼 서로 덮어쓰는 속성은 순서가 바뀌면 화면도 달라진다.

애매한 건 시안이 바뀌어서 버튼 색만 바꾼 경우다. 버그도 아니고 새 기능이라기에도 어색하다. 규격에 정해진 답은 없다. 사용자에게 보이는 변화이니 `feat`로 쓰기로 정해 두면 덜 헷갈린다. 팀에서 `design` 같은 종류를 따로 만들어 쓰기도 한다.

## `blog:`처럼 새로운 규칙을 만들어도 될까

지금 이 블로그에 글 올리는 걸 예로 들어 보자. 글을 하나 쓰면 파일을 추가하고 커밋한다. 그런데 위 표에는 딱 맞는 종류가 없다. 새 기능은 아니니 `feat`는 어색하고, `docs`는 README 같은 설명 문서에 쓰는 말이라 블로그 글과는 다르다.

그럼 `blog:`라는 종류를 새로 만들어도 될까? 된다. [공식 규격](https://www.conventionalcommits.org/ko/v1.0.0/)이 뜻을 정해 둔 종류는 `feat`와 `fix`뿐이고, 다른 종류를 쓰는 것도 허용한다. 위 표의 나머지도 널리 쓰는 관례에 가깝다.

이 블로그에 적용하면 이렇게 된다. 글을 올린 커밋과 블로그를 고친 커밋이 바로 구분된다.

```text
blog: Swiper 페이지네이션 모음
blog(weekly): 12월 2주차 주간 이슈
feat: 글 끝에 코드 미리보기 추가
fix: 모바일에서 표가 잘리는 문제 수정
```

새로 만들 때는 두 가지만 지킨다.

- 뜻을 한 줄로 적어 둔다. `blog`는 글을 쓰거나 고칠 때만 쓰고, 블로그 기능을 바꾼 건 `feat`나 `fix`로 쓴다.
- 개수를 늘리지 않는다. 종류가 많아지면 커밋할 때마다 고르느라 시간이 걸리고, 같은 작업에 다른 종류를 붙이게 된다.

## 기존 코드를 깨는 변경은 `!`

공통 버튼 클래스를 `btn`에서 `button`으로 바꾸면 기존 페이지의 버튼이 전부 깨진다. 다른 사람이 알아야 하는 이런 변경에는 콜론 앞에 `!`를 붙이고, 본문에 `BREAKING CHANGE:`로 설명을 남긴다.

```text
feat!: 버튼 클래스를 btn에서 button으로 변경

BREAKING CHANGE: 기존 btn 클래스는 더 이상 스타일이 적용되지 않는다
```

## 종류별로 골라 보기

이제 처음 받은 질문에 답할 수 있다. 헤더 작업만 골라 본다.

```bash
git log --oneline --grep='(header)'
```

```text
5f85546 fix(header): iOS에서 메뉴 뒤 화면이 스크롤되는 문제 수정
1ecbda3 feat(header): 모바일 메뉴 추가
```

버그 수정만 보려면 `fix`로 시작하는 것을 찾는다.

```bash
git log --oneline --grep='^fix[(:!]'
```

```text
0293b8c fix(footer): 360px에서 주소가 잘리는 문제 수정
5f85546 fix(header): iOS에서 메뉴 뒤 화면이 스크롤되는 문제 수정
```

`'^fix'`까지만 쓰면 엉뚱한 커밋이 섞일 수 있다. `--grep`은 본문도 한 줄씩 검사해서, 본문 줄이 `fix`로 시작하는 `feat` 커밋까지 나왔다.

## 규칙에 안 맞는 커밋 막기

규칙은 바쁘면 잊는다. npm을 쓰는 프로젝트라면 commitlint와 husky로 커밋할 때 자동으로 검사할 수 있다.

```bash
npm install -D husky @commitlint/cli @commitlint/config-conventional
npm pkg set scripts.prepare=husky
npm run prepare
```

프로젝트 맨 위 폴더에 `commitlint.config.mjs`를 만든다. 직접 만든 `blog`도 여기에 추가한다.

```js
import conventional from '@commitlint/config-conventional';

const [level, when, types] = conventional.rules['type-enum'];

export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [level, when, [...types, 'blog']],
    'subject-case': [0],
  },
};
```

`subject-case`는 설명의 영어 대소문자를 검사하는 규칙이라 껐다. 켜 두면 `blog: Conventional Commits 정리`처럼 영어 대문자로 시작하는 설명이 막힌다.

마지막으로 `.husky/commit-msg` 파일을 만들고 한 줄을 넣는다.

```bash
npx --no -- commitlint --edit $1
```

이제 `메뉴 수정`이라고만 커밋하면 막힌다.

```text
✖   subject may not be empty [subject-empty]
✖   type may not be empty [type-empty]

✖   found 2 problems, 0 warnings
husky - commit-msg script failed (code 1)
```

`fix:메뉴 수정`처럼 콜론 뒤를 띄우지 않아도 같은 오류가 난다. 종류를 썼는데도 비었다고 나오면 띄어쓰기부터 본다.

> [!INFO]
> 명령과 검사 결과는 임시 저장소를 만들어 Git 2.51(Windows, Git Bash), commitlint 21, husky 9에서 직접 실행했다.

이미 올린 커밋까지 고칠 필요는 없다. 지난 커밋의 메시지를 바꾸면 그 뒤 커밋의 해시가 전부 달라진다. 다음 커밋부터 시작하면 된다. 방금 한 커밋의 메시지만 고치는 방법은 아래 글에 있다.

<a class="link-card" href="/blog/git-undo-commit/">
  <span class="link-card-label">도구 › Git</span>
  <strong class="link-card-title">커밋 되돌리기 정리</strong>
  <span class="link-card-desc">메시지 오타, 빼먹은 파일, 이미 push한 커밋까지 상황별로 되돌리기</span>
</a>
