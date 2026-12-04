---
title: 'SVG 아이콘 색상 변경 구현'
description: 'SVG 파일 하나를 mask-image로 씌우고 background-color로 아이콘 색을 바꾸는 방법. 경로 색·-webkit- 접두사에 대한 오해를 직접 확인해 바로잡고, currentColor와 고대비 모드 대응까지 정리했다.'
pubDate: '2026-12-04'
category: 'dev/html-css'
level: 'intermediate'
tags: ['CSS', 'mask-image', 'SVG', '아이콘', '접근성']
draft: false
---

다운로드 버튼 아이콘을 기본 상태와 hover 상태에서 다른 색으로 보여줘야 했다. 색마다 PNG를 따로 만들면 파일이 계속 늘어난다. SVG 파일 하나를 마스크로 씌우고, 색은 `background-color`로 칠하는 방식으로 해결했다.

## 원래 쓰던 코드

```scss
// scss
.btn-download {
    position: relative; // ··· 버튼 스타일 생략 ···

    // 아이콘
    &::after {
        content: '';
        display: inline-block;
        width: $ico-size-medium; // 24px
        height: $ico-size-medium; // 24px

        // 아이콘 색상
        background-color: $color-primary;

        // 아이콘 SVG를 마스크로 사용
        mask-image: url('./../image/common/icon-file-download.svg');
        mask-repeat: no-repeat;
        mask-size: contain;
        mask-position: center;

        -webkit-mask-image: url('./../image/common/icon-file-download.svg');
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-size: contain;
        -webkit-mask-position: center;
    }

    // hover
    @media (min-width: 1280px) {
        &:hover {
            &::after {
                background-color: color.adjust($color-primary, $lightness: -10%);
            }
        }
    }
}
```

`::after`를 아이콘 크기의 네모로 만들고 `background-color`로 칠한 다음, SVG 모양대로 잘라내는 구조다. 마스크는 이미지의 불투명한 부분만 남기고 나머지를 가린다. 그래서 눈에 보이는 아이콘 색은 SVG가 아니라 `background-color`가 정한다.

## 장점

- SVG 파일 하나로 여러 색을 쓸 수 있다. 색마다 PNG를 따로 만들 필요가 없다.
- 버튼 hover, 활성화 같은 상태별 색 변화를 CSS만으로 처리한다.
- 아이콘 파일 수가 줄어 용량도 아끼고, 프로젝트 전체에서 아이콘을 한 가지 방식으로 관리할 수 있다.

## 원래 메모에서 바로잡은 부분

예전 메모에는 사용 포인트로 아래 두 가지를 적어 뒀다. 테스트 페이지에서 확인해 보니 지금 기준으로는 둘 다 맞지 않았다.

### SVG 경로를 흰색으로 만들 필요는 없다

원래 메모: "SVG 내부 경로 색상은 흰색(`fill="white"`)으로 설정해야 배경색이 제대로 적용된다."

경로 색만 다르게 한 SVG 네 개를 마스크로 씌워 비교했다 (Chrome 158).

| SVG 경로 | 기본 (`mask-mode` 생략) | `mask-mode: luminance` |
|---|---|---|
| `fill="white"` | 보임 | 보임 |
| `fill="black"` | 보임 | 안 보임 |
| `fill="red"` | 보임 | 흐리게 보임 |
| `fill="white" fill-opacity="0.4"` | 흐리게 보임 | 흐리게 보임 |

SVG 파일을 `mask-image`로 쓰면 기본값은 알파(투명도) 모드다. 경로가 무슨 색이든 불투명하면 그대로 보이고, 반투명하면 그만큼 흐려진다. 흰색이어야 하는 경우는 `mask-mode: luminance`로 밝기를 기준으로 잘라낼 때뿐이다. 아이콘 파일은 디자이너가 넘겨준 색 그대로 써도 된다.

### `-webkit-` 접두사는 이제 없어도 된다

원래 메모: "Chrome, Safari에서는 `-webkit-mask-*` 속성도 함께 지정해야 한다."

