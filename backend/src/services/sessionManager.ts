interface ModificationHistory {
  userInput: string;
  code: string;
  timestamp: number;
}

interface Session {
  templateId: string;
  currentCode: string;
  history: ModificationHistory[];
}

// In-memory session store (for MVP - replace with Redis for production)
const sessions = new Map<string, Session>();

const DEFAULT_SESSION: Session = {
  templateId: '',
  currentCode: '',
  history: [],
};

export async function getSession(sessionId: string): Promise<Session> {
  return sessions.get(sessionId) || { ...DEFAULT_SESSION };
}

export async function updateSession(sessionId: string, data: Partial<Session>): Promise<void> {
  const existing = sessions.get(sessionId) || { ...DEFAULT_SESSION };
  sessions.set(sessionId, { ...existing, ...data });
}

export async function deleteSession(sessionId: string): Promise<void> {
  sessions.delete(sessionId);
}

// Clean up old sessions periodically (sessions older than 24 hours)
const SESSION_TTL = 24 * 60 * 60 * 1000; // 24 hours

setInterval(() => {
  const now = Date.now();
  for (const [sessionId, session] of sessions.entries()) {
    const lastActivity = session.history.length > 0
      ? session.history[session.history.length - 1].timestamp
      : 0;
    
    if (now - lastActivity > SESSION_TTL) {
      sessions.delete(sessionId);
    }
  }
}, 60 * 60 * 1000); // Check every hour
