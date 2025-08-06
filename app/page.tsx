export const metadata = {
  title: "Assistant IA Next.js — Par Rawen",
  description: "Un assistant IA simple et élégant avec Next.js & OpenAI.",
};

import ChatInterface from "./components/ChatInterface";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", // beau dégradé violet-bleu
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <ChatInterface />
    </main>
  );
}
