# Project Context

## LLM-Powered Template Customization Platform

**Document Version**: 1.0  
**Last Updated**: January 10, 2026  

---

## Purpose

### Primary Goals
Build a web platform that allows users to:
1. **Select from pre-built templates** (Dashboard, Landing Page, Marketplace)
2. **Customize templates via natural language** ("Add dark mode", "Make header sticky")
3. **See changes in real-time** with streaming code generation
4. **Understand context** - LLM recognizes what was changed before
5. **Export working code** ready for production deployment

### Business Value
- **Speed**: Convert template ideas to working apps in minutes, not hours
- **Accessibility**: Non-developers can customize professional templates using plain English
- **Context-Aware**: LLM remembers previous changes and maintains consistency
- **Production-Ready**: Generated code is clean, validated, and ready for deployment
- **Iterative**: Make multiple changes in sequence, building on each modification
- **Educational**: Users learn React patterns by seeing how their requests translate to code

### Use Cases
1. **Rapid Prototyping**: Create functional prototypes in minutes
2. **SaaS Landing Pages**: Generate marketing sites on-demand
3. **Admin Dashboards**: Build internal tools and admin interfaces
4. **E-commerce**: Create marketplace and product listing interfaces
5. **Portfolio Sites**: Personal and agency portfolio pages
6. **Documentation Sites**: Knowledge bases and help centers

### Success Metrics
- Template selection load time: **< 1s**
- LLM response start: **< 2s** (streaming)
- iFrame re-render: **< 500ms**
- 5 complete modifications: **< 2 minutes**
- Zero console errors on production
- Mobile responsive (100% Lighthouse score)

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 18+ | Component-based UI framework |
| **Vite** | 5+ | Build tool, instant startup |
| **TypeScript** | 5+ | Type safety (optional, not required for MVP) |
| **Tailwind CSS** | 3+ | Utility-first CSS framework |
| **Zustand** | 4+ | Lightweight state management |
| **Axios** | 1+ | HTTP client for API calls |
| **ESLint** | 8+ | Code linting and quality |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | 18+ | JavaScript runtime |
| **Express.js** | 4+ | Web framework and routing |
| **OpenAI** | Latest | GPT-4 Turbo API for code generation |
| **Redis** | 6+ | In-memory cache for context storage |
| **dotenv** | 16+ | Environment variable management |
| **Cors** | 2+ | Cross-origin resource sharing |
| **Nodemon** | 3+ | Development auto-reload |

### Database (Optional for MVP)
| Technology | Purpose |
|-----------|---------|
| **PostgreSQL** | Persistent storage of templates, sessions, audit logs |
| **Supabase** | PostgreSQL + Auth + Realtime (easier setup) |

### Development Tools
| Tool | Purpose |
|------|---------|
| **Cursor AI** | Code generation from natural language prompts |
| **OpenSpec** | API specification and documentation |
| **Git/GitHub** | Version control |
| **Postman** | API testing and debugging |
| **Chrome DevTools** | Frontend debugging and performance profiling |

### Deployment
| Service | Purpose |
|---------|---------|
| **Vercel** | Frontend hosting (Next.js/React optimized) |
| **Render/Railway** | Backend hosting (Node.js optimized) |
| **GitHub** | Source code repository |

### External Services
| Service | Purpose | Cost |
|---------|---------|------|
| **OpenAI API** | GPT-4 Turbo for code generation | ~$0.01-0.10 per request |
| **Redis Cloud** | Managed Redis instance | Free tier or ~$15/month |

---

## Project Conventions

### Code Style

#### JavaScript/React Conventions
```javascript
// File naming
- Components: PascalCase (TemplateSelector.jsx)
- Hooks: camelCase (useTemplateStore.js)
- Utilities: camelCase (apiClient.js)
- Services: camelCase (contextManager.js)

// Component structure
const ComponentName = ({ prop1, prop2 }) => {
  const [state, setState] = useState(null);
  
  useEffect(() => {
    // side effects
  }, [dependencies]);

  const handleEvent = () => {
    // handler logic
  };

  return (
    <div className="flex flex-col">
      {/* JSX */}
    </div>
  );
};

export default ComponentName;

// Imports order
1. External libraries (react, axios)
2. Internal components (./components)
3. Hooks (./hooks)
4. Services (./services)
5. Styles (./styles)

// Props destructuring
const Component = ({ required, optional = "default" }) => {};

// Conditional rendering
condition ? <Component /> : null
condition && <Component />

// Lists rendering
items.map((item) => <Item key={item.id} {...item} />)
```

