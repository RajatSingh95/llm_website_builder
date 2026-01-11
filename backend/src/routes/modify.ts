import { Router, Request, Response } from 'express';
import { streamModification } from '../services/llmService.js';
import { getSession, updateSession } from '../services/sessionManager.js';
import { v4 as uuidv4 } from 'uuid';

export const modifyRoutes = Router();

interface ModifyRequest {
  sessionId?: string;
  templateId: string;
  userInput: string;
  currentCode: string;
}

// POST /api/stream-modify - Stream code modifications
modifyRoutes.post('/stream-modify', async (req: Request<{}, {}, ModifyRequest>, res: Response) => {
  const { sessionId: providedSessionId, templateId, userInput, currentCode } = req.body;

  if (!userInput || !currentCode) {
    return res.status(400).json({
      success: false,
      message: 'userInput and currentCode are required',
    });
  }

  const sessionId = providedSessionId || uuidv4();
  const session = await getSession(sessionId);

  // Set up SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Session-Id', sessionId);
  res.flushHeaders();

  // Send start event
  res.write(`data: ${JSON.stringify({ type: 'start', sessionId })}\n\n`);

  try {
    let fullCode = '';

    await streamModification({
      currentCode,
      userInput,
      history: session.history,
      onChunk: (chunk: string) => {
        fullCode += chunk;
        res.write(`data: ${JSON.stringify({ type: 'chunk', content: chunk })}\n\n`);
      },
    });

    // Update session with new modification
    await updateSession(sessionId, {
      templateId,
      currentCode: fullCode,
      history: [
        ...session.history,
        { userInput, code: fullCode, timestamp: Date.now() },
      ],
    });

    // Send complete event
    res.write(`data: ${JSON.stringify({ type: 'complete', code: fullCode, success: true })}\n\n`);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.write(`data: ${JSON.stringify({ type: 'error', message })}\n\n`);
  }

  res.end();
});

// POST /api/session - Create new session
modifyRoutes.post('/session', async (req, res) => {
  const sessionId = uuidv4();
  await updateSession(sessionId, {
    templateId: req.body.templateId || '',
    currentCode: req.body.currentCode || '',
    history: [],
  });

  res.json({
    success: true,
    data: { sessionId },
  });
});

// GET /api/session/:id - Get session data
modifyRoutes.get('/session/:id', async (req, res) => {
  const session = await getSession(req.params.id);
  
  res.json({
    success: true,
    data: session,
  });
});
