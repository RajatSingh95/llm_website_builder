# Design: Add Core Platform MVP

## Context

Building a greenfield LLM-powered website builder. The platform needs to handle real-time code generation, maintain context across modifications, and provide instant visual feedback. Key constraints are OpenAI API latency (1-2s for first token) and browser security (iframe sandboxing).

## Goals / Non-Goals

**Goals:**
- Fast, responsive user experience with streaming feedback
- Context-aware modifications that build on previous changes
- Clean, production-ready generated code
- Simple architecture suitable for MVP

**Non-Goals:**
- User authentication (defer to v2)
- Persistent storage of projects (session-only for MVP)
- Collaborative editing
- Custom template uploads

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
├─────────────────┬─────────────────┬─────────────────────────┤
│ TemplateSelector│ ModificationChat│     LivePreview         │
│                 │                 │    ┌─────────────┐      │
│  [Templates]    │  [Chat Input]   │    │   iframe    │      │
│                 │  [History]      │    │  (sandbox)  │      │
└────────┬────────┴────────┬────────┴────┴──────┬──────┴──────┘
         │                 │                     │
         │            SSE Stream                 │ postMessage
         ▼                 ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│                       Backend (Express)                      │
├─────────────────┬─────────────────┬─────────────────────────┤
│  Template API   │  Modify API     │   Context Manager       │
│  GET /templates │  POST /stream   │   (Redis/Memory)        │
└─────────────────┴────────┬────────┴─────────────────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  OpenAI API │
                    │  (GPT-4)    │
                    └─────────────┘
```

## Decisions

### 1. Streaming via Server-Sent Events (SSE)
**Decision:** Use SSE for streaming LLM responses instead of WebSockets.

**Rationale:**
- Simpler implementation (HTTP-based, no connection upgrade)
- Built-in browser support via EventSource
- Sufficient for one-way server→client streaming
- Easier to deploy (no WebSocket infrastructure needed)

**Alternatives considered:**
- WebSockets: More complex, bidirectional not needed
- Long polling: Poor UX, higher latency

### 2. Sandboxed iframe for Preview
**Decision:** Render generated code in a sandboxed iframe with srcdoc.

**Rationale:**
- Security: Isolates generated code from main application
- Flexibility: Can render any HTML/CSS/JS without build step
- Live updates: Can update srcdoc without page reload

**Trade-offs:**
- Limited communication (postMessage only)
- No access to parent state/context
- Some CSS isolation challenges

### 3. Zustand for State Management
**Decision:** Use Zustand instead of Redux or Context API.

**Rationale:**
- Minimal boilerplate compared to Redux
- No provider wrapping needed
- Built-in devtools support
- Simple API for this scale of app

### 4. Context Window Strategy
**Decision:** Send last 3 modifications + current code to LLM.

**Rationale:**
- Balances context awareness vs token limits
- Recent changes most relevant for consistency
- Avoids hitting GPT-4 context limits
- Can summarize older history if needed

**Implementation:**
```javascript
const buildContext = (history, currentCode) => ({
  currentCode: currentCode,
  recentModifications: history.slice(-3),
  summary: history.length > 3 ? summarize(history.slice(0, -3)) : null
});
```

### 5. Template Storage (MVP)
**Decision:** Store templates as static files bundled with frontend.

**Rationale:**
- Simplest for MVP
- No database setup required
- Fast loading (bundled with app)
- Easy to add/modify templates

**Future:** Move to database for user-created templates.

## Data Flow

### Modification Request Flow
```
1. User types modification → ModificationChat
2. Frontend builds request → { templateId, userInput, currentCode, history }
3. POST /api/stream-modify → Backend
4. Backend builds prompt → OpenAI
5. OpenAI streams tokens → Backend
6. Backend forwards via SSE → Frontend
7. Frontend accumulates code → State update
8. On complete → Update iframe srcdoc
9. Save to history → Context for next request
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| OpenAI rate limits | Implement request queuing, show clear error messages |
| Generated code breaks iframe | Validate code structure before rendering, error boundary |
| Context window overflow | Truncate/summarize old history, monitor token usage |
| Slow first response | Show "thinking" indicator, consider response caching for common requests |

## API Contracts

### GET /api/templates
```typescript
Response: {
  templates: Array<{
    id: string;
    name: string;
    description: string;
    category: 'landing' | 'dashboard' | 'portfolio' | 'ecommerce' | 'form';
    thumbnail: string;
    code: string;
  }>
}
```

### POST /api/stream-modify
```typescript
Request: {
  sessionId: string;
  templateId: string;
  userInput: string;
  currentCode: string;
}

Response (SSE):
  data: {"type":"start"}
  data: {"type":"chunk","content":"const ["}
  data: {"type":"chunk","content":"darkMode"}
  data: {"type":"complete","code":"full code here","success":true}
  data: {"type":"error","message":"..."}
```

## Open Questions

- [ ] Should we support TypeScript in generated code or stick to JavaScript?
- [ ] How to handle Tailwind class conflicts between template and modifications?
- [ ] Rate limiting strategy per user/session?
