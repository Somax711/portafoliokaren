'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  findResponse,
  defaultSuggestions,
  type KiaResponse,
} from '@/data/kiaResponses';

interface Message {
  id: string;
  role: 'user' | 'kia';
  text: string;
}

export function KiaWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentSuggestions, setCurrentSuggestions] =
    useState<string[]>(defaultSuggestions);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mensaje de bienvenida
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'kia',
          text: "¡Hola! Soy K'IA, la asistente del portafolio de Karen.\n\nPuedo contarte sobre sus proyectos reales, su experiencia como freelancer, su stack técnico o cómo contactarla. ¿Por dónde partimos?",
        },
      ]);
    }
  }, [open, messages.length]);

  // Scroll automático
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus en input
  useEffect(() => {
    if (!open) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(focusTimer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Limpieza del temporizador cuando el componente se desmonta
  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    };
  }, []);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    replyTimeoutRef.current = setTimeout(() => {
      const response: KiaResponse = findResponse(trimmed);
      const kiaMsg: Message = {
        id: `k-${Date.now()}`,
        role: 'kia',
        text: response.response,
      };
      setMessages((prev) => [...prev, kiaMsg]);
      setCurrentSuggestions(response.suggestions || defaultSuggestions);
      setIsTyping(false);
    }, 500 + Math.random() * 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const renderText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-fg">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <>
      {/* Botón flotante*/}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Cerrar K'IA" : "Abrir K'IA"}
        aria-expanded={open}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-surface/95 backdrop-blur-md transition-all hover:border-accent hover:shadow-[0_0_30px_rgba(32,201,151,0.35)] ${
          open ? 'z-[80]' : 'z-[52]'
        }`}
      >
        <span className="absolute inset-0 animate-ping rounded-full border border-accent/30" />
        <span className="relative font-display text-xs font-bold text-accent">
          K'IA
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[78] bg-black/40 backdrop-blur-sm md:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-24 right-6 z-[79] flex h-[560px] w-[calc(100vw-3rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-line bg-surface/95 backdrop-blur-xl md:w-[420px]"
              role="dialog"
              aria-label="Asistente K'IA"
            >
              {/* Header */}
              <div className="flex items-center gap-3 border-b border-line px-5 py-4">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 font-display text-sm font-bold text-accent">
                  K
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-accent" />
                </div>
                <div className="flex-1">
                  <p className="font-display text-sm font-bold text-fg">
                    K'IA
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                    En línea · Asistente
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Mensajes */}
              <div className="flex-1 overflow-y-auto px-4 py-4">
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${
                        msg.role === 'user' ? 'flex-row-reverse' : ''
                      }`}
                    >
                      {msg.role === 'kia' && (
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 font-display text-[10px] font-bold text-accent">
                          K
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] whitespace-pre-line rounded-2xl px-4 py-3 font-body text-[13px] leading-relaxed ${
                          msg.role === 'kia'
                            ? 'rounded-tl-sm bg-surface-2 text-fg'
                            : 'rounded-tr-sm bg-primary text-white'
                        }`}
                      >
                        {renderText(msg.text)}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex gap-3">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 font-display text-[10px] font-bold text-accent">
                        K
                      </div>
                      <div className="rounded-2xl rounded-tl-sm bg-surface-2 px-4 py-3">
                        <div className="flex gap-1">
                          <span
                            className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
                            style={{ animationDelay: '0ms' }}
                          />
                          <span
                            className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
                            style={{ animationDelay: '150ms' }}
                          />
                          <span
                            className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
                            style={{ animationDelay: '300ms' }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Sugerencias */}
              {currentSuggestions.length > 0 && !isTyping && (
                <div className="flex flex-wrap gap-1.5 px-4 pb-3">
                  {currentSuggestions.slice(0, 3).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => sendMessage(s)}
                      className="rounded-full border border-line bg-surface-2 px-3 py-1.5 font-body text-[11px] text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <form onSubmit={handleSubmit} className="border-t border-line p-3">
                <div className="flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Escribe tu pregunta..."
                    disabled={isTyping}
                    className="flex-1 bg-transparent font-body text-sm text-fg outline-none placeholder:text-muted/60 disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    aria-label="Enviar mensaje"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-bg transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14M12 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}