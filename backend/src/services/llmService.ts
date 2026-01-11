import OpenAI from 'openai';

// Lazy initialization to allow server to start without API key
let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openai) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY environment variable is not set. Please add it to backend/.env');
    }
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openai;
}

interface ModificationHistory {
  userInput: string;
  code: string;
  timestamp: number;
}

interface StreamModificationParams {
  currentCode: string;
  userInput: string;
  history: ModificationHistory[];
  onChunk: (chunk: string) => void;
}

const SYSTEM_PROMPT = `You are an expert React developer. Your task is to modify React components based on user requests.

RULES:
1. Return ONLY the complete React component code - no explanations, no markdown code blocks
2. Preserve all existing functionality unless explicitly asked to change it
3. Use modern React patterns (hooks, functional components)
4. Use Tailwind CSS for styling
5. Keep the code clean, readable, and well-structured
6. Maintain consistent naming conventions from the original code
7. If adding new features, ensure they integrate seamlessly with existing code

OUTPUT FORMAT:
- Return the complete, modified React component
- Do not include import statements for React (assume it's available)
- Include any necessary Tailwind classes inline
- The code should be ready to render in an iframe`;

function buildPrompt(params: StreamModificationParams): string {
  const { currentCode, userInput, history } = params;
  
  let contextSection = '';
  
  if (history.length > 0) {
    const recentHistory = history.slice(-3);
    contextSection = `
RECENT MODIFICATIONS (for context):
${recentHistory.map((h, i) => `${i + 1}. User requested: "${h.userInput}"`).join('\n')}

`;
  }

  return `${contextSection}CURRENT CODE:
\`\`\`jsx
${currentCode}
\`\`\`

USER REQUEST:
"${userInput}"

Generate the modified component code:`;
}

export async function streamModification(params: StreamModificationParams): Promise<void> {
  const { onChunk } = params;
  const prompt = buildPrompt(params);
  const client = getOpenAIClient();

  const stream = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4-turbo',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: prompt },
    ],
    stream: true,
    max_tokens: 4000,
    temperature: 0.7,
  });

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      onChunk(content);
    }
  }
}
