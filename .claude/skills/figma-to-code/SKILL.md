이 스킬은 **`figma-implementer`** 에이전트를 결정적으로 호출한다.

## 용도

Figma 링크 또는 노드 ID를 받아 토큰 기반 React 컴포넌트로 구현할 때 사용한다.

## 실행

이 스킬이 호출되면 아래를 수행한다.

1. 사용자 메시지에서 Figma 링크 또는 노드 ID를 추출한다.
   - 없으면 즉시 요청한다. 추측하지 않는다.
2. `figma-implementer` 에이전트 워크플로를 따른다:
   - **Clarify**: `get_metadata`로 노드 구조 확인
   - **Reuse**: 기존 토큰·컴포넌트 검색, `get_variable_defs`로 Figma 변수 매핑
   - **Implement**: `get_design_context` + `get_screenshot` 기반 구현, 토큰만 사용
   - **Evaluate**: `/review-design` 호출 후 PASS 확인
3. PASS 없이 "완료"를 선언하지 않는다.

## 인자

```
/figma-to-code <Figma URL 또는 노드 ID>
```

예시:
```
/figma-to-code https://www.figma.com/file/xxx/yyy?node-id=1%3A2
/figma-to-code node-id=1:2
```
