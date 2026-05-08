import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { FaCommentDots, FaTimes, FaPaperPlane } from 'react-icons/fa';
import './AgentWidget.css';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';

const GREETING: Message = {
  role: 'assistant',
  content:
    "Hi! I'm the KYROD AUTO assistant. I can book, reschedule, or cancel your appointment. How can I help you today?",
};

export default function AgentWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMessage: Message = { role: 'user', content: text };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!res.ok) {
        throw new Error(`Server responded with ${res.status}`);
      }

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "Sorry, I'm having trouble connecting right now. Please try again or call us at (876) 555-0199.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="agent-widget">
      {/* Chat Panel */}
      <div
        className={`agent-panel ${isOpen ? 'agent-panel--open' : ''}`}
        role="dialog"
        aria-label="KYROD AUTO booking assistant"
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="agent-panel__header">
          <div className="agent-panel__header-info">
            <span className="agent-panel__status-dot" aria-hidden="true" />
            <div>
              <p className="agent-panel__title">KYROD AUTO</p>
              <p className="agent-panel__subtitle">Booking Assistant</p>
            </div>
          </div>
          <button
            className="agent-panel__close"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
          >
            <FaTimes />
          </button>
        </div>

        {/* Messages */}
        <div className="agent-panel__messages" role="log" aria-live="polite">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`agent-msg agent-msg--${msg.role}`}
            >
              <p className="agent-msg__content">{msg.content}</p>
            </div>
          ))}
          {isLoading && (
            <div className="agent-msg agent-msg--assistant">
              <p className="agent-msg__content agent-typing" aria-label="Typing…">
                <span /><span /><span />
              </p>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="agent-panel__input-row">
          <textarea
            ref={inputRef}
            className="agent-panel__input"
            placeholder="Type your message…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            disabled={isLoading}
            aria-label="Message input"
          />
          <button
            className="agent-panel__send"
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
          >
            <FaPaperPlane />
          </button>
        </div>
      </div>

      {/* Floating Trigger Button */}
      <button
        className="agent-fab"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Close booking assistant' : 'Open booking assistant'}
        aria-expanded={isOpen}
      >
        <span className="agent-fab__icon">
          {isOpen ? <FaTimes /> : <FaCommentDots />}
        </span>
      </button>
    </div>
  );
}
