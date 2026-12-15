---
title: '자주 쓰는 크롬·윈도우 단축키 모음'
description: '닫은 탭 다시 열기, 캐시 무시 새로고침, 개발자 도구 요소 선택, 화면 캡처, 가상 데스크톱까지. 퍼블리싱하면서 매일 손이 가는 단축키를 상황별 표로 모았다.'
pubDate: '2026-12-15'
category: 'cheatsheet/shortcuts'
level: 'basic'
tags: ['단축키', '크롬', '윈도우', '개발자 도구']
draft: false
---

시안과 작업 화면을 번갈아 보다가 엉뚱한 탭을 닫았다. 방문 기록을 뒤질 필요 없이 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>를 누르면 방금 닫은 탭이 그대로 돌아온다. 이렇게 하루에도 몇 번씩 쓰는 단축키만 크롬, 개발자 도구, 윈도우로 나눠 모았다.

## 크롬

### 탭과 창

| 이럴 때 | 단축키 |
|---|---|
| 새 탭 | <kbd>Ctrl</kbd> + <kbd>T</kbd> |
| 새 창 | <kbd>Ctrl</kbd> + <kbd>N</kbd> |
| 시크릿 창 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd> |
| 탭 닫기 | <kbd>Ctrl</kbd> + <kbd>W</kbd> |
| 닫은 탭 다시 열기 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd> |
| 오른쪽 탭으로 | <kbd>Ctrl</kbd> + <kbd>Tab</kbd> |
| 왼쪽 탭으로 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Tab</kbd> |
| 원하는 순서의 탭으로 | <kbd>Ctrl</kbd> + <kbd>1</kbd> ~ <kbd>Ctrl</kbd> + <kbd>8</kbd> |
| 맨 오른쪽 탭으로 | <kbd>Ctrl</kbd> + <kbd>9</kbd> |

<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>는 여러 번 누르면 닫은 순서를 거슬러 하나씩 열린다. <kbd>Ctrl</kbd> + <kbd>9</kbd>는 아홉 번째 탭이 아니라 탭이 몇 개든 맨 끝 탭으로 간다.

지금 탭을 하나 더 띄우고 싶으면 <kbd>Alt</kbd> + <kbd>D</kbd>로 주소창에 간 다음 <kbd>Alt</kbd> + <kbd>Enter</kbd>를 누른다. 크롬에 탭 복제 단축키가 따로 있는 게 아니라, 주소창에 있는 주소를 새 탭에서 여는 방법이다. 주소창으로 갈 때는 <kbd>Ctrl</kbd> + <kbd>L</kbd>을 써도 된다.

### 페이지

| 이럴 때 | 단축키 |
|---|---|
| 이전 페이지로 | <kbd>Alt</kbd> + <kbd>←</kbd> |
| 캐시 무시하고 새로고침 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>R</kbd> |
| 페이지 소스 보기 | <kbd>Ctrl</kbd> + <kbd>U</kbd> |
| 화면 배율 100%로 | <kbd>Ctrl</kbd> + <kbd>0</kbd> |
| 인터넷 사용 기록 삭제 창 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Delete</kbd> |

CSS를 고쳐 올렸는데 화면이 그대로라면 캐시부터 의심하고 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>R</kbd>을 누른다. 시안과 크기가 미묘하게 다를 때는 화면 배율이 바뀌어 있는 경우가 있으니 <kbd>Ctrl</kbd> + <kbd>0</kbd>으로 맞추고 다시 본다.

## 개발자 도구

| 이럴 때 | 단축키 |
|---|---|
| 마지막에 쓴 패널로 열기 | <kbd>F12</kbd> |
| 화면에서 요소 골라 검사 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd> |
| 콘솔 열기 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>J</kbd> |
| 모바일 화면으로 보기 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>M</kbd> |
| 명령 메뉴 열기 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> |
| 불러온 파일 전체에서 검색 | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> |

모바일 화면과 명령 메뉴, 전체 검색은 개발자 도구가 열려 있을 때 쓴다. 전체 검색은 이 클래스가 어느 CSS 파일에 있는지 찾을 때 편하다.

Elements 패널에서 요소를 고른 상태라면 아래 키도 쓸 수 있다.

