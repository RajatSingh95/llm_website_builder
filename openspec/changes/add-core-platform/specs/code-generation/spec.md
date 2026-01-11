# Code Generation

## ADDED Requirements

### Requirement: LLM-Powered Code Modification
The system SHALL use an LLM (GPT-4) to generate code modifications based on natural language input.

#### Scenario: Generate code modification
- **WHEN** backend receives a modification request
- **THEN** system constructs prompt with current code and user request
- **AND** sends to OpenAI API
- **AND** streams response back to frontend

#### Scenario: Maintain code structure
- **WHEN** generating modifications
- **THEN** LLM produces complete, valid React component code
- **AND** preserves existing functionality unless explicitly changed
- **AND** follows consistent code style

### Requirement: Streaming Response
The system SHALL stream LLM responses to provide real-time feedback.

#### Scenario: Stream code chunks
- **WHEN** OpenAI returns tokens
- **THEN** system forwards each chunk via SSE immediately
- **AND** frontend receives chunks with minimal latency (<100ms per chunk)

#### Scenario: Handle stream interruption
- **WHEN** stream is interrupted mid-generation
- **THEN** system sends error event to frontend
- **AND** cleans up partial state

### Requirement: Context-Aware Generation
The system SHALL maintain context from previous modifications to ensure consistency.

#### Scenario: Reference previous changes
- **WHEN** generating new modification
- **THEN** system includes recent modification history in prompt
- **AND** LLM maintains consistency with previous changes
- **AND** avoids contradicting earlier modifications

#### Scenario: Context window management
- **WHEN** modification history exceeds context limits
- **THEN** system summarizes or truncates older history
- **AND** prioritizes most recent modifications

### Requirement: Prompt Engineering
The system SHALL use carefully crafted prompts to ensure quality output.

#### Scenario: System prompt
- **WHEN** constructing LLM request
- **THEN** system includes role-defining system prompt
- **AND** specifies output format (complete React component)
- **AND** includes coding style guidelines

#### Scenario: User context
- **WHEN** building prompt
- **THEN** system includes:
  - Current template code
  - Recent modification history
  - User's new request
  - Template type/category context

### Requirement: Code Validation
The system SHALL validate generated code before sending to frontend.

#### Scenario: Validate code structure
- **WHEN** code generation completes
- **THEN** system checks for basic structural validity
- **AND** ensures code is a complete component
- **AND** flags potential issues

#### Scenario: Handle invalid generation
- **WHEN** generated code fails validation
- **THEN** system MAY retry generation
- **OR** return error with explanation

### Requirement: Session Management
The system SHALL manage user sessions to maintain state across requests.

#### Scenario: Create session
- **WHEN** user selects a template
- **THEN** system creates or reuses session identifier
- **AND** stores current code state

#### Scenario: Retrieve session state
- **WHEN** processing modification request
- **THEN** system loads session state from storage
- **AND** includes relevant history in context

### Requirement: Rate Limiting
The system SHALL implement rate limiting to prevent API abuse.

#### Scenario: Rate limit enforcement
- **WHEN** user exceeds request limit
- **THEN** system returns 429 status
- **AND** includes retry-after information
- **AND** frontend displays appropriate message

#### Scenario: Normal usage
- **WHEN** user is within rate limits
- **THEN** requests proceed without delay

### Requirement: API Endpoints
The system SHALL expose RESTful API endpoints for frontend consumption.

#### Scenario: List templates
- **WHEN** GET /api/templates is called
- **THEN** system returns array of available templates with metadata

#### Scenario: Stream modification
- **WHEN** POST /api/stream-modify is called with valid payload
- **THEN** system returns SSE stream of code generation events
- **AND** includes start, chunk, and complete/error events
