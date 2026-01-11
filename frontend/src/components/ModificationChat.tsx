import { useState, useRef, useEffect } from 'react';
import { useAppStore } from '../stores/useAppStore';
import { streamModify } from '../services/api';

const SUGGESTIONS = [
  'Add a dark mode toggle',
  'Make the header sticky',
  'Add a contact form section',
  'Change the color scheme to blue',
  'Add animations to the buttons',
  'Make it mobile responsive',
];

export function ModificationChat() {
  const {
    selectedTemplate,
    currentCode,
    modificationHistory,
    isStreaming,
    sessionId,
    setIsStreaming,
    setStreamingContent,
    appendStreamingContent,
    addModification,
    setSessionId,
    showCodePanel,
    toggleCodePanel,
    resetSession,
  } = useAppStore();

  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [modificationHistory, isStreaming]);

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    
    if (!input.trim() || isStreaming || !selectedTemplate) return;

    const userInput = input.trim();
    setInput('');
    setError(null);
    setIsStreaming(true);
    setStreamingContent('');

    try {
      await streamModify({
        sessionId: sessionId || undefined,
        templateId: selectedTemplate.id,
        userInput,
        currentCode,
        onChunk: (chunk) => {
          appendStreamingContent(chunk);
        },
        onComplete: (code, newSessionId) => {
          addModification(userInput, code);
          setSessionId(newSessionId);
          setIsStreaming(false);
        },
        onError: (message) => {
          setError(message);
          setIsStreaming(false);
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to modify template');
      setIsStreaming(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  function handleSuggestionClick(suggestion: string) {
    setInput(suggestion);
    inputRef.current?.focus();
  }

  if (!selectedTemplate) {
    return null;
  }

  return (
    <div className="w-96 flex flex-col bg-white border-l border-slate-200">
      {/* Header */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold text-slate-900">Customize</h2>
          <div className="flex gap-2">
            <button
              onClick={toggleCodePanel}
              className={`p-2 rounded-lg text-sm transition ${
                showCodePanel 
                  ? 'bg-slate-900 text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              title="Toggle code panel"
            >
              {'</>'}
            </button>
            <button
              onClick={resetSession}
              className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 text-sm transition"
              title="Start over"
            >
              ↺
            </button>
          </div>
        </div>
        <p className="text-sm text-slate-500">
          Editing: {selectedTemplate.name}
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Suggestions (show when no history) */}
        {modificationHistory.length === 0 && !isStreaming && (
          <div className="space-y-3">
            <p className="text-sm text-slate-500">Try these suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm rounded-full transition"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Modification History */}
        {modificationHistory.map((mod, i) => (
          <div key={i} className="space-y-2">
            {/* User message */}
            <div className="flex justify-end">
              <div className="bg-purple-600 text-white px-4 py-2 rounded-2xl rounded-br-md max-w-[80%]">
                {mod.userInput}
              </div>
            </div>
            {/* System response */}
            <div className="flex justify-start">
              <div className="bg-slate-100 text-slate-700 px-4 py-2 rounded-2xl rounded-bl-md max-w-[80%]">
                <span className="text-green-600">✓</span> Changes applied
              </div>
            </div>
          </div>
        ))}

        {/* Streaming indicator */}
        {isStreaming && (
          <div className="space-y-2">
            <div className="flex justify-end">
              <div className="bg-purple-600 text-white px-4 py-2 rounded-2xl rounded-br-md max-w-[80%]">
                {input || 'Processing...'}
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-slate-100 text-slate-700 px-4 py-2 rounded-2xl rounded-bl-md">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-sm text-slate-500">Generating...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            <p className="font-medium">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200">
        <div className="flex gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your changes..."
            disabled={isStreaming}
            rows={2}
            className="flex-1 px-4 py-2 border border-slate-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-slate-50 disabled:text-slate-400"
          />
          <button
            type="submit"
            disabled={!input.trim() || isStreaming}
            className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition self-end"
          >
            {isStreaming ? '...' : '→'}
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-2">
          Press Enter to send, Shift+Enter for new line
        </p>
      </form>
    </div>
  );
}
