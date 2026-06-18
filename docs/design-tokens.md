# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.

## 네이밍 규칙
Figma `/` → CSS `-` 변환. 예: `color/brand/blue` → `--color-brand-brand`

## 색상 (Colors)

> Source: Figma `Y02ynqHuthtrMT7XIrqqdC` node `4030:10356`
> 파일: `src/tokens/colors.css` (프리미티브 + 시맨틱)

### Primitive — Brand Blue

| Figma 변수명 | CSS Property | 값 |
|---|---|---|
| brand/blue | --color-brand-brand | #0046FF |
| brand/blue/100 | --color-brand-100 | #EFF5FF |
| brand/blue/200 | --color-brand-200 | #E5EEFF |
| brand/blue/300 | --color-brand-300 | #CDE0FF |
| brand/blue/400 | --color-brand-400 | #9DC1FF |
| brand/blue/500 | --color-brand-500 | #689EFF |
| brand/blue/600 | --color-brand-600 | #4A86FF |
| brand/blue/700 | --color-brand-700 | #2670FF |
| brand/blue/800 | --color-brand-800 | #005DF9 |
| brand/blue/900 | --color-brand-900 | #0047E7 |

### Primitive — Grey (02 Greyscale)

| Figma 변수명 | CSS Property | 값 |
|---|---|---|
| grey/0 | --color-grey-0 | #FFFFFF |
| grey/100 | --color-grey-100 | #F3F6FB |
| grey/200 | --color-grey-200 | #E7EDF6 |
| grey/300 | --color-grey-300 | #DCE2ED |
| grey/400 | --color-grey-400 | #C7CEDC |
| grey/500 | --color-grey-500 | #8B95A9 |
| grey/550 | --color-grey-550 | #7E889B |
| grey/600 | --color-grey-600 | #576072 |
| grey/700 | --color-grey-700 | #373E4D |
| grey/800 | --color-grey-800 | #242A34 |
| grey/900 | --color-grey-900 | #121315 |

### Primitive — Functional

| Figma 변수명 | CSS Property | 값 |
|---|---|---|
| functional/red | --color-functional-red | #D61111 |
| functional/green | --color-functional-green | #158463 |
| functional/purple-deep | --color-functional-purple-deep | #9336FF |
| functional/green-deep | --color-functional-green-deep | #008479 |
| functional/orange-deep | --color-functional-orange-deep | #FF4512 |
| functional/neutral-gray | --color-functional-neutral-gray | #CECECE |
| functional/gauge-blue | --color-functional-gauge-blue | #368DED |
| functional/gauge-teal | --color-functional-gauge-teal | #37D8D0 |
| functional/gauge-purple | --color-functional-gauge-purple | #8166D2 |

### Semantic — Primary

| CSS Property | 참조 | 용도 |
|---|---|---|
| --color-primary | var(--color-brand-brand) | 기본 버튼, CTA |
| --color-primary-hover | var(--color-brand-800) | 호버 상태 |
| --color-primary-active | var(--color-brand-900) | 클릭/활성 상태 |
| --color-primary-subtle | var(--color-brand-100) | 배지, 라이트 배경 |
| --color-primary-light | var(--color-brand-200) | 선택 배경 |
| --color-primary-muted | var(--color-brand-400) | 비활성 브랜드 |

### Semantic — Text

| CSS Property | 참조 | 용도 |
|---|---|---|
| --color-text-primary | var(--color-grey-900) | 본문 기본 텍스트 |
| --color-text-secondary | var(--color-grey-600) | 보조 텍스트 |
| --color-text-tertiary | var(--color-grey-500) | 힌트, 설명 |
| --color-text-disabled | var(--color-grey-400) | 비활성 텍스트 |
| --color-text-inverse | var(--color-grey-0) | 다크 배경 위 텍스트 |
| --color-text-brand | var(--color-brand-brand) | 링크, 브랜드 강조 |
| --color-text-error | var(--color-functional-red) | 에러 메시지 |
| --color-text-success | var(--color-functional-green) | 성공 메시지 |

### Semantic — Background

| CSS Property | 참조 | 용도 |
|---|---|---|
| --color-bg-primary | var(--color-grey-0) | 메인 페이지 배경 |
| --color-bg-secondary | var(--color-grey-100) | 카드, 패널 배경 |
| --color-bg-tertiary | var(--color-grey-200) | 입력 필드 배경 |
| --color-bg-dark | var(--color-grey-900) | 다크 섹션 |
| --color-bg-brand | var(--color-brand-brand) | 브랜드 배경 버튼 |
| --color-bg-brand-subtle | var(--color-brand-100) | 브랜드 라이트 배경 |
| --color-bg-error | var(--color-functional-red) | 에러 배경 |
| --color-bg-success | var(--color-functional-green) | 성공 배경 |

### Semantic — Border

| CSS Property | 참조 | 용도 |
|---|---|---|
| --color-border-default | var(--color-grey-300) | 기본 구분선 |
| --color-border-strong | var(--color-grey-400) | 강조 구분선 |
| --color-border-subtle | var(--color-grey-200) | 연한 구분선 |
| --color-border-brand | var(--color-brand-brand) | 선택된 입력 필드 |
| --color-border-error | var(--color-functional-red) | 에러 입력 필드 |

### Semantic — Label / Gauge / Overlay

| CSS Property | 참조 | 용도 |
|---|---|---|
| --color-label-purple | var(--color-functional-purple-deep) | 라벨 배지 |
| --color-label-green | var(--color-functional-green-deep) | 라벨 배지 |
| --color-label-orange | var(--color-functional-orange-deep) | 라벨 배지 |
| --color-label-gray | var(--color-functional-neutral-gray) | 라벨 배지 |
| --color-gauge-blue | var(--color-functional-gauge-blue) | 게이지 차트 |
| --color-gauge-teal | var(--color-functional-gauge-teal) | 게이지 차트 |
| --color-gauge-purple | var(--color-functional-gauge-purple) | 게이지 차트 |
| --color-dim | rgb(0 0 0 / 0.6) | 모달 딤 오버레이 |

---

## Tailwind v4 유틸리티 매핑

`design-tokens.css` `@theme` 블록에서 정의된 Tailwind 유틸리티 클래스:

| 유틸리티 클래스 | CSS Property | 색상 |
|---|---|---|
| bg-primary / text-primary | --color-primary | #0046FF |
| bg-background | --color-background | #FFFFFF |
| text-foreground | --color-foreground | #121315 |
| bg-surface | --color-surface | #F3F6FB |
| border-border | --color-border | #DCE2ED |
| bg-success | --color-success | #158463 |
| bg-error | --color-error | #D61111 |

---

## Claude용 규칙
1. Figma MCP가 hex 색상 반환 → 이 테이블에서 찾아서 `var(--color-*)` 사용
2. Figma가 스페이싱 숫자 반환 → `var(--spacing-*)` 매핑
3. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그

---

## 스페이싱

| Figma 변수명 | CSS Property | 값 |
|---|---|---|
| spacing/1 | --spacing-1 | 0.25rem (4px) |
| spacing/2 | --spacing-2 | 0.5rem (8px) |
| spacing/3 | --spacing-3 | 0.75rem (12px) |
| spacing/4 | --spacing-4 | 1rem (16px) |
| spacing/6 | --spacing-6 | 1.5rem (24px) |
| spacing/8 | --spacing-8 | 2rem (32px) |
| spacing/12 | --spacing-12 | 3rem (48px) |
| spacing/16 | --spacing-16 | 4rem (64px) |