#### Backend/Express Conventions
```javascript
// File structure
backend/
├── server.js           // Main entry
├── routes/
│   ├── templates.js
│   └── modify.js
├── services/
│   ├── llmService.js
│   └── contextManager.js
├── middleware/
│   └── errorHandler.js
└── utils/
    └── logger.js

// Async/await error handling
async (req, res) => {
  try {
    const result = await someAsyncOperation();
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
}

// Route naming
GET    /api/templates        // List all
GET    /api/templates/:id    // Get one
POST   /api/stream-modify    // Create with streaming
POST   /api/validate-code    // Action
DELETE /api/templates/:id    // Delete
```

#### CSS/Tailwind Conventions
```html
<!-- Class ordering (Tailwind) -->
<div class="
  flex flex-col gap-4           <!-- Layout -->
  w-full h-screen               <!-- Sizing -->
  bg-white border border-gray   <!-- Background/Border -->
  rounded-lg shadow-md          <!-- Decoration -->
  p-4                           <!-- Spacing -->
  hover:shadow-lg transition    <!-- States -->
">

<!-- Responsive classes (mobile-first) -->
<div class="w-full md:w-1/2 lg:w-1/3">

<!-- Prefer Tailwind utility classes over custom CSS -->
<!-- NO: <style>.custom { color: blue; }</style> -->
<!-- YES: <div className="text-blue-500"> -->
```

### Naming Conventions

| Type | Convention | Examples |
|------|-----------|----------|
| **Components** | PascalCase | `TemplateSelector`, `LivePreview`, `ModificationChat` |
| **Hooks** | `use` prefix + camelCase | `useTemplateStore`, `useStreamingResponse` |
| **Functions** | camelCase | `fetchTemplates()`, `buildPrompt()`, `generateCode()` |
| **Constants** | UPPER_SNAKE_CASE | `MAX_CONTEXT_TOKENS`, `API_BASE_URL` |
| **CSS Classes** | kebab-case | `template-selector`, `live-preview`, `chat-input` |
| **State Variables** | camelCase | `currentTemplate`, `modificationHistory`, `isStreaming` |
| **API Endpoints** | lowercase, kebab-case paths | `/api/stream-modify`, `/api/templates` |
| **Database Keys** | lowercase, colon-separated | `template:sessionId:code`, `ratelimit:userId:endpoint` |

---

## Architecture Patterns

### Frontend Architecture

#### Component-Based Architecture
- **Functional components** with hooks (React 18 standard)
- **Zustand for state management** (no Redux boilerplate)
- **Custom hooks** for reusable logic
- **Separation of concerns**: UI components vs. business logic

#### State Management Pattern
```javascript
// Zustand store structure
const useTemplateStore = create((set) => ({
  // State
  currentTemplate: null,
  modificationHistory: [],
  ui: { isStreaming: false },
  
  // Actions
  setCurrentTemplate: (template) => set({ currentTemplate: template }),
  addModification: (input, code) => set((state) => ({
    modificationHistory: [...state.modificationHistory, { input, code }]
  })),
}));

// Usage in components
const { currentTemplate, setCurrentTemplate } = useTemplateStore();
```

#### Data Flow Pattern
```
User Action
    ↓
Event Handler
    ↓
API Call (apiClient)
    ↓
Backend Processing
    ↓
Store Update (Zustand)
    ↓
Component Re-render
    ↓
UI Update
```

### Backend Architecture

#### Layered Architecture
```
Routes Layer (Express)
    ↓
Service Layer (LLMService, ContextManager)
    ↓
Data Layer (Redis, PostgreSQL)
    ↓
External Services (OpenAI)
```

#### Async/Streaming Pattern
- **Server-Sent Events (SSE)** for real-time streaming
- **Streaming generators** for progressive response
- **Non-blocking I/O** for high concurrency

#### Error Handling Pattern
```javascript
// Centralized error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message,
    code: err.code
  });
});
```

### Data Architecture

#### In-Memory State (MVP)
```javascript
// Session-based state in Redis
{
  "template:sessionId:code": "full React component code",
  "template:sessionId:history": [
    { userInput, code, timestamp },
    { userInput, code, timestamp }
  ]
}
```

#### API Response Format
```javascript
// Success
{ success: true, data: {...}, timestamp: 1705048800000 }

// Error
{ success: false, message: "error description", code: "ERROR_CODE" }

// Streaming (SSE)
data: {"type":"code_chunk","content":"const ["}
data: {"type":"code_chunk","content":"darkMode,"}
data: {"type":"complete","success":true}
```

