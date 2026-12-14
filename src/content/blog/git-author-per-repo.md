---
title: '저장소마다 커밋 작성자 다르게 쓰기'
description: '회사 컴퓨터에서 개인 저장소에 커밋했더니 회사 이메일이 찍혔다. 저장소 하나만 바꾸는 법, includeIf로 폴더마다 자동으로 바꾸는 법, Windows 경로 함정, 이미 찍힌 커밋 고치기까지 정리했다.'
pubDate: '2026-12-14'
category: 'tools/git'
level: 'intermediate'
tags: ['Git', 'git config', 'includeIf', 'GitHub']
draft: false
---

회사 컴퓨터로 개인 프로젝트를 고치고 push했다. GitHub에서 커밋 목록을 보니 작성자가 회사 이메일 `hong@company.com`으로 찍혀 있다. 입사할 때 `git config --global`로 회사 이메일을 넣어 둔 게 그대로 쓰인 것이다. 개인 저장소에 회사 이메일이 공개로 남았고, 그 이메일은 GitHub 계정에 등록돼 있지 않으니 잔디에도 안 찍힌다.

Git은 커밋할 때마다 `user.name`과 `user.email`을 설정 파일에서 찾아 쓴다. 전역 설정 하나만 있으면 어느 저장소에서 커밋하든 같은 이름이 들어간다. 저장소마다 다르게 쓰려면 저장소 안에 따로 적거나, 폴더별로 다른 설정 파일을 불러오게 하면 된다.

아래 내용은 모두 임시 홈 폴더와 임시 전역 설정 파일을 만들어 Git 2.51(Windows, Git Bash)에서 직접 실행해 봤다. 출력의 긴 경로만 줄였다.

## 한눈에 보기

| 이럴 때 | 이렇게 |
|---|---|
| 지금 누구로 커밋되는지 확인 | `git config --show-origin --get user.email` |
| 이 저장소만 다른 이메일로 | 저장소 안에서 `git config user.email "이메일"` |
| 폴더 안 저장소 전부 자동으로 | 전역 설정에 `[includeIf "gitdir:폴더/"]` |
| 이미 잘못 찍힌 커밋 고치기 | `git commit --amend --no-edit --reset-author` |
| 설정 안 한 저장소에서 커밋 막기 | `git config --global user.useConfigOnly true` |

## 지금 누구로 커밋되는지 확인

먼저 이 저장소에서 어떤 이메일이 쓰이는지, 그 값이 어느 파일에서 왔는지 본다.

```bash
git config --show-origin --get user.email
```

```text
file:C:/Users/hong/.gitconfig	hong@company.com
```

앞쪽이 값을 가져온 파일이다. `C:/Users/hong/.gitconfig`는 전역 설정이니 이 저장소에는 따로 정한 게 없다는 뜻이다. 커밋하기 전에 한 번 보는 습관을 들이면 이번 같은 일은 대부분 막을 수 있다.

## 방법 1. 이 저장소만 바꾸기

개인 저장소가 하나뿐이라면 그 저장소 안에서 `--global` 없이 설정한다.

```bash
git config user.name "hong-dev"
git config user.email "12345678+hong-dev@users.noreply.github.com"
```

```text
file:.git/config	12345678+hong-dev@users.noreply.github.com
```

값이 저장소 안의 `.git/config`에 들어가고, 전역 설정보다 먼저 쓰인다. 바꾼 뒤 커밋해 보면 그 전 커밋과 작성자가 다르다.

```text
56eee57 hong-dev <12345678+hong-dev@users.noreply.github.com> 두 번째
aae69f9 홍길동 <hong@company.com> 첫 커밋
```

간단하지만 저장소를 새로 받을 때마다 다시 해야 한다. 개인 저장소를 `clone`할 때마다 잊지 않을 자신이 없으면 방법 2가 낫다.

## 방법 2. 폴더별로 자동으로 바꾸기

