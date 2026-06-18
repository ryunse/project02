# Design Tokens

`src/tokens/design-tokens.css` — 모든 시각 값의 단일 진실 소스(SSOT).

## 네이밍 규칙

`--<카테고리>-<의미>` 형식:

| 카테고리 | 예시 | 설명 |
|----------|------|------|
| `color` | `--color-primary` | 의미 기반 색상 |
| `spacing` | `--spacing-4` | 간격 단위 |
| `radius` | `--radius-md` | 모서리 반경 |
| `text` | `--text-base` | 폰트 크기 |
| `font` | `--font-bold` | 폰트 굵기·패밀리 |
| `leading` | `--leading-normal` | 줄 높이 |
| `shadow` | `--shadow-md` | 그림자 |
| `breakpoint` | `--breakpoint-md` | 반응형 기준점 |

## 규칙

- **raw 값(hex, px 리터럴, rgb())은 이 파일에만 허용한다.**
- 소스 파일에서는 반드시 `var(--<token>)` 또는 토큰 매핑 Tailwind 클래스를 사용한다.
- 신규 토큰은 `token-guardian`이 추가하고 이 README에 기록한다.
- `token-exempt` 주석 예외 처리 시 반드시 사유를 명시한다.

## 파일 분리

`*.tokens.css` 패턴으로 카테고리별 분리 가능:

```
src/tokens/
├── design-tokens.css   ← 메인 진입점 (@import로 분리 파일 포함)
├── brand.tokens.css    ← 브랜드 색상 (선택)
└── semantic.tokens.css ← 의미 기반 별칭 (선택)
```

분리 파일은 `design-tokens.css` 상단에서 `@import`로 가져온다.
분리 파일도 hook 예외(`*.tokens.css`)에 해당하므로 raw 값 사용 가능.
