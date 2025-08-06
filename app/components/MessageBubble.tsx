type MessageBubbleProps = {
  role: "system" | "user" | "assistant";
  content: string;
};

export default function MessageBubble({ role, content }: MessageBubbleProps) {
  const isUser = role === "user";
  const bgColor = isUser ? "#0070f3" : "#eaeaea";
  const textColor = isUser ? "white" : "black";
  const align = isUser ? "right" : "left";

  return (
    <div style={{ marginBottom: 15, textAlign: align }}>
      <div
        style={{
          display: "inline-block",
          padding: "10px 15px",
          borderRadius: 20,
          backgroundColor: bgColor,
          color: textColor,
          maxWidth: "75%",
          whiteSpace: "pre-wrap",
        }}
      >
        {content}
      </div>
    </div>
  );
}
