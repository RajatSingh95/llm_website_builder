# Live Preview

## ADDED Requirements

### Requirement: Sandboxed Code Rendering
The system SHALL render generated code in a sandboxed iframe for security isolation.

#### Scenario: Render template code
- **WHEN** a template is selected or code is generated
- **THEN** system renders the code in an iframe using srcdoc
- **AND** iframe is sandboxed to prevent script access to parent
- **AND** rendered output is visually accurate

#### Scenario: Handle rendering errors
- **WHEN** generated code contains syntax errors
- **THEN** system displays an error message in the preview area
- **AND** preserves the last working version
- **AND** does not crash the main application

### Requirement: Real-time Preview Updates
The system SHALL update the preview in real-time when code generation completes.

#### Scenario: Update preview after modification
- **WHEN** code generation stream completes successfully
- **THEN** system updates iframe with new code within 500ms
- **AND** maintains scroll position where possible

#### Scenario: Progressive updates during streaming
- **WHEN** code is being streamed from LLM
- **THEN** system MAY show progressive preview updates
- **OR** show a "generating" state until complete

### Requirement: Responsive Preview Controls
The system SHALL provide controls to preview at different viewport sizes.

#### Scenario: Switch viewport size
- **WHEN** user clicks desktop/tablet/mobile preview button
- **THEN** preview iframe resizes to match selected viewport
- **AND** selected viewport is visually indicated

#### Scenario: Default viewport
- **WHEN** preview first loads
- **THEN** desktop viewport is selected by default

### Requirement: Preview Loading States
The system SHALL indicate loading and processing states clearly.

#### Scenario: Initial template load
- **WHEN** template is first loading
- **THEN** system shows skeleton or spinner in preview area

#### Scenario: Code generation in progress
- **WHEN** LLM is generating modified code
- **THEN** system shows "Generating..." indicator
- **AND** optionally shows streaming code preview

### Requirement: Code Panel
The system SHALL provide a way to view the raw generated code.

#### Scenario: Toggle code view
- **WHEN** user clicks "View Code" button
- **THEN** system displays the current code in a syntax-highlighted panel
- **AND** user can copy code to clipboard

#### Scenario: Code panel does not block preview
- **WHEN** code panel is open
- **THEN** preview remains visible (split view or overlay)