### Design Patterns Used

| Pattern | Usage |
|---------|-------|
| **Component Pattern** | Reusable React UI components |
| **Hooks Pattern** | Encapsulate component logic |
| **Context Pattern** | Pass props through component tree (via Zustand) |
| **Service Pattern** | Business logic separation |
| **Factory Pattern** | Template creation and instantiation |
| **Observer Pattern** | State updates and subscriptions (Zustand) |
| **Singleton Pattern** | apiClient, stores |
| **Middleware Pattern** | Express request processing |
| **Generator Pattern** | Streaming responses |

---

## Testing Strategy

### Testing Pyramid

```
          △
         /|\
        / | \
       /  |  \  E2E Tests (5%)
      /   |   \
     /____|____\
    /     |     \
   /      |      \ Integration Tests (15%)
  /       |       \
 /________|________\
/         |         \
/         |         \ Unit Tests (80%)
/__________|_________\
```

### Unit Tests

**What to test:**
- Utility functions (token counting, code validation)
- Zustand store actions
- Redux-like logic

**Tools:**
- Jest
- React Testing Library (for hooks)

**Example:**
```javascript
describe('useTemplateStore', () => {
  it('should add modification to history', () => {
    const { result } = renderHook(() => useTemplateStore());
    act(() => {
      result.current.addModification('Add dark mode', 'const [...]');
    });
    expect(result.current.modificationHistory).toHaveLength(1);
  });
});
```

### Integration Tests

**What to test:**
- API endpoint workflows
- Frontend-Backend integration
- Context manager with Redis
- LLM service with OpenAI

**Tools:**
- Supertest (API testing)
- Jest

**Example:**
```javascript
describe('POST /api/stream-modify', () => {
  it('should stream code generation', async () => {
    const response = await request(app)
      .post('/api/stream-modify')
      .send({
        templateId: 'dashboard',
        userInput: 'Add dark mode',
        currentCode: '...'
      });
    
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toContain('text/event-stream');
  });
});
```

### E2E Tests

**What to test:**
- Complete user workflows
- Cross-browser compatibility
- Performance metrics
- Mobile responsiveness

**Tools:**
- Cypress
- Playwright

**Example:**
```javascript
describe('Template Customization Flow', () => {
  it('should select template and add modification', () => {
    cy.visit('/');
    cy.contains('Analytics Dashboard').click();
    cy.get('input[placeholder*="Describe"]').type('Add dark mode');
    cy.get('button:contains("Send")').click();
    cy.contains('const [darkMode').should('be.visible');
  });
});
```

### Manual Testing Checklist

**Functionality:**
- [ ] Select template → preview renders
- [ ] Type modification → streaming starts < 2s
- [ ] Code appears progressively
- [ ] iFrame updates on complete
- [ ] Error messages show clearly

**Performance:**
- [ ] Template load < 1s
- [ ] Response start < 2s
- [ ] Re-render < 500ms
- [ ] No memory leaks
- [ ] 60fps smooth animations

**Browser Compatibility:**
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile iOS Safari
- [ ] Mobile Chrome

### Testing Tools Setup

```bash
# Frontend testing
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
npm install --save-dev cypress

# Backend testing
npm install --save-dev jest supertest

# Configuration (jest.config.js)
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  collectCoverageFrom: ['src/**/*.{js,jsx}'],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  }
};
```

---

## Git Workflow

### Branching Strategy (Git Flow)

```
main (production)
  ↑
  │ (release branches)
  │ release/v1.0
  ↑
develop (staging)
  ↑
  │ (feature branches)
  ├─ feature/template-selector
  ├─ feature/streaming-response
  ├─ feature/live-preview
  └─ feature/context-manager
  
  ├─ (bugfix branches)
  └─ bugfix/streaming-timeout
```

### Branch Naming Conventions

```
feature/short-description
bugfix/issue-description
hotfix/critical-issue
release/v1.0.0
chore/dependency-update
docs/architecture-guide
```

### Commit Message Format

```
type(scope): subject

body

footer

// Type: feat, fix, docs, style, refactor, test, chore
// Scope: component name, service name, or area
// Subject: imperative, present tense, lowercase

Examples:
feat(template-selector): add template list fetching
fix(live-preview): resolve iframe sandboxing issue
docs(architecture): update system design diagram
test(streaming): add SSE event parsing tests
chore(deps): update openai package to latest
```

### Pull Request Process

