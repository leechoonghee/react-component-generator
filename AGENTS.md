# AGENTS.md

## Operational Commands

All commands use Bun (not npm, yarn, pnpm):

```bash
bun install              # Install dependencies
bun run dev             # Start API server (3002) + Vite frontend (5173) concurrently
bun run server          # Backend only with hot reload
bun run build           # Production build: tsc -b && vite build
bun run lint            # Run ESLint
bun run preview         # Preview production build
```

## Golden Rules

### Strict TypeScript Mode
- `noUnusedLocals` and `noUnusedParameters` are enabled. Unused variables cause build failures.
- Delete unused imports/variables immediately. Do not create `_` prefixed variables.

### Component Generation Rules
- Generated components must be **plain JavaScript** (no TypeScript, no imports, no interfaces).
- React is a **global variable** injected at runtime.
- Every component must end with `render(<ComponentName />)` call.
- Styles are **inline only** — no external CSS, no CSS modules.
- Clean up code fences, TypeScript annotations, and missing render() calls automatically in API response.

### Immutable Constraints
- API keys: Never hardcode. Use `.env` or client input only.
- CORS headers: Must allow `*` origin for development.
- Provider switching: Always validate API key availability before request.

### Do's & Don'ts
- **Do** use Anthropic SDK (`claude-haiku-4-5-20251001`) and Google Gemini API directly — no abstraction layers.
- **Don't** add unnecessary helper functions or middleware for single-use logic.
- **Do** handle provider errors with specific error messages (include response status).
- **Don't** implement retries or exponential backoff — let the client handle it.

## Project Context

AI-powered React component generator with real-time preview. Users describe components; the system generates interactive React code and renders it instantly. Supports Anthropic and Google as AI providers.

Tech Stack: React 19, TypeScript, Vite, Bun, react-live

## Standards & References

### Git Commit Messages (한국어)
- Format: `type: description`
- Types: `feat`, `fix`, `style`, `refactor`, `docs`, `chore`
- Example: `feat: 멀티 프로바이더 선택 UI 추가`

### Coding Style
- ESLint enforced (`eslint .` on all changes).
- Default import for React 19 (no namespace).
- Prefer arrow functions, destructuring, const over let.

### Maintenance Policy
If code diverges from these rules, propose updates immediately. Rules decay; staying in sync is your responsibility.

## Context Map

- **[Frontend Routes & Components (src/)](./src/AGENTS.md)** — React components, hooks, UI state, Vite configuration.
- **[Backend API Server (server/)](./server/AGENTS.md)** — AI provider integration, API proxy, request/response handling.
