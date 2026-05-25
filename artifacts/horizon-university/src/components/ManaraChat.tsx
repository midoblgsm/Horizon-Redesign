import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, Sparkles, BookOpen, Download, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const DIRECTION_MARKER = "[DIRECTION]";

type ChatPhase = "idle" | "chatting" | "lead-capture" | "submitted";

export default function ManaraChat() {
  const [phase, setPhase] = useState<ChatPhase>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [directionText, setDirectionText] = useState("");

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [leadError, setLeadError] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, phase]);

  const startChat = async () => {
    setPhase("chatting");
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
            // ignore partial chunk parse errors
          }
        }
      }

      if (assistantContent.includes(DIRECTION_MARKER)) {
        const cleanText = assistantContent.replace(DIRECTION_MARKER, "").trim();
        setDirectionText(cleanText);
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: cleanText,
          };
          return updated;
        });
        setTimeout(() => setPhase("lead-capture"), 900);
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
    if (!trimmed || isStreaming || phase !== "chatting") return;
    setInput("");
    await sendToManara(messages, trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !phone) return;
    setIsSubmitting(true);
    setLeadError("");
    try {
      const res = await fetch("/api/manara/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone, direction: directionText }),
      });
      if (!res.ok) throw new Error("Failed");
      setPhase("submitted");
    } catch {
      setLeadError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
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
      <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/5 shrink-0">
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

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0">

        {/* Idle — start screen */}
        {phase === "idle" && (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-4">
              <BookOpen size={24} className="text-primary" />
            </div>
            <h3 className="text-white font-bold text-base mb-2">
              Find your perfect program
            </h3>
            <p className="text-white/50 text-sm mb-6 max-w-xs leading-relaxed">
              Chat with Manara and get a personalized LinkedIn Skills Report showing which Horizon program matches the top rising skills in your field.
            </p>
            <Button
              onClick={startChat}
              className="rounded-full px-6 h-10 text-sm font-semibold bg-primary text-secondary hover:bg-primary/90"
              data-testid="button-manara-start"
            >
              Start conversation
            </Button>
          </div>
        )}

        {/* Chat messages */}
        {(phase === "chatting" || phase === "lead-capture") && (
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

            {/* Lead capture card — slides in after direction */}
            <AnimatePresence>
              {phase === "lead-capture" && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-primary/15 border border-primary/40 rounded-xl px-4 py-4"
                  data-testid="lead-capture-card"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Download size={14} className="text-primary" />
                    <p className="text-primary font-bold text-sm">Your personalized report is ready</p>
                  </div>
                  <p className="text-white/55 text-xs mb-4 leading-relaxed">
                    Enter your details to receive the LinkedIn Top Rising Skills report with your Horizon program match.
                  </p>
                  <form onSubmit={handleLeadSubmit} className="space-y-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors"
                      data-testid="input-lead-email"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone number"
                      className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors"
                      data-testid="input-lead-phone"
                    />
                    {leadError && (
                      <p className="text-red-400 text-xs">{leadError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={isSubmitting || !email || !phone}
                      className="w-full bg-primary text-secondary text-sm font-bold py-2.5 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                      data-testid="button-lead-submit"
                    >
                      {isSubmitting ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <>
                          <Download size={14} />
                          Download my report
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={bottomRef} />
          </>
        )}

        {/* Submitted confirmation */}
        {phase === "submitted" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="h-full flex flex-col items-center justify-center text-center px-4"
          >
            <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mb-4">
              <CheckCircle2 size={26} className="text-green-400" />
            </div>
            <h3 className="text-white font-bold text-base mb-2">Report on its way</h3>
            <p className="text-white/50 text-sm mb-6 max-w-xs leading-relaxed">
              We've sent your personalized LinkedIn Skills Report to <span className="text-primary font-medium">{email}</span>. Our admissions team will also be in touch.
            </p>
            <a
              href="/admissions"
              className="inline-block bg-primary text-secondary text-sm font-bold px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors"
              data-testid="link-submitted-apply"
            >
              Start your application
            </a>
          </motion.div>
        )}
      </div>

      {/* Input bar — only visible during active chat */}
      {phase === "chatting" && (
        <div className="px-4 py-3 border-t border-white/10 bg-white/5 shrink-0">
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message…"
              rows={1}
              disabled={isStreaming}
              className="flex-1 resize-none bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-40 leading-relaxed"
              style={{ maxHeight: "96px" }}
              data-testid="input-manara-message"
            />
            <button
              onClick={handleSend}
              disabled={isStreaming || !input.trim()}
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
