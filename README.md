# LLM Website Builder

An AI-powered platform for customizing web templates using natural language. Select a starter template, describe your changes in plain English, and watch as the AI generates the code in real-time.

![Screenshot](docs/screenshot.png)

## Features

- 🎨 **Template Selection** - Choose from pre-built starter templates (Landing Pages, Dashboards, Portfolios)
- 💬 **Natural Language Customization** - Describe changes like "Add dark mode" or "Make the header sticky"
- ⚡ **Real-time Streaming** - See code generated token-by-token as the AI works
- 👀 **Live Preview** - Instant visual feedback with responsive viewport controls
- 📱 **Responsive Testing** - Preview on desktop, tablet, and mobile viewports
- 📋 **Export Code** - Copy or download the generated React component

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Zustand (state management)

### Backend
- Node.js + Express + TypeScript
- OpenAI GPT-4 API
- Server-Sent Events (SSE) for streaming

## Getting Started

### Prerequisites

- Node.js 18+
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/llm-website-builder.git
   cd llm-website-builder
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Set up environment variables**
   ```bash
   # In backend directory
   cp .env.example .env
   # Edit .env and add your OpenAI API key
   ```

5. **Start the development servers**

   Terminal 1 (Backend):
   ```bash
   cd backend
   npm run dev
   ```

   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

6. **Open the app**
   
   Navigate to http://localhost:5173

## Environment Variables

### Backend (.env)
```
PORT=3001
OPENAI_API_KEY=sk-your-api-key-here
OPENAI_MODEL=gpt-4-turbo
```

## Project Structure

```
llm-website-builder/
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── stores/          # Zustand stores
│   │   ├── services/        # API client
│   │   └── types/           # TypeScript types
│   └── ...
├── backend/
│   ├── src/
│   │   ├── routes/          # Express routes
│   │   ├── services/        # Business logic
│   │   └── server.ts        # Entry point
│   └── ...
└── openspec/                # Project specifications
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/templates` | List all templates |
| GET | `/api/templates/:id` | Get template with code |
| POST | `/api/stream-modify` | Stream code modifications (SSE) |

## Usage

1. **Select a template** from the grid
2. **Type a modification** in natural language (e.g., "Add a testimonials section")
3. **Watch the preview** update in real-time
4. **Continue iterating** with more modifications
5. **Export the code** when satisfied

## Example Modifications

- "Add a dark mode toggle"
- "Change the color scheme to blue and purple"
- "Add a newsletter signup form"
- "Make the navigation sticky"
- "Add smooth scroll animations"
- "Create a pricing table with 3 tiers"

