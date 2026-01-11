export interface Template {
  id: string;
  name: string;
  description: string;
  category: 'landing' | 'dashboard' | 'portfolio' | 'ecommerce' | 'form';
  thumbnail: string;
  code?: string;
}

export interface Modification {
  userInput: string;
  code: string;
  timestamp: number;
}

export interface Session {
  templateId: string;
  currentCode: string;
  history: Modification[];
}

export type ViewportSize = 'desktop' | 'tablet' | 'mobile';

export interface StreamEvent {
  type: 'start' | 'chunk' | 'complete' | 'error';
  content?: string;
  code?: string;
  message?: string;
  sessionId?: string;
  success?: boolean;
}
