---
title: 'ChatGPT에서 Claude로 대화 내용 옮기기: 데이터 내보내기'
description: 'ChatGPT 대화 목록은 Claude로 그대로 옮겨지지 않는다. 먼저 데이터 내보내기로 대화를 전부 받아 두기로 했다. 메뉴 위치와 신청 순서, 파일을 기다리는 동안 주의할 점을 캡처와 함께 정리했다.'
pubDate: '2026-12-16'
category: 'ai/cases'
level: 'basic'
tags: ['ChatGPT', 'Claude', '데이터 내보내기']
draft: false
---

ChatGPT를 2년 넘게 썼다. 최근에 Claude를 써 보니 잘 맞아서 이쪽에 정착하기로 했다. 둘 다 구독하기에는 비용이 부담스럽다. 걸리는 건 그동안 쌓인 대화였다. 내 작업 방식과 예전에 물어본 것들이 전부 ChatGPT에 있다.

찾아보니 ChatGPT의 대화 목록을 Claude에 그대로 불러오는 기능은 없다. [Claude 고객센터](https://support.claude.com/en/articles/8114491-get-started-with-claude)에도 다른 AI의 대화 기록은 가져올 수 없다고 적혀 있다. 대신 메모리와 대화 내용을 나눠서 옮기는 방법이 있다. 전체 순서는 이렇게 잡았고, 오늘은 데이터 내보내기 신청까지 했다.

![메모리는 ChatGPT에서 프롬프트로 꺼내 결과 텍스트를 복사한 뒤 Claude 메모리로 가져온다. 대화 내용은 ChatGPT에서 데이터 내보내기를 신청해 최대 7일 뒤 ZIP 파일로 받고, 필요한 것만 골라 Claude 프로젝트에 넣는다.](./images/chatgpt-to-claude-flow.svg)

## 데이터 관리 메뉴 찾기

ChatGPT 설정을 열고 왼쪽 메뉴에서 **데이터 관리**를 누른다. 메뉴가 길어서 아래로 조금 내려야 보인다.

![ChatGPT 설정 왼쪽 메뉴. 데이터 & 프라이버시 묶음의 데이터 관리에 빨간 박스가 표시되어 있다.](./images/chatgpt-export-menu.png)

## 내보내기 신청하기

아래쪽 **데이터 내보내기** 줄에서 **내보내기**를 누르고, 확인 창에서 한 번 더 확인한다.

![데이터 관리 화면의 모든 채팅 삭제 줄과 데이터 내보내기 줄. 내보내기 버튼에 빨간 박스가 표시되어 있다.](./images/chatgpt-export-button.png)

> [!WARNING]
> 바로 윗줄이 모든 채팅을 영구 삭제하는 **전체 삭제** 버튼이다. 지운 대화는 내보내기로도 되살릴 수 없다.

## 메일 확인하기

신청하고 나면 내보내기가 시작됐다는 메일이 온다. 아직 파일이 온 건 아니다. 준비에 며칠 걸릴 수 있고, 다 되면 다시 메일로 알려 준다고 한다.

![OpenAI에서 온 데이터 내보내기 시작 안내 메일. 며칠 정도 걸릴 수 있고 준비되면 이메일로 알려준다는 문장에 빨간 박스가 표시되어 있다.](./images/chatgpt-export-mail.png)

기다리는 동안 알아 둘 점은 [OpenAI 안내](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data)에 나와 있다.

- 파일이 오기까지 최대 7일 걸린다.
- 다운로드 링크는 받은 뒤 24시간이 지나면 만료된다. 며칠 동안은 메일을 자주 확인해야 한다.
- 신청한 계정으로 로그인한 상태여야 받을 수 있다. 파일을 받기 전에 계정을 지우면 안 된다.
- Free, Go, Plus, Pro 요금제에서 된다. Business와 Enterprise에서는 쓸 수 없다.

## 파일을 받으면 할 일

오늘은 신청까지 해 두고 파일을 기다리는 중이다. 파일이 도착하면 아래 작업을 이어서 하고, 실제로 해 본 과정을 정리할 예정이다.

1. 받은 ZIP 파일을 열어 대화가 제대로 들어 있는지 확인한다.
2. 계속 쓸 대화만 골라 주제별로 정리하고 Claude 프로젝트에 넣는다.
3. ChatGPT가 나에 대해 기억하는 내용은 Claude의 [메모리 가져오기](https://claude.com/import-memory)로 옮긴다.

ChatGPT 구독은 이 작업이 다 끝난 뒤에 해지하려고 한다.

메모리는 파일을 기다리지 않아도 돼서 먼저 옮겼다.

<a class="link-card" href="/blog/chatgpt-memory-to-claude/">
  <span class="link-card-label">에이전트 노트 › 실전 기록</span>
  <strong class="link-card-title">ChatGPT에서 Claude로 메모리 옮기기</strong>
  <span class="link-card-desc">Claude가 주는 프롬프트로 ChatGPT 메모리를 꺼내 붙여넣는 순서</span>
</a>