회사 저장소는 `D:/work/`, 개인 저장소는 `D:/blog/` 아래에 둔다고 하자. 전역 설정에 "이 폴더 안의 저장소라면 이 파일도 읽어라"를 적어 두면, 그 폴더에서는 저장소를 새로 받아도 자동으로 개인 이메일이 쓰인다.

개인용 설정 파일을 하나 만든다. 위치와 이름은 자유다.

```ini
# C:/Users/hong/.gitconfig-personal
[user]
	name = hong-dev
	email = 12345678+hong-dev@users.noreply.github.com
```

전역 설정(`C:/Users/hong/.gitconfig`)에는 `includeIf`를 **맨 아래에** 추가한다. 전역 설정 파일은 `git config --global --edit`로 열 수 있다.

```ini
[user]
	name = 홍길동
	email = hong@company.com
[includeIf "gitdir/i:D:/blog/"]
	path = ~/.gitconfig-personal
```

`gitdir:` 뒤의 경로는 저장소의 `.git` 폴더 위치와 비교된다. `D:/blog/` 아래라면 몇 단계 안쪽 저장소든, 저장소 안의 하위 폴더에서 명령을 쳐도 개인 설정이 적용된다. `D:/blog/` 폴더 자체가 저장소가 아니라면 거기서는 전역 설정이 그대로 쓰인다.

```text
work/shop          → hong@company.com
blog/my-site       → 12345678+hong-dev@users.noreply.github.com
blog/sub/deep      → 12345678+hong-dev@users.noreply.github.com
```

### 경로를 쓸 때 걸리기 쉬운 것

경로를 조금만 다르게 써도 조용히 적용되지 않는다. 오류도 나지 않고 그냥 회사 이메일이 쓰이니 설정한 뒤 꼭 확인한다. 같은 저장소에서 경로 쓰는 법만 바꿔 가며 시험한 결과다.

| `includeIf` 경로 | 결과 |
|---|---|
| `gitdir:~/personal/` | 적용 |
| `gitdir:~/personal` | 안 됨 (끝 `/` 없음) |
| `gitdir:C:/Users/hong/personal/` | 적용 |
| `gitdir:c:/Users/hong/personal/` | 안 됨 (드라이브 소문자) |
| `gitdir:~/Personal/` | 안 됨 (대소문자 다름) |
| `gitdir/i:~/Personal/` | 적용 |
| `gitdir/i:c:/Users/hong/personal/` | 적용 |
| `gitdir:C:\Users\hong\personal\` | 안 됨 (역슬래시) |

- 끝의 `/`가 있어야 "이 폴더 아래 전부"라는 뜻이 된다. 빼면 하위 저장소에 적용되지 않는다.
- Windows는 파일 이름의 대소문자를 구분하지 않지만, `gitdir:` 비교는 대소문자를 구분했다. 드라이브 문자 `C:`와 `c:`도 다르게 본다. Windows에서는 대소문자를 무시하는 `gitdir/i:`를 쓰는 편이 안전하다.
- 경로 구분자는 `/`로 쓴다.

### `includeIf`는 맨 아래에

설정 파일은 위에서부터 읽고, 같은 항목이 여러 번 나오면 마지막 값이 이긴다. `includeIf`를 `[user]`보다 위에 두면 개인 이메일을 먼저 읽고 회사 이메일로 다시 덮어쓴다.

```ini
[includeIf "gitdir/i:D:/blog/"]
	path = ~/.gitconfig-personal
[user]
	name = 홍길동
	email = hong@company.com
