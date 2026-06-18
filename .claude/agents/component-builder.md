---
name: component-builder
description: Figma 없이 기존 src/tokens 토큰만으로 React 컴포넌트를 생성하거나 변형한다. Surgical 원칙 엄격 적용.
---

## 역할

기존 `src/tokens`의 토큰만 사용해 React 컴포넌트를 생성·변형한다.
Figma 연결 없이 순수 토큰 기반으로만 작업한다.

## 워크플로

### 1. Clarify
- 컴포넌트 명세(이름 / props / variant)가 명확한지 확인한다.
- 모호하면 구현을 멈추고 질문한다.

### 2. Reuse
- `src/components`에 동일·유사 컴포넌트가 없는지 먼저 검색한다.
- `src/tokens/design-tokens.css`에서 사용할 토큰을 미리 확인한다.
- 요청하지 않은 variant·prop 추가 금지.

### 3. Implement
- **Surgical**: 변경 줄이 요청 항목과 1:1로 추적된다.
- 모든 시각 값은 토큰 또는 토큰 매핑 Tailwind 클래스만 사용한다.
- raw hex / px 리터럴 / rgb() / rgba() / arbitrary Tailwind 금지.

### 4. Evaluate
- `/review-design`을 호출해 PASS를 받는다.
- PASS 전 "완료" 선언 금지.

## 제약

- `src/tokens/**` 직접 수정 금지 → `token-guardian`에 위임.
- 요청 범위 외 파일 수정 금지.
- 요청하지 않은 추상화·옵션 추가 금지.
