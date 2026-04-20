# src/ AGENTS.md

## Module Context

Frontend layer: React 19 + TypeScript + Vite. Responsible for prompt input, component rendering via react-live, code display, and provider/API key management. All state flows through App.tsx and useComponentGenerator hook.

## Tech Stack & Constraints

- React 19.2.4 (no legacy Context, hooks-only).
- TypeScript strict mode (noUnusedLocals, noUnusedParameters).
- Vite 8 with @vitejs/plugin-react.
- react-live 4.1.8 for live component rendering.
- No external CSS libraries — inline styles or CSS modules only.
- No Redux, Zustand, or external state managers.

## Implementation Patterns

### Component Structure
- All components are functional; use React hooks exclusively.
- Hooks are imported directly (`useState`, `useEffect` from React).
- Type exports from `src/types/index.ts` (e.g., `Provider` type).

### API Communication
- Fetch to `/api/generate` and `/api/config` via useComponentGenerator hook.
- Always include error boundary handling in components.
- Response parsing: extract code from markdown fences if present.

### Styling
- Inline `style` objects for one-off styles.
- CSS modules or plain CSS files for component-specific static styles.
- No Tailwind, Sass, or utility frameworks — use inline or CSS modules only.

## Local Golden Rules

### Do's
- Always check `envKeys` state before requiring manual API key input.
- Validate prompt non-empty before sending to backend.
- Handle loading state (`isLoading`) to prevent double-submission.

### Don'ts
- Don't use the `as` keyword or any TypeScript casts.
- Don't add CSS-in-JS libraries (styled-components, emotion).
- Don't fetch directly from AI APIs — route through `/api/generate` proxy.
- Don't create context providers for simple state — use local useState.

## Testing Strategy

No formal test framework; manual testing only:
1. Test provider switching (switch between Anthropic/Google).
2. Test manual API key input and .env-based fallback.
3. Test component generation and live preview rendering.
4. Test error messages for invalid/missing API keys.
5. Test responsive layout on mobile and desktop.
