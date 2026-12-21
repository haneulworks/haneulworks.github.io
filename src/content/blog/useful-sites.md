---
title: '퍼블리싱할 때 자주 쓰는 사이트 모음'
description: '이미지 압축, 누끼, 폰트 변환, 파비콘, 이미지맵, 브라우저 지원 확인까지. 즐겨찾기에 쌓아 둔 사이트를 하나씩 다시 열어 보고, 없어졌거나 더 나은 곳이 있으면 바꿔서 상황별로 정리했다.'
pubDate: '2026-12-21'
category: 'cheatsheet/sites'
level: 'basic'
tags: ['사이트 모음', '퍼블리싱', '이미지', '폰트', '접근성']
draft: false
---

누끼를 따려고 즐겨찾기에 있던 remove.bg를 눌렀더니 Canva가 열렸다. 2026년 12월 1일에 서비스 대부분이 Canva로 옮겨 갔다고 한다. 내친김에 모아 둔 사이트를 전부 다시 열어 봤다. 없어진 곳은 빼고, 더 나은 곳이 있으면 바꾸고, 자주 쓸 만한 곳을 더했다.

## 이미지

| 이럴 때 | 사이트 |
|---|---|
| 용량 줄이기, WebP·AVIF로 변환 | [Squoosh](https://squoosh.app/) |
| 누끼 따기 | [Canva 배경 제거](https://www.canva.com/ko_kr/features/background-remover/) |
| 설치 없이 PSD 열고 수정 | [Photopea](https://www.photopea.com/) |
| 무료 사진 찾기 | [Unsplash](https://unsplash.com/), [Pexels](https://www.pexels.com/ko-kr/) |
| 화면 캡처하고 바로 편집 | [픽픽](https://picpick.app/ko/) (설치) |
| 동영상 용량 줄이기 | [비디오프레소](https://videopresso.co.kr/), [HandBrake](https://handbrake.fr/) (설치) |

Squoosh는 원본과 압축한 결과를 반씩 나눠 보여 준다. 화질이 어디까지 버티는지 눈으로 보면서 줄일 수 있다.

## 아이콘과 SVG

| 이럴 때 | 사이트 |
|---|---|
| 선 굵기가 같은 아이콘 세트 | [Lucide](https://lucide.dev/) |
| 구글 머티리얼 아이콘 | [Google Fonts Icons](https://fonts.google.com/icons) |
| 아이콘 하나만 급하게 찾기 | [SVG Repo](https://www.svgrepo.com/) |
| SVG 코드에서 군더더기 빼기 | [SVGOMG](https://jakearchibald.github.io/svgomg/) |
| `img`로 넣은 검은색 SVG 색 바꾸기 | [CSS filter generator](https://codepen.io/sosuke/pen/Pjoqqp) |

디자인 툴에서 내보낸 SVG는 편집기 정보가 잔뜩 붙어 있다. HTML에 넣기 전에 SVGOMG에 한 번 통과시키면 코드가 짧아진다. 색을 자주 바꿔야 하는 아이콘이라면 `filter`보다 `mask-image`가 다루기 쉽다.

<a class="link-card" href="/blog/svg-icon-mask/">
  <span class="link-card-label">개발 › HTML·CSS</span>
  <strong class="link-card-title">SVG 아이콘 색상 변경 구현</strong>
  <span class="link-card-desc">SVG 파일 하나로 아이콘 색을 바꾸는 방법과 색 고르기 도구</span>
</a>

## 폰트

| 이럴 때 | 사이트 |
|---|---|
| 무료 한글 폰트 찾기 | [눈누](https://noonnu.cc/) |
| `woff2`로 변환하고 CSS 받기 | [Transfonter](https://transfonter.org/) |

변환 사이트에서 받은 CSS는 폰트 경로가 내 폴더 구조와 다르다. 옮겨 적을 때 `url()` 경로를 꼭 고친다. 무료 폰트라도 웹폰트 변환이나 수정을 막아 둔 경우가 있으니 라이선스를 먼저 본다.

## CSS 만들기

| 이럴 때 | 사이트 |
|---|---|
| 점선 간격과 길이 조절 | [Dashed Border Generator](https://kovart.github.io/dashed-border-generator/) |
| 움직임 속도 곡선 만들기 | [cubic-bezier](https://cubic-bezier.com/) |
| 이름으로 속도 곡선 고르기 | [Easings](https://easings.net/ko) |
| grid 칸 나누기 | [CSS Grid Generator](https://cssgrid-generator.netlify.app/) |
| 화면 폭에 따라 변하는 글자 크기 | [Utopia](https://utopia.fyi/) |
| SCSS 바로 실행해 보기 | [Sass Playground](https://sass-lang.com/playground/) |

`border: 1px dashed`는 점선 간격을 정할 수 없고 브라우저마다 모양도 조금씩 다르다. Dashed Border Generator는 점선을 SVG 배경 이미지로 만들어 줘서 시안의 간격을 그대로 맞출 수 있다.

## 파비콘

| 이럴 때 | 사이트 |
|---|---|
| 파비콘 한 번에 만들기 | [RealFaviconGenerator](https://realfavicongenerator.net/) |

예전에는 `57x57`부터 `180x180`까지 크기별로 `link`를 열 줄 넘게 넣었다. 지금은 이 정도면 된다.

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png"> <!-- 180x180 -->
```

## 이미지맵

| 이럴 때 | 사이트 |
|---|---|
| 영역을 여러 개 이어서 찍기 | [Online Image Map Editor](https://www.maschek.hu/imagemap/) |
| 간단하게 영역 한두 개 | [Image Map Generator](https://www.image-map.net/) |

이미지를 올리고 영역을 클릭하면 `area` 태그의 `coords` 값을 만들어 준다. 모양은 사각형(`rect`), 다각형(`poly`), 원(`circle`) 중에서 고른다.

`coords`는 픽셀로 고정된 값이라 이미지가 줄어들어도 따라 줄지 않는다. 반응형 페이지라면 이미지 위에 `a` 태그를 `%` 단위로 올리는 쪽이 낫다.

## 코드 비교와 공유

| 이럴 때 | 사이트 |
|---|---|
| 두 코드에서 달라진 곳 찾기 | [Diffchecker](https://www.diffchecker.com/) |
| 색이 들어간 코드를 문서에 붙여넣기 | [Color Scripter](https://colorscripter.com/) |
| 코드를 이미지로 만들기 | [ray.so](https://ray.so/), [Carbon](https://carbon.now.sh/) |
| 정규식 시험해 보기 | [regex101](https://regex101.com/) |
| 글자 수 세기, 텍스트 변환 등 | [웹 도구 모음](https://tool.yeongsby.com/) |

온라인 비교 도구에는 회사 코드나 비밀번호가 든 파일을 붙여넣지 않는다. 그런 파일은 VS Code에서 두 파일을 선택하고 오른쪽 클릭해서 비교한다.

## 오픈 전 확인

| 이럴 때 | 사이트 |
|---|---|
| 이 속성을 써도 되는 브라우저인지 | [Can I use](https://caniuse.com/) |
| 속성 사용법 찾기 | [MDN](https://developer.mozilla.org/ko/) |
| 글자색과 배경색 대비 | [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) |
| 속도와 접근성 점수 | [PageSpeed Insights](https://pagespeed.web.dev/) |
| 여러 기기 화면 한 번에 보기 | [Responsively](https://responsively.app/) (설치) |
| 카카오톡 공유 이미지 새로고침 | [카카오 공유 디버거](https://developers.kakao.com/tool/debugger/sharing) (로그인) |
| 도메인의 IP 주소 확인 | [IP-API](https://ip-api.com/) |

`og:image`를 바꿨는데 카카오톡에 예전 이미지가 계속 나오면 카카오가 저장해 둔 캐시 때문이다. 공유 디버거에서 주소를 넣고 캐시를 초기화한다.

## 디자인 참고

| 이럴 때 | 사이트 |
|---|---|
| 국내 사이트를 업종별로 보기 | [GDWEB](https://www.gdweb.co.kr/sub/list.asp) |
| 해외 수상작 보기 | [Awwwards](https://www.awwwards.com/) |

## 즐겨찾기에서 바꾼 곳

예전에 저장해 둔 사람이 있을 것 같아 따로 적는다. 2026년 12월 21일에 확인한 상태다.

| 예전 사이트 | 바꾼 이유 | 지금 쓰는 곳 |
|---|---|---|
| remove.bg | Canva로 이전 | Canva |
| SassMeister | 접속 안 됨 | Sass Playground |
| favicon-generator.org | 접속 안 됨 | RealFavicon |
| Blisk | 무료 체험 후 유료 | Responsively |
