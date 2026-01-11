import type { Template, StreamEvent } from '../types';

const API_BASE = '/api';

export async function fetchTemplates(): Promise<Template[]> {
  const response = await fetch(`${API_BASE}/templates`);
  const data = await response.json();
  
  if (!data.success) {
    throw new Error(data.message || 'Failed to fetch templates');
  }
  
  return data.data;
}

export async function fetchTemplateWithCode(id: string): Promise<Template> {
  const response = await fetch(`${API_BASE}/templates/${id}`);
  const data = await response.json();
  
  if (!data.success) {
    throw new Error(data.message || 'Failed to fetch template');
  }
  
  return data.data;
}

interface StreamModifyParams {
  sessionId?: string;
  templateId: string;
  userInput: string;
  currentCode: string;
  onChunk: (chunk: string) => void;
  onComplete: (code: string, sessionId: string) => void;
  onError: (message: string) => void;
}

export async function streamModify(params: StreamModifyParams): Promise<void> {
  const { sessionId, templateId, userInput, currentCode, onChunk, onComplete, onError } = params;

  const response = await fetch(`${API_BASE}/stream-modify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sessionId,
      templateId,
      userInput,
      currentCode,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to modify template');
  }

  const reader = response.body?.getReader();
  const decoder = new TextDecoder();
  let newSessionId = sessionId || '';
  let fullCode = '';

  if (!reader) {
    throw new Error('Failed to get response reader');
  }

  try {
    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;
      
      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const event: StreamEvent = JSON.parse(line.slice(6));
            
            switch (event.type) {
              case 'start':
                if (event.sessionId) {
                  newSessionId = event.sessionId;
                }
                break;
              case 'chunk':
                if (event.content) {
                  fullCode += event.content;
                  onChunk(event.content);
                }
                break;
              case 'complete':
                if (event.code) {
                  onComplete(event.code, newSessionId);
                }
                break;
              case 'error':
                onError(event.message || 'Unknown error');
                break;
            }
          } catch {
            // Ignore JSON parse errors for incomplete chunks
          }
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}
