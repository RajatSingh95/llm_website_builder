# Change: Add Core Platform MVP

## Why

Users need a way to quickly create and customize web applications without deep coding knowledge. Currently, template customization requires manual code editing which is slow and error-prone. An LLM-powered platform can bridge this gap by translating natural language requests into working code modifications.

## What Changes

This proposal introduces the foundational capabilities for the LLM Website Builder:

1. **Template Selection** - Browse and select from starter templates
2. **Live Preview** - Real-time iframe preview of the generated code
3. **Modification Chat** - Natural language interface for requesting changes
4. **Code Generation** - LLM-powered streaming code generation with context awareness

### New Capabilities
- `template-selection`: Template browsing, selection, and loading
- `live-preview`: Sandboxed iframe rendering with hot reload
- `modification-chat`: Chat interface for natural language modifications
- `code-generation`: OpenAI integration with streaming and context management

## Impact

- **Affected specs**: None (greenfield project)
- **Affected code**: Creates new frontend (`/frontend`) and backend (`/backend`) directories
- **New dependencies**: React, Vite, Tailwind, Express, OpenAI SDK, Redis

## Success Criteria

- [ ] User can select a template and see it rendered in preview
- [ ] User can type a modification request and see streaming response
- [ ] Preview updates automatically when code generation completes
- [ ] Context is maintained across multiple modifications
- [ ] All performance targets met (template load <1s, streaming start <2s, re-render <500ms)