1. **Create feature branch**: `git checkout -b feature/description`
2. **Make changes**: Commit with proper messages
3. **Push branch**: `git push origin feature/description`
4. **Open PR**: Include description, linked issues, testing steps
5. **Review**: Get at least 1 approval (2 for main branch)
6. **Test**: Run full test suite before merge
7. **Merge**: Squash commits for clean history
8. **Delete branch**: Clean up after merge

### Commit Frequency

- **Small, logical commits**: One feature per commit
- **Frequency**: Every 30-60 minutes of work
- **Never**: Commit broken code, env secrets, or node_modules

---

## Domain Context

### Template Customization Domain

#### Key Concepts
1. **Template**: Pre-built React component with specific structure (Dashboard, Landing Page, Portfolio, Admin Panel, etc.)
2. **Modification**: User request to change template via natural language ("Add dark mode", "Make it mobile responsive")
3. **Context**: Previous modifications and current state maintained across session
4. **Session**: User's customization session with one template
5. **Export**: Final production-ready code that user can download/deploy

#### Starter Template Categories
| Category | Examples |
|----------|----------|
| **Landing Pages** | Hero + features, pricing page, waitlist/signup |
| **Dashboards** | Analytics, admin panel, user settings |
| **E-commerce** | Product grid, cart, checkout flow |
| **Content** | Blog layout, documentation, portfolio |
| **Forms** | Multi-step forms, surveys, contact pages |

#### Modification Types
- **Component addition**: "Add a pricing table", "Include a testimonials section"
- **Component modification**: "Make hero section taller", "Add more columns to the grid"
- **Styling changes**: "Change colors to blue", "Use a dark theme", "Make it more minimal"
- **Layout changes**: "Stack sections vertically on mobile", "Add a sidebar"
- **Content changes**: "Update hero headline", "Change the CTA button text"
- **Functionality**: "Add form validation", "Make the navbar sticky"

#### Context Understanding
The LLM must track:
- What was already changed (to avoid conflicts)
- Current component state and structure
- Previous naming conventions used
- Existing styling patterns (colors, spacing, typography)
- Component relationships and hierarchy
- User's stated preferences across modifications

### Industry-Specific Extensions

The platform supports vertical-specific template packs that can be added as needed:

| Vertical | Example Templates |
|----------|-------------------|
| **SaaS** | Pricing pages, feature comparisons, onboarding flows |
| **E-commerce** | Product grids, checkout flows, inventory dashboards |
| **Healthcare** | Patient portals, appointment scheduling, health dashboards |
| **Education** | Course catalogs, student dashboards, learning management |
| **Finance** | Portfolio trackers, transaction history, analytics dashboards |
| **Real Estate** | Property listings, comparison tools, agent dashboards |

Each vertical pack includes:
- Pre-built templates with industry conventions
- Domain-specific component libraries
- Sample data generators for realistic previews

---

## Important Constraints

### Technical Constraints

| Constraint | Impact | Mitigation |
|-----------|--------|-----------|
| **iFrame Sandboxing** | Can't access parent state directly | Use postMessage API for communication |
| **CORS** | Frontend & backend must share origin or enable CORS | Configure Express CORS middleware |
| **Token Limits** | GPT-4 has context window limit | Implement context summarization, keep history small |
| **Streaming Latency** | First token takes ~1-2s | Acceptable for UX, show "thinking..." indicator |
| **Redis Memory** | In-memory storage limited | Implement history truncation, TTL expiry |
| **Browser Compatibility** | Must support modern browsers | Use ES6+, Tailwind (includes fallbacks) |

### Business Constraints

| Constraint | Impact | Solution |
|-----------|--------|----------|
| **API Costs** | OpenAI costs money (~$0.01-0.10 per request) | Monitor usage, implement rate limiting |
| **Deployment Timeline** | Need MVP in 4 weeks | Focus on core features only, defer nice-to-haves |
| **User Scale** | Handle 100+ concurrent users | Serverless architecture, Redis for scaling |
| **Data Privacy** | Generated code might contain sensitive logic | Clear ToS, option to not store modifications |

### Security Constraints

| Constraint | Implementation |
|-----------|--------|
| **Code Injection** | Validate LLM output, no arbitrary exec |
| **XSS Prevention** | Use iFrame sandbox, sanitize inputs |
| **API Key Protection** | Store in environment variables, never in code |
| **Rate Limiting** | Implement per-user/IP limits |
| **Input Validation** | Validate prompt length, SQL injection checks |

### Performance Constraints

| Constraint | Target |
|-----------|--------|
| **Template Load** | < 1 second |
| **Streaming Start** | < 2 seconds from request |
| **iFrame Render** | < 500ms after code complete |
| **Memory per Session** | < 50MB |
| **Concurrent Sessions** | 100+ without degradation |

