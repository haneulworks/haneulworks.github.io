---
title: '커밋 되돌리기 정리'
description: '커밋 메시지 오타, CSS 파일 빠뜨림, 테스트 코드까지 커밋, 이미 push한 커밋, reset --hard로 날린 작업까지. 퍼블리싱하다 흔히 겪는 다섯 가지 상황을 amend·reset·revert·reflog로 되돌려 봤다.'
pubDate: '2026-12-10'
category: 'tools/git'
level: 'beginner'
tags: ['Git', 'reset', 'revert', 'reflog']
draft: false
---

메인 배너를 고치고 커밋했다. 그런데 커밋 목록을 보니 메시지가 "메인 배노 수정"이다. 고칠 방법은 여러 가지인데, 무엇을 쓸지는 하나만 보면 정해진다. **이미 push했는가.** push 전이면 커밋을 직접 고치고, push한 뒤면 되돌리는 커밋을 새로 하나 만든다.

아래 다섯 가지 상황은 모두 임시 저장소를 만들어 Git 2.51(Windows)에서 직접 실행해 봤다. 출력은 그때 나온 결과에서 필요한 줄만 옮겼다.

## 한눈에 보기

| 이럴 때 | 이렇게 |
|---|---|
| 커밋 메시지에 오타를 냈다 | `git commit --amend -m "새 메시지"` |
| 파일 하나를 빼먹고 커밋했다 | `git add 파일` → `git commit --amend --no-edit` |
| 아직 커밋하면 안 되는 걸 커밋했다 | `git reset --soft HEAD~1` |
| 이미 push했는데 잘못 올렸다 | `git revert 커밋해시` |
| `reset --hard`로 작업을 날렸다 | `git reflog` → `git reset --hard 'HEAD@{1}'` |

## 상황 1. 커밋 메시지에 오타를 냈다

방금 한 커밋 메시지가 "메인 배노 수정"이다. 아직 push 전이다.

```bash
git commit --amend -m "메인 배너 수정"
```

```text
8135eaf 메인 배노 수정   ← 고치기 전
df65b68 메인 배너 수정   ← 고친 뒤
```

메시지만 바꿨는데 해시(`8135eaf` → `df65b68`)도 바뀌었다. Git 입장에서는 아예 다른 커밋이 된 것이다. push 전에는 상관없지만, 이미 push한 커밋에 쓰면 원격과 기록이 어긋난다. 그 경우는 상황 4에서 다룬다.

## 상황 2. CSS 파일 하나를 빼먹었다

배너 마크업과 스타일을 같이 고쳤는데 `index.html`만 커밋됐다. `git status`를 보니 `main.css`가 그대로 남아 있다.

```text
?? main.css
```

빠뜨린 파일을 `add`하고 마지막 커밋에 합친다.

```bash
git add main.css
git commit --amend --no-edit
```

```text
 index.html | 1 +
 main.css   | 1 +
```

`--no-edit`은 메시지를 그대로 두라는 뜻이다. "CSS 추가" 같은 커밋이 하나 더 생기지 않고, 원래 커밋 하나에 두 파일이 같이 들어간다.

## 상황 3. 아직 커밋하면 안 되는 걸 커밋했다

슬라이드를 붙이면서 확인용 `debug.js`까지 같이 커밋해 버렸다. 커밋을 취소하고 다시 정리하고 싶다.

```bash
git reset --soft HEAD~1
```

`HEAD~1`은 "지금 커밋의 바로 전"이다. 커밋만 없던 일이 되고, 수정한 파일은 그대로 남는다. 다만 옵션에 따라 남는 자리가 다르다.

| 옵션 | 수정한 파일은 | 실행 뒤 `git status` |
|---|---|---|
| `--soft` | `git add`까지 된 상태로 남는다 | `A  debug.js` |
| 없음 | `git add` 전 상태로 남는다 | `?? debug.js` |
| `--hard` | **지워진다** | 아무것도 안 나옴 |

`debug.js`만 빼고 다시 커밋하려면 옵션 없이 쓰는 게 편하다. 전부 `add` 전으로 돌아가니 필요한 파일만 골라 다시 `add`하면 된다. `--hard`는 수정한 내용까지 지우니 정말 버릴 때만 쓴다.

## 상황 4. 이미 push했는데 잘못 올렸다