접두사 없는 `mask-*` 속성은 Chrome·Edge 120(2023년 12월), Safari 15.4, Firefox 53부터 지원한다 ([MDN mask-image](https://developer.mozilla.org/ko/docs/Web/CSS/mask-image) 호환성 표 기준). 그 전 버전의 Chrome까지 대응해야 하는 프로젝트가 아니라면 `-webkit-` 줄은 지워도 된다.

## 보완한 코드

```scss
.btn-download {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: $color-primary; // 아이콘 색은 글자색을 따라간다

    &::after {
        content: '';
        width: $ico-size-medium;
        height: $ico-size-medium;
        background-color: currentColor;
        mask: url('./../image/common/icon-file-download.svg') center / contain no-repeat;
    }

    // 마우스를 쓰는 환경에서만 hover
    @media (hover: hover) {
        &:hover {
            color: color.adjust($color-primary, $lightness: -10%);
        }
    }

    // Windows 고대비 모드
    @media (forced-colors: active) {
        &::after {
            forced-color-adjust: none;
            background-color: ButtonText;
        }
    }
}
```

바꾼 부분은 네 가지다.

1. **`mask` 단축 속성**: `mask-image`, `mask-position`, `mask-size`, `mask-repeat` 네 줄을 `mask` 한 줄로 합쳤다. `-webkit-` 줄도 뺐다.
2. **`currentColor`**: 아이콘 색을 `background-color: currentColor`로 두면 버튼의 `color`를 따라간다. hover 때 `color` 하나만 바꾸면 글자와 아이콘 색이 같이 바뀐다. 아이콘 색을 글자와 다르게 써야 할 때만 `background-color`에 따로 색을 지정한다.
3. **`@media (hover: hover)`**: 원래는 `min-width: 1280px`으로 PC에서만 hover가 걸리게 했다. 화면 폭이 아니라 "마우스로 hover할 수 있는 기기인가"를 묻는 게 의도에 더 맞다. 넓은 태블릿에서 터치 후 hover 색이 남는 문제도 피할 수 있다.
4. **고대비 모드 대응**: 아래 따로 정리했다.

### 고대비 모드에서는 아이콘이 사라진다

Windows 고대비 모드(강제 색상 모드)를 켜면 브라우저가 `background-color`를 시스템 색으로 덮어쓴다. 마스크 아이콘은 배경색 그 자체라서, 배경과 같은 색이 되어 화면에서 사라진다. 크롬 개발자 도구의 `forced-colors: active` 에뮬레이션으로 확인했다.

`forced-color-adjust: none`으로 덮어쓰기를 막고, 시스템 색 키워드(`ButtonText`, 버튼 밖이면 `CanvasText`)로 칠하면 고대비 모드에서도 아이콘이 보인다.

> [!WARNING]
> `::after`로 넣은 아이콘은 스크린리더가 읽지 않는다. 버튼에 "자료 다운로드" 같은 글자가 있으면 괜찮지만, 아이콘만 있는 버튼이라면 `aria-label`로 이름을 붙여야 한다.

## 다른 방법과 비교

| 방법 | 이럴 때 | 장점 | 단점 |
|---|---|---|---|
| `mask-image` + `background-color` | 같은 아이콘을 여러 색으로 쓸 때 | SVG 파일 하나, CSS만으로 색 변경 | 한 가지 색만 칠할 수 있음, 고대비 모드 대응 필요 |
| 인라인 `<svg>` + `fill="currentColor"` | 아이콘이 많지 않고 마크업을 바꿀 수 있을 때 | 부분별로 다른 색 가능, 고대비 모드에서 자동으로 보임 | HTML에 SVG 코드가 들어가 마크업이 길어짐 |
| `<img src="icon.svg">` | 색을 바꿀 일이 없을 때 | 가장 단순 | CSS로 색을 못 바꿈 |

아이콘 하나에 여러 색이 들어가는 경우(일러스트형 아이콘)에는 마스크를 쓸 수 없다. 마스크는 모양만 가져오고 색은 `background-color` 하나로 칠하기 때문이다.

> [!TIP]
> 아이콘 크기 변수(`$ico-size-medium`)와 색상 변수(`$color-primary`)를 함께 쓰면 반복되는 스타일을 한곳에서 관리할 수 있다.

## 직접 해보기

아이콘과 색을 골라 보면서 기본 상태와 hover 상태를 비교할 수 있다. 미리보기 아이콘의 SVG 경로는 일부러 검정으로 만들었다. 경로 색과 상관없이 고른 색으로 칠해진다.

<div class="icon-mask-tool"></div>
