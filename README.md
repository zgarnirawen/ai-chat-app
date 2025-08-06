
# AI Chat App

Assistant IA built with Next.js 13+ (App Router) and OpenAI API (streaming responses).

---

## Features

- Chat interface with streaming responses from OpenAI
- System, user, assistant message roles
- Loading indicator while waiting for AI response
- Clean and responsive UI
- Uses Next.js API route to proxy OpenAI requests
- Environment variables for API keys
- Error handling

---

## Tech Stack

- Next.js 15
- React 19
- OpenAI API (GPT-3.5 Turbo)
- TypeScript
- CSS (custom styles)
- Vercel deployment ready

---

## Getting Started

1. Clone the repo

```bash
git clone https://github.com/your-username/ai-chat-app.git
cd ai-chat-app
````

2. Install dependencies

```bash
npm install
```

3. Create `.env.local` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---


## Project Structure

```
/app
  /api/chat/route.ts  # API route handling chat requests
/components
  ChatInterface.tsx   # Main chat UI component
/app/layout.tsx       # Root layout, fonts, metadata
/app/globals.css      # Global styles
.env.local            # Environment variables (ignored by git)
next.config.js        # Next.js config
package.json          # Project dependencies & scripts
```

---

## Troubleshooting

* Make sure you have the correct OpenAI API key.
* Port 3000 might be busy; the dev server will switch automatically to 3001 or 3002.
* If you get a 429 error, your OpenAI quota is exceeded.
