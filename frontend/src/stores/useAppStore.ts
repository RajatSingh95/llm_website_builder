import { create } from 'zustand';
import type { Template, Modification, ViewportSize } from '../types';

interface AppState {
  // Template state
  templates: Template[];
  selectedTemplate: Template | null;
  currentCode: string;
  
  // Modification state
  modificationHistory: Modification[];
  isStreaming: boolean;
  streamingContent: string;
  
  // UI state
  viewportSize: ViewportSize;
  showCodePanel: boolean;
  sessionId: string | null;
  
  // Actions
  setTemplates: (templates: Template[]) => void;
  selectTemplate: (template: Template, code: string) => void;
  setCurrentCode: (code: string) => void;
  addModification: (userInput: string, code: string) => void;
  setIsStreaming: (isStreaming: boolean) => void;
  setStreamingContent: (content: string) => void;
  appendStreamingContent: (chunk: string) => void;
  setViewportSize: (size: ViewportSize) => void;
  toggleCodePanel: () => void;
  setSessionId: (sessionId: string) => void;
  resetSession: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  templates: [],
  selectedTemplate: null,
  currentCode: '',
  modificationHistory: [],
  isStreaming: false,
  streamingContent: '',
  viewportSize: 'desktop',
  showCodePanel: false,
  sessionId: null,

  // Actions
  setTemplates: (templates) => set({ templates }),
  
  selectTemplate: (template, code) => set({
    selectedTemplate: template,
    currentCode: code,
    modificationHistory: [],
    streamingContent: '',
  }),
  
  setCurrentCode: (code) => set({ currentCode: code }),
  
  addModification: (userInput, code) => set((state) => ({
    modificationHistory: [
      ...state.modificationHistory,
      { userInput, code, timestamp: Date.now() },
    ],
    currentCode: code,
    streamingContent: '',
  })),
  
  setIsStreaming: (isStreaming) => set({ isStreaming }),
  
  setStreamingContent: (content) => set({ streamingContent: content }),
  
  appendStreamingContent: (chunk) => set((state) => ({
    streamingContent: state.streamingContent + chunk,
  })),
  
  setViewportSize: (viewportSize) => set({ viewportSize }),
  
  toggleCodePanel: () => set((state) => ({ showCodePanel: !state.showCodePanel })),
  
  setSessionId: (sessionId) => set({ sessionId }),
  
  resetSession: () => set({
    selectedTemplate: null,
    currentCode: '',
    modificationHistory: [],
    streamingContent: '',
    sessionId: null,
  }),
}));
