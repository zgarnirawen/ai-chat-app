"use client";

import React, { useState, useRef, useEffect } from "react";

type Message = {
  role: "system" | "user" | "assistant";
  content: string;
};

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "system", content: "Vous êtes un assistant utile." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend() {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input.trim() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.body) {
        alert("Pas de réponse du serveur");
        setLoading(false);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const dataStr = line.slice(6).trim();

            if (dataStr === "[DONE]") break;

            try {
              const parsed = JSON.parse(dataStr);
              const content = parsed.choices?.[0]?.delta?.content || "";
              assistantMessage += content;

              setMessages((msgs) => {
                const lastMsg = msgs[msgs.length - 1];
                if (lastMsg?.role === "assistant") {
                  const newMsgs = [...msgs];
                  newMsgs[newMsgs.length - 1] = {
                    role: "assistant",
                    content: assistantMessage,
                  };
                  return newMsgs;
                } else {
                  return [...msgs, { role: "assistant", content: assistantMessage }];
                }
              });
            } catch {
              // ignore invalid JSON chunk
            }
          }
        }
      }
    } catch {
      alert("Erreur lors de la réception du flux");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 700,
        height: 600,
        display: "flex",
        flexDirection: "column",
        backgroundColor: "white",
        borderRadius: 16,
        boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
        overflow: "hidden",
      }}
    >
      <header
        style={{
          padding: 20,
          backgroundColor: "#4c51bf", // violet foncé
          color: "white",
          fontWeight: "bold",
          fontSize: 24,
          textAlign: "center",
          userSelect: "none",
        }}
      >
        Assistant IA
      </header>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: 20,
          backgroundColor: "#f5f7ff",
          fontSize: 16,
          lineHeight: 1.5,
          whiteSpace: "pre-wrap",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              marginBottom: 16,
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div
              style={{
                maxWidth: "75%",
                padding: "12px 20px",
                borderRadius: 20,
                backgroundColor:
                  msg.role === "user" ? "#667eea" : "white",
                color: msg.role === "user" ? "white" : "#333",
                boxShadow:
                  msg.role === "user"
                    ? "0 2px 12px rgba(102, 126, 234, 0.4)"
                    : "0 1px 6px rgba(0,0,0,0.1)",
                fontWeight: msg.role === "system" ? "bold" : "normal",
                fontStyle: msg.role === "system" ? "italic" : "normal",
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <footer
        style={{
          padding: 20,
          borderTop: "1px solid #ddd",
          backgroundColor: "#fafaff",
          display: "flex",
          gap: 10,
        }}
      >
        <textarea
          rows={3}
          placeholder="Écris ton message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          style={{
            flexGrow: 1,
            resize: "vertical",
            borderRadius: 12,
            border: "1px solid #ccc",
            padding: 12,
            fontSize: 16,
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            boxShadow: "inset 0 1px 3px rgb(0 0 0 / 0.1)",
            outline: "none",
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (!loading) handleSend();
            }
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          style={{
            backgroundColor: loading ? "#a0a0a0" : "#667eea",
            color: "white",
            border: "none",
            borderRadius: 12,
            padding: "12px 24px",
            fontWeight: "bold",
            fontSize: 16,
            cursor: loading ? "not-allowed" : "pointer",
            boxShadow: "0 2px 12px rgba(102, 126, 234, 0.6)",
            userSelect: "none",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = "#5366d6";
          }}
          onMouseLeave={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = "#667eea";
          }}
        >
          {loading ? "Envoi..." : "Envoyer"}
        </button>
      </footer>
    </div>
  );
}
