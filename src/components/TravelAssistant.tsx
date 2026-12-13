import React, { useEffect, useRef, useState } from 'react';
import {
  Brain,
  MessageCircle,
  MessageSquare,
  Send,
  X,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  thinkingMode?: 'HIGH' | 'LOW';
}

const STARTER_QUESTIONS = [
  'What stops are on the Lira to Elegu route?',
  'How do I download and install the Android APK?',
  'Which Toyota HiAce coaches are in the fleet?',
  'How do I contact DONDO administrators?',
];

export const TravelAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [deepThinking, setDeepThinking] = useState(true);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Welcome to DONDO TRANSPORTERS. Ask me about the Lira–Elegu route stops, our fleet vehicles, installing the Android APK, or reaching our administrators.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError(null);
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          deepThinking,
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        thinkingMode?: 'HIGH' | 'LOW';
      };

      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Unable to get a response right now.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
          thinkingMode: data.thinkingMode,
        },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Connection error. Please try again or reach our Transport Officer on WhatsApp.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Fixed Bottom-Right Compact Action Cluster (<= 15% mobile sticky cap) */}
      {!isOpen && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
          <a
            href="https://wa.me/256772875500"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with DONDO Transport Officer"
            className="inline-flex items-center gap-2 bg-[#102A43] hover:bg-[#071A2B] text-white border border-white/20 text-xs sm:text-sm font-semibold px-3.5 py-2.5 rounded-lg shadow-lg transition-colors min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4 text-[#D8B54A] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 bg-[#D8B54A] hover:bg-[#e5c560] text-[#071A2B] text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg shadow-lg transition-colors min-h-[44px]"
            aria-label="Open DONDO Travel Assistant"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Travel Assistant</span>
          </button>
        </div>
      )}

      {/* Multi-Turn Chat Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="DONDO TRANSPORTERS Travel Assistant"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[410px] h-[540px] max-h-[82vh] z-50 bg-white border border-slate-200 rounded-xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#071A2B] text-white px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/10">
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                DONDO Travel Assistant
              </h3>
              <p className="text-[11px] text-[#FBF5E0]/80">
                Lira–Elegu Corridor & App Help
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              aria-label="Close Travel Assistant"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Reasoning Mode Toggle */}
          <div className="bg-[#F8FAFC] border-b border-slate-200 px-4 py-2 flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#102A43]">
              <Brain className="w-3.5 h-3.5 text-[#C29D32]" aria-hidden="true" />
              <span>Deep Reasoning Mode</span>
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={deepThinking}
              onClick={() => setDeepThinking((prev) => !prev)}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                deepThinking
                  ? 'bg-[#102A43] text-[#D8B54A]'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {deepThinking ? 'High Thinking On' : 'Standard'}
            </button>
          </div>

          {/* Scrollable Message History */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-white"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#102A43] text-white'
                      : 'bg-[#F8FAFC] text-[#102A43] border border-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.role === 'model' && msg.thinkingMode === 'HIGH' && (
                  <span className="mt-1 text-[10px] font-mono text-slate-400">
                    Deep Reasoning
                  </span>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-start">
                <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-500">
                  {deepThinking ? 'Thinking carefully about your question...' : 'Replying...'}
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-3 text-xs leading-relaxed">
                {error}
              </div>
            )}
          </div>

          {/* Quick Starter Prompts (Shown before first user message) */}
          {messages.length <= 1 && (
            <div className="px-4 py-2 border-t border-slate-100 bg-[#F8FAFC] flex flex-wrap gap-1.5">
              {STARTER_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className="text-[11px] text-[#102A43] bg-white hover:bg-[#FBF5E0] border border-slate-200 rounded-md px-2.5 py-1.5 transition-colors text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about routes, fleet, or APK install..."
              className="flex-1 text-sm px-3.5 py-2.5 rounded-lg border border-slate-300 text-[#102A43] placeholder:text-slate-400 focus:border-[#102A43] focus:outline-none min-h-[42px]"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="inline-flex items-center justify-center bg-[#102A43] hover:bg-[#071A2B] disabled:opacity-40 text-[#D8B54A] w-11 h-11 rounded-lg transition-colors shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
