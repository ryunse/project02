이 스킬은 **`component-builder`** 에이전트를 결정적으로 호출한다.

## 용도

Figma 없이 기존 `src/tokens` 토큰만으로 새 React 컴포넌트를 생성하거나 기존 컴포넌트를 변형할 때 사용한다.

## 실행

이 스킬이 호출되면 아래를 수행한다.

1. 사용자 메시지에서 컴포넌트 명세(이름 / props / variant)를 확인한다.
   - 명세가 모호하면 즉시 질문한다. 추측하지 않는다.
2. `component-builder` 에이전트 워크플로를 따른다:
   - **Clarify**: 명세 확정 (이름·props·variant)
   - **Reuse**: `src/components` 검색 후 중복 확인, `src/tokens` 토큰 확인
   - **Implement**: 요청 범위만 구현, 토큰 매핑 Tailwind 클래스만 사용
   - **Evaluate**: `/review-design` 호출 후 PASS 확인
3. 요청하지 않은 variant·추상화 추가 금지.
4. PASS 없이 "완료"를 선언하지 않는다.

## 인자

```
/new-component <컴포넌트 명세>
```

예시:
```
/new-component Button — variant: primary|secondary, size: sm|md|lg
/new-component Card — props: title, description, imageUrl
```