"공지 팝업 추가"를 push했는데 기획에서 이번 배포에서는 빼 달라고 한다. 동료가 이미 pull 받았을 수도 있다. 이럴 때는 커밋을 지우지 않고 **되돌리는 커밋을 새로 만든다.**

```bash
git revert df163b8
git push
```

```text
def9775 Revert "공지 팝업 추가"
df163b8 공지 팝업 추가
c7f4cca 메인 배너 수정
```

"공지 팝업 추가"는 기록에 그대로 있고, 그 변경을 거꾸로 적용한 커밋이 위에 하나 더 생긴다. 기록을 지우지 않으니 평소처럼 `git push`하면 되고, 동료 쪽에서도 pull만 받으면 된다.

merge 커밋을 되돌릴 때는 `-m 1`을 붙인다. 붙이지 않으면 `is a merge but no -m option was given` 오류가 나면서 실행되지 않는다. `1`은 merge를 받은 쪽(보통 `main`)을 기준으로 남기고, 합쳐 들어온 브랜치의 변경만 되돌린다는 뜻이다.

```bash
git revert -m 1 머지커밋해시
```

### 혼자 쓰는 브랜치라면

내 작업 브랜치에서 push한 커밋 메시지를 꼭 고치고 싶을 때가 있다. 상황 1처럼 `amend`한 뒤 push하면 거부된다. 원격에 있는 커밋과 내 커밋이 달라졌기 때문이다. 이때는 강제로 올린다.

```bash
git push --force-with-lease
```

`--force`보다 `--force-with-lease`가 안전하다. 내가 모르는 사이에 누가 push한 커밋이 있으면 거부하기 때문이다. 동료가 먼저 커밋을 올려 둔 상태로 실행해 봤더니 `rejected (stale info)`로 막혔다.

> [!WARNING]
> `git fetch`를 먼저 하면 이 보호가 사라진다. 동료 커밋을 "이미 알고 있는" 상태가 되기 때문이다. 테스트에서 `fetch` 뒤에 `--force-with-lease`를 실행했더니 동료 커밋이 원격에서 지워졌다. 여럿이 같이 쓰는 브랜치(`main`, `develop`)에서는 강제 push 대신 `revert`를 쓴다.

## 상황 5. `reset --hard`로 작업을 날렸다

"FAQ 페이지 퍼블리싱"까지 커밋해 두고, 다른 걸 정리한다며 `git reset --hard HEAD~1`을 했다. `faq.html`이 사라졌다.

다행히 커밋해 둔 작업이라면 되살릴 수 있다. `reflog`에 `HEAD`가 움직인 기록이 남아 있다.

```bash
git reflog
```

```text
def9775 HEAD@{0}: reset: moving to HEAD~1
c64f85f HEAD@{1}: commit: FAQ 페이지 퍼블리싱
def9775 HEAD@{2}: revert: Revert "공지 팝업 추가"
```

`HEAD@{1}`이 `reset` 바로 전, FAQ 커밋을 했던 시점이다. 그리로 돌아가면 `faq.html`도 다시 생긴다.

```bash
git reset --hard 'HEAD@{1}'
```

PowerShell에서는 `HEAD@{1}`을 꼭 따옴표로 감싼다. 따옴표 없이 쓰면 PowerShell이 `{1}` 부분을 먼저 해석해 버려서 `fatal: Needed a single revision` 오류가 난다. Git Bash에서는 따옴표 없이도 됐다.

`reflog`로 살릴 수 있는 건 **한 번이라도 커밋한 내용**뿐이다. 커밋하지 않은 수정을 `reset --hard`로 지웠다면 기록이 없어서 되살릴 수 없다. 반대로 한 번도 `git add`하지 않은 새 파일은 `reset --hard`를 해도 지워지지 않고 남아 있었다.

## 커밋 전이라면

아직 커밋 전이면 더 간단하다. `git status`를 치면 쓸 명령까지 알려 준다.

| 이럴 때 | 이렇게 |
|---|---|
| `git add`만 취소하고 싶다 | `git restore --staged 파일` |
| 수정한 내용을 버리고 싶다 | `git restore 파일` |

`git restore 파일`로 버린 내용은 커밋한 적이 없어서 되살릴 수 없다. 버리기 전에 `git diff`로 한 번 보고 지운다.