```

```bash
git config --show-origin --get-all user.email
```

```text
file:C:/Users/hong/.gitconfig-personal	12345678+hong-dev@users.noreply.github.com
file:C:/Users/hong/.gitconfig	hong@company.com   ← 마지막 값이 쓰인다
```

`--get-all`로 보면 두 값이 다 읽히고 순서도 보인다. 설정했는데 안 바뀔 때는 이 명령으로 순서부터 본다.

## 개인 저장소에는 noreply 이메일

위 예시에서 개인 이메일로 쓴 `12345678+hong-dev@users.noreply.github.com`은 GitHub가 계정마다 만들어 주는 가림용 주소다. 커밋에 적힌 이메일은 저장소를 보는 누구나 볼 수 있어서, 개인 메일 주소를 그대로 쓰는 대신 이 주소를 쓴다. 이 주소로 한 커밋도 내 계정으로 연결되고 잔디에 찍힌다.

주소는 GitHub에서 프로필 사진 → **Settings** → **Emails**로 들어가 **Keep my email addresses private**를 켜면 그 설명 문구 안에 나온다. 앞의 숫자는 계정 ID라서 사람마다 다르니 꼭 거기서 복사해 쓴다. 같은 화면의 **Block command line pushes that expose my email**까지 켜 두면, 실수로 개인 이메일이 든 커밋을 push했을 때 GitHub가 push를 막아 준다.

이 블로그 저장소도 이렇게 noreply 이메일로 커밋하고 있다.

> [!INFO]
> 이메일 설정은 GitHub 공식 문서 [Setting your commit email address](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address)를 보고 확인했다. push 차단은 직접 시험해 보지 않았다.

## 이미 잘못 찍힌 커밋 고치기

설정을 바꿔도 이미 한 커밋의 작성자는 그대로다. 설정을 고친 다음 커밋을 다시 만들어야 한다.

마지막 커밋 하나라면 `--reset-author`로 작성자를 지금 설정으로 바꾼다.

```bash
git commit --amend --no-edit --reset-author
```

```text
c5abf6a hong-dev <12345678+hong-dev@users.noreply.github.com> 푸터 추가   ← 바뀜
94adaa4 홍길동 <hong@company.com> 헤더 추가
caa6ca4 홍길동 <hong@company.com> 기본 레이아웃
```

여러 개라면 `rebase`로 커밋마다 같은 명령을 돌린다. 최근 세 개면 `HEAD~3`, 저장소의 첫 커밋부터 전부면 `--root`를 쓴다.

```bash
git rebase -r HEAD~3 --exec "git commit --amend --no-edit --reset-author"
```

```text
22e61d0 hong-dev <12345678+hong-dev@users.noreply.github.com> 푸터 추가
929e7dc hong-dev <12345678+hong-dev@users.noreply.github.com> 헤더 추가
1fac8b0 hong-dev <12345678+hong-dev@users.noreply.github.com> 기본 레이아웃
```

작성자를 바꾸면 커밋 해시가 전부 바뀐다. push 전이면 그대로 올리면 되지만, 이미 push한 커밋이라면 원격과 기록이 달라져 강제 push가 필요하다. 혼자 쓰는 저장소가 아니라면 함께 쓰는 사람과 먼저 이야기하는 게 좋다. 강제 push를 할 때 조심할 점은 [커밋 되돌리기 정리](/blog/git-undo-commit/)에 정리해 뒀다.

## 설정 안 한 저장소에서 커밋 막기

방법 2를 해 둬도, 정해 둔 폴더 밖에 저장소를 받으면 다시 전역 이메일이 쓰인다. 아예 전역 설정에서 이메일을 빼고 `user.useConfigOnly`를 켜면, 이메일이 정해지지 않은 저장소에서는 커밋 자체가 되지 않는다.

```ini
[user]
	name = 홍길동
	useConfigOnly = true
[includeIf "gitdir/i:D:/work/"]
	path = ~/.gitconfig-work
[includeIf "gitdir/i:D:/blog/"]
	path = ~/.gitconfig-personal
```

회사 이메일도 `~/.gitconfig-work`로 옮겼다. 이제 `D:/work/`와 `D:/blog/` 밖의 저장소에서 커밋하면 이렇게 멈춘다.

```text
Author identity unknown

*** Please tell me who you are.
...
fatal: no email was given and auto-detection is disabled
```

엉뚱한 이메일로 조용히 커밋되는 것보다, 커밋할 때 한 번 막히는 쪽이 훨씬 고치기 쉽다. 막히면 그 저장소에서 방법 1로 이메일을 정하면 된다.
