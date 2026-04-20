@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun install          # 의존성 설치
bun run dev          # 프론트엔드(5173) + 백엔드(3002) 동시 실행
bun run server       # 백엔드만 실행 (hot reload)
bun run build        # 프로덕션 빌드 (tsc -b && vite build)
bun run lint         # ESLint 검사
```

환경 변수 설정 (선택):
```bash
cp .env.example .env
# ANTHROPIC_API_KEY 또는 GOOGLE_API_KEY 입력
```

## Architecture

**프론트엔드** (Vite + React 19 + TypeScript, `src/`)와 **백엔드** (Bun 서버, `server/`)가 같은 저장소에 공존한다. Vite 개발 서버는 `/api` 요청을 `localhost:3002`으로 프록시한다.

```
src/
├── App.tsx                        # 레이아웃, 상태 조율
├── hooks/useComponentGenerator.ts # 생성 요청 로직
├── components/
│   ├── ComponentCard.tsx          # 카드 UI (탭, 버튼)
│   ├── LivePreview.tsx            # react-live 래퍼
│   └── CodeView.tsx               # 코드 표시 + 복사
server/
└── index.ts                       # AI API 프록시 서버
```

## AI 컴포넌트 생성 규칙

`server/index.ts`의 시스템 프롬프트가 생성 규칙을 정의한다:

- 생성된 코드는 **import 없음**, **TypeScript 없음**, **순수 JavaScript**여야 한다
- React는 전역 변수로 주입되어 있다
- 반드시 마지막에 `render(<Component />)` 호출이 있어야 한다
- 스타일은 **인라인 스타일만** 사용 (외부 CSS 불가)

서버는 응답에서 코드 펜스(```), TypeScript 타입, `render()` 누락을 자동으로 처리한다.

## 멀티 프로바이더 구조

`POST /api/generate`는 `{ prompt, apiKey?, provider }` 형식의 요청을 받는다.

- **Anthropic**: `claude-haiku-4-5-20251001` 모델 사용
- **Google**: `gemini-2.5-flash` 모델 사용

API 키는 `.env` 서버 설정 또는 프론트엔드 UI에서 런타임 입력 중 하나로 제공된다. `GET /api/config`가 어떤 키가 서버에 설정되었는지 알려준다.

## TypeScript 설정

`tsconfig.app.json`은 `noUnusedLocals`, `noUnusedParameters`가 활성화된 엄격 모드를 사용한다. 사용하지 않는 변수/파라미터는 빌드 오류를 일으킨다.