---

## External Dependencies

### OpenAI API

**Purpose**: Code generation using GPT-4 Turbo

**Configuration**:
```bash
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4-turbo
OPENAI_MAX_TOKENS=2000
```

**Failure Mode**:
- Rate limits: Show "Too many requests, try again"
- API down: Show "Service temporarily unavailable"
- Invalid key: Log error, don't expose key

**Fallback**: Offer basic template without modifications

### Redis

**Purpose**: Session state and context caching

**Configuration**:
```bash
REDIS_URL=redis://localhost:6379
REDIS_TTL=86400  # 24 hours
```

**Failure Mode**:
- Connection lost: Use in-memory fallback (data lost on restart)
- Memory full: Implement eviction policy (LRU)
- Slow response: Cache code locally in frontend

**Fallback**: In-memory JavaScript object (development only)

### PostgreSQL (Optional)

**Purpose**: Persistent storage of templates and audit logs

**Tables**:
- `templates` - Stored templates
- `sessions` - User sessions
- `modifications` - Audit trail
- `users` - User accounts (future)

**Backup & Recovery**: Daily automated backups

### GitHub (Source Control)

**Purpose**: Version control and deployment

**Configuration**:
- Main branch: Production-ready code
- Develop branch: Integration testing
- Feature branches: Individual features

**CI/CD**: GitHub Actions for automated tests on PR

### Vercel & Render (Deployment)

**Vercel** (Frontend):
- Auto-deploy on main branch merge
- Environment variables configured
- Preview deployments for PRs

**Render** (Backend):
- Auto-deploy on main branch merge
- Environment variables configured
- Database migrations on deploy

### Browser APIs Used

| API | Purpose | Fallback |
|-----|---------|----------|
| **Fetch API** | HTTP requests | XMLHttpRequest |
| **Server-Sent Events** | Streaming responses | Polling (slower) |
| **localStorage** | Client-side persistence | SessionStorage |
| **setTimeout/setInterval** | Async operations | Direct execution |
| **Worker API** | Background processing | Main thread (blocks UI) |

---

## Development Workflow

### Daily Development

```bash
# Start development environment
# Terminal 1: Frontend
cd template-customizer
npm install  # First time only
npm run dev  # Starts on :5173

# Terminal 2: Backend
cd backend
npm install  # First time only
npm run dev  # Starts on :3001

# Terminal 3: Optional - Run tests
npm test -- --watch
```

### Making Changes

1. **Create feature branch**: `git checkout -b feature/my-feature`
2. **Make code changes** following conventions
3. **Test locally**: Run full test suite
4. **Commit with message**: `git commit -m "feat(scope): description"`
5. **Push and create PR**: `git push origin feature/my-feature`
6. **Get review**: Share PR with team
7. **Merge**: Squash commits, merge to develop
8. **Deploy**: CI/CD automatically tests and deploys

### Debugging

**Frontend**:
- Chrome DevTools → Console for errors
- React DevTools → Inspect components and state
- Network tab → Monitor API calls and SSE events

**Backend**:
- Console.log() statements
- Terminal output shows request logs
- Postman for API testing

**Database**:
- Redis CLI: `redis-cli`
- PostgreSQL: `psql` CLI

---

## Success Criteria

### MVP Completion (Week 4)
- ✅ Can select template and see preview
- ✅ Can type modification and see streaming response
- ✅ iFrame updates correctly
- ✅ Modification history tracked
- ✅ All performance targets met
- ✅ Deployed to production URLs
- ✅ Works on mobile
- ✅ No console errors

### Code Quality
- ✅ 80%+ test coverage
- ✅ ESLint passes (no warnings)
- ✅ Zero TypeScript errors (if using TS)
- ✅ Lighthouse score > 90
- ✅ No security vulnerabilities

### User Experience
- ✅ Intuitive interface
- ✅ Clear error messages
- ✅ Smooth animations (60fps)
- ✅ Mobile responsive
- ✅ Accessible (WCAG AA)

---

## Document References

See accompanying documentation:
- **template-llm-design.md** - Complete architecture
- **implementation-guide.md** - Step-by-step instructions
- **cursor-prompts.md** - Code generation prompts
- **quick-reference.md** - Quick lookup guide
- **VISUAL_GUIDE.md** - Diagrams and flowcharts

---

**This document defines the project context. Use it as reference during development and updates.**

**Last Updated**: January 10, 2026  
**Next Review**: After Week 2 of implementation
