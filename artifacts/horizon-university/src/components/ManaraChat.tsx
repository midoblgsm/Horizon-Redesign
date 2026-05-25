import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, Sparkles, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const DIRECTION_MARKER = "[DIRECTION]";

export default function ManaraChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [directionReached, setDirectionReached] = useState(false);
  const [started, setStarted] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const startChat = async () => {
    setStarted(true);
    await sendToManara([]);
  };

  const sendToManara = async (history: Message[], userMessage?: string) => {
    const newMessages: Message[] = userMessage
      ? [...history, { role: "user" as const, content: userMessage }]
      : history;

    if (userMessage) {
      setMessages(newMessages);
    }

    setIsStreaming(true);

    let assistantContent = "";
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const response = await fetch("/api/manara/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok || !response.body) throw new Error("Request failed");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const text = decoder.decode(value, { stream: true });
        const lines = text.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const json = JSON.parse(line.slice(6));
            if (json.content) {
              assistantContent += json.content;
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = {
                  role: "assistant",
                  content: assistantContent,
                };
                return updated;
              });
            }
            if (json.done) break;
          } catch {
            // ignore parse errors on partial chunks
          }
        }
      }

      if (assistantContent.includes(DIRECTION_MARKER)) {
        setDirectionReached(true);
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: assistantContent.replace(DIRECTION_MARKER, "").trim(),
          };
          return updated;
        });
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "I'm sorry, I encountered an issue. Please try again.",
        };
        return updated;
      });
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;
    setInput("");
    await sendToManara(messages, trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const displayMessages = messages.map((m) => ({
    ...m,
    content: m.content.replace(DIRECTION_MARKER, "").trim(),
  }));

  return (
    <div
      className="flex flex-col h-full bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
      data-testid="manara-chat"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/5">
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
          <Sparkles size={16} className="text-secondary" />
        </div>
        <div>
          <p className="font-bold text-white text-sm leading-tight">Manara</p>
          <p className="text-white/50 text-xs">Your Horizon Career Coach</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-white/40 text-xs">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        {!started ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-4">
              <BookOpen size={24} className="text-primary" />
            </div>
            <h3 className="text-white font-bold text-base mb-2">
              Find your perfect program
            </h3>
            <p className="text-white/50 text-sm mb-6 max-w-xs leading-relaxed">
              Chat with Manara, our AI career coach, and discover which Horizon
              program is right for you — in just a few questions.
            </p>
            <Button
              onClick={startChat}
              className="rounded-full px-6 h-10 text-sm font-semibold bg-primary text-secondary hover:bg-primary/90"
              data-testid="button-manara-start"
            >
              Start conversation
            </Button>
          </div>
        ) : (
          <>
            <AnimatePresence initial={false}>
              {displayMessages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0 mr-2 mt-1">
                      <Sparkles size={10} className="text-secondary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary text-secondary font-medium rounded-br-sm"
                        : "bg-white/10 text-white/90 rounded-bl-sm"
                    }`}
                    data-testid={`message-${msg.role}-${i}`}
                  >
                    {msg.content || (
                      <span className="flex gap-1 items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:0ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce [animation-delay:300ms]" />
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {directionReached && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-primary/15 border border-primary/30 rounded-xl px-4 py-3 text-center"
                data-testid="direction-cta"
              >
                <p className="text-primary font-semibold text-sm mb-2">
                  Your direction is ready
                </p>
                <p className="text-white/60 text-xs mb-3">
                  Save your personalized career direction and start your
                  application.
                </p>
                <a
                  href="/admissions"
                  className="inline-block bg-primary text-secondary text-xs font-bold px-4 py-2 rounded-full hover:bg-primary/90 transition-colors"
                  data-testid="link-manara-apply"
                >
                  Apply now
                </a>
              </motion.div>
            )}

            <div ref={bottomRef} />
          </>
        )}
      </div>

      {/* Input */}
      {started && (
        <div className="px-4 py-3 border-t border-white/10 bg-white/5">
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message…"
              rows={1}
              disabled={isStreaming || directionReached}
              className="flex-1 resize-none bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-40 leading-relaxed"
              style={{ maxHeight: "96px" }}
              data-testid="input-manara-message"
            />
            <button
              onClick={handleSend}
              disabled={isStreaming || !input.trim() || directionReached}
              className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shrink-0 disabled:opacity-40 hover:bg-primary/90 transition-colors"
              data-testid="button-manara-send"
            >
              {isStreaming ? (
                <Loader2 size={15} className="text-secondary animate-spin" />
              ) : (
                <Send size={15} className="text-secondary" />
              )}
            </button>
          </div>
          <p className="text-white/25 text-[10px] mt-1.5 text-center">
            Manara stays focused on career guidance only
          </p>
        </div>
      )}
    </div>
  );
}
