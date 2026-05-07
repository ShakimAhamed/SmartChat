# SmartChat 🤖

A clean, fast AI chat application built with React and TypeScript, powered by the Gemini API.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38B2AC?style=flat&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-4-646CFF?style=flat&logo=vite)

## What it does

SmartChat is a responsive AI chat interface that connects to Google's Gemini API. It supports multi-turn conversations, remembers context throughout the session, and works on both desktop and mobile.


🔗 GitHub Repository: https://github.com/ShakimAhamed/SmartChat

🌐 Live Demo: https://smartchat007.netlify.app


---

## 📸 Preview

| Desktop | Mobile | Chat |
|----------|---------|------|
| ![desktop](./public/client/Desktop.png) | ![mobile](./public/client/Mobile.png) | ![chat](./public/client/Chat.png) |

---

## Features

- Multi-turn conversation with full context history
- Dark / light mode toggle
- Auto-resizing textarea input
- Typing indicator while waiting for response
- Basic markdown formatting in responses
- Suggestion prompts on empty state
- API key stored only in memory — never persisted or sent to any server
- Fully responsive layout

## Tech Stack

- **React 18** with functional components and custom hooks
- **TypeScript** with strict mode throughout
- **TailwindCSS** for styling
- **Vite** for fast development and build
- **Gemini API** for AI responses

---

## 🚀 Deployment

- Frontend: Netlify
- AI Provider: Google Gemini API

This project is fully deployed as a production-ready frontend AI application.

---

## Project Structure

```
src/
├── components/
│   ├── ApiKeyInput.tsx     # Secure API key input with show/hide toggle
│   ├── MessageBubble.tsx   # Individual chat message component
│   └── TypingIndicator.tsx # Animated loading indicator
├── hooks/
│   └── useChat.ts          # Core chat logic and Gemini API integration
├── types/
│   └── index.ts            # TypeScript interfaces
├── App.tsx                 # Main application component
└── main.tsx                # Entry point
```

## Getting Started

### Prerequisites

- Node.js 18+
- A free Gemini API key from [aistudio.google.com](https://aistudio.google.com)

### Run locally

```bash
# Clone the repo
git clone https://github.com/ShakimAhamed/ai-chat-app.git
cd ai-chat-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), enter your Gemini API key and start chatting.

### Build for production

```bash
npm run build
npm run preview
```

## Security

The API key is entered at runtime and held only in React component state. It is never:
- Stored in localStorage or cookies
- Sent to any backend server
- Logged or persisted anywhere

Each user provides their own free Gemini API key.


## 👨‍💻 Author

**Shakim Ahamed**

Software Engineer

GitHub: https://github.com/ShakimAhamed

---
