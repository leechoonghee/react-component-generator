# server/ AGENTS.md

## Module Context

Backend API proxy server (Bun). Handles AI provider selection (Anthropic, Google), API key resolution (from .env or client), and response normalization. Single entry point: POST /api/generate.

## Tech Stack & Constraints

- Bun runtime (built-in fetch, native TypeScript support).
- Anthropic: claude-haiku-4-5-20251001, max_tokens 4096.
- Google: gemini-2.5-flash, max_tokens 4096.
- CORS enabled for all origins (`*`).
- No external HTTP libraries — use native fetch only.

## Implementation Patterns

### API Route Handling
POST /api/generate:
- Accepts `{ prompt, apiKey?, provider }` (provider defaults to 'anthropic').
- Returns `{ code: string, error?: string }`.
- Extract first text block from either provider's response.

POST /api/config:
- Returns `{ envKeys: { anthropic: boolean, google: boolean } }`.

### Provider Integration
- callAnthropic: Direct fetch to https://api.anthropic.com/v1/messages.
- callGoogle: Direct fetch to generativelanguage.googleapis.com with system_instruction.
- API key resolution: client key > .env key > null (error).

### Response Normalization
- Remove markdown fences (```js/```tsx).
- Remove TypeScript type annotations.
- Ensure render() call exists; append if missing.
- Handle both Anthropic and Google response formats transparently.

## Local Golden Rules

### Do's
- Always validate provider type before calling corresponding function.
- Include response status in error messages for debugging.
- Extract system prompt from SYSTEM_PROMPT constant (single source of truth).
- Test with both providers to catch formatting differences.

### Don'ts
- Don't hardcode API endpoints — use env-based retrieval.
- Don't implement retry logic — let client handle transient failures.
- Don't cache responses — each request is independent.
- Don't modify SYSTEM_PROMPT at runtime; update once at the top.

## Testing Strategy

Manual testing only:
1. Test both providers with valid/invalid API keys.
2. Test fallback to .env keys when client key is missing.
3. Test response cleanup (remove fences, fix render calls).
4. Test error handling for network failures (timeout, 401, 500).
5. Test concurrent requests from multiple clients (no shared state issues).
