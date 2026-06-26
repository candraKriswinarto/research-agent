# Research Agent

An AI-powered research assistant that searches the web for answers using Google Gemini and Tavily.

## Stack

- **Framework**: Next.js 16 (App Router)
- **AI**: Google Gemini 2.5 Flash via AI SDK v7 + ToolLoopAgent
- **Web Search**: Tavily API with advanced news search
- **UI**: Tailwind CSS, react-markdown, @ai-sdk/react useChat hook

## Setup

1. Copy `.env.local` and fill in your keys:

   ```
   GOOGLE_GENERATIVE_AI_API_KEY=your_key_here
   TAVILY_API_KEY=your_key_here
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) and start researching.

## Usage

- Type a question or click an example prompt
- The agent searches the web using Tavily, then summarizes findings with source URLs
- Responses are in bullet points with markdown formatting
- Supports the same language as your query

## Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — run ESLint
- `npx tsx dev.ts` — run the agent from the terminal (TUI mode)