| 이럴 때 | 단축키 |
|---|---|
| 요소 숨기기 | <kbd>H</kbd> |
| HTML 직접 고치기 | <kbd>F2</kbd> |
| 되돌리기 | <kbd>Ctrl</kbd> + <kbd>Z</kbd> |

Styles 패널에서 숫자 값을 클릭하고 방향키를 누르면 값이 바로 바뀐다. 여백을 눈으로 맞출 때 숫자를 매번 지우고 다시 쓰지 않아도 된다.

| 바뀌는 크기 | 단축키 |
|---|---|
| 0.1씩 | <kbd>Alt</kbd> + <kbd>↑</kbd> <kbd>↓</kbd> |
| 1씩 | <kbd>↑</kbd> <kbd>↓</kbd> |
| 10씩 | <kbd>Shift</kbd> + <kbd>↑</kbd> <kbd>↓</kbd> |
| 100씩 | <kbd>Ctrl</kbd> + <kbd>↑</kbd> <kbd>↓</kbd> |

## 윈도우

| 이럴 때 | 단축키 |
|---|---|
| 화면 잠금 | <kbd>Win</kbd> + <kbd>L</kbd> |
| 화면 일부 캡처 | <kbd>Win</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> |
| 창을 왼쪽·오른쪽 절반에 붙이기 | <kbd>Win</kbd> + <kbd>←</kbd> <kbd>→</kbd> |
| 열린 창 사이 이동 | <kbd>Alt</kbd> + <kbd>Tab</kbd> |
| 바탕 화면 보기 | <kbd>Win</kbd> + <kbd>D</kbd> |
| 파일 탐색기 열기 | <kbd>Win</kbd> + <kbd>E</kbd> |
| 복사한 기록 보기 | <kbd>Win</kbd> + <kbd>V</kbd> |
| 이모지·기호 창 열기 | <kbd>Win</kbd> + <kbd>.</kbd> |

캡처한 이미지는 클립보드에 들어가니 메신저나 문서에 <kbd>Ctrl</kbd> + <kbd>V</kbd>로 바로 붙인다. <kbd>Win</kbd> + <kbd>V</kbd>는 처음 한 번 기능을 켜야 한다. 켜 두면 색상 코드와 문구를 여러 개 복사해 두고 골라서 붙일 수 있다.

### 가상 데스크톱

모니터가 하나뿐일 때 작업 화면과 메신저를 나눠 두기 좋다.

| 이럴 때 | 단축키 |
|---|---|
| 새 데스크톱 추가 | <kbd>Ctrl</kbd> + <kbd>Win</kbd> + <kbd>D</kbd> |
| 데스크톱 사이 이동 | <kbd>Ctrl</kbd> + <kbd>Win</kbd> + <kbd>←</kbd> <kbd>→</kbd> |
| 지금 데스크톱 닫기 | <kbd>Ctrl</kbd> + <kbd>Win</kbd> + <kbd>F4</kbd> |
| 전체 보기 | <kbd>Win</kbd> + <kbd>Tab</kbd> |

## 가운뎃점(·) 넣기

메뉴명이나 문구에 들어가는 가운뎃점은 <kbd>Alt</kbd>를 누른 채 숫자 키패드로 <span class="keys"><kbd>0</kbd> <kbd>1</kbd> <kbd>8</kbd> <kbd>3</kbd></span>을 차례로 누른다. <span class="keys"><kbd>1</kbd> <kbd>8</kbd> <kbd>3</kbd></span>만 눌러도 되는 프로그램이 있다. 키보드 위쪽 숫자 줄이 아니라 오른쪽 키패드로 눌러야 한다.

HTML에서는 글자를 그대로 넣어도 되고 `&middot;`로 써도 된다.

> [!INFO]
> 단축키는 [Chrome 단축키](https://support.google.com/chrome/answer/157179?hl=ko), [Chrome 개발자 도구 단축키](https://developer.chrome.com/docs/devtools/shortcuts), [Windows 바로 가기 키](https://support.microsoft.com/ko-kr/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec) 공식 문서와 대조했다. 탭 복제와 가운뎃점은 이 문서에 없는, 직접 써 오던 방법이다.
