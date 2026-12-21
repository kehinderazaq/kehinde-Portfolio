'use client';

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { IconMessageCircle, IconSend, IconX } from '@tabler/icons-react';

type Message = { id: number; from: 'visitor' | 'assistant' | 'error'; text: string };

const GREETING: Message = {
  id: 0,
  from: 'assistant',
  text: "Hi, I'm Kehinde's AI assistant. Are you hiring for a role, or do you have a project in mind? Ask me anything about Kehinde's work.",
};

const newSessionId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');

export const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const sessionId = useRef('');
  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, busy, open]);

  const add = (from: Message['from'], text: string) =>
    setMessages((current) => [...current, { id: nextId.current++, from, text }]);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  const send = async (event?: FormEvent) => {
    event?.preventDefault();
    const message = draft.trim();
    if (!message || busy) return;
    sessionId.current ||= newSessionId();
    add('visitor', message);
    setDraft('');
    setBusy(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, sessionId: sessionId.current }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.reply) add('assistant', data.reply);
      else add('error', data.error ?? 'Something went wrong. Please try again.');
    } catch {
      add('error', 'You seem to be offline. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const onInputKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void send();
    }
  };

  return (
    <div className="chat" onKeyDown={(event) => { if (event.key === 'Escape' && open) close(); }}>
      {open && (
        <section id="chat-panel" className="chat-panel" role="dialog" aria-label="Chat with Kehinde's AI assistant">
          <header className="chat-head">
            <div>
              <strong>Ask about Kehinde</strong>
              <small>AI assistant, answers may be wrong</small>
            </div>
            <button className="round-btn" type="button" onClick={close} aria-label="Close chat"><IconX size={18} /></button>
          </header>

          <div className="chat-log" ref={logRef} role="log" aria-live="polite" tabIndex={0} aria-label="Conversation">
            {messages.map((message) => (
              <p key={message.id} className={`chat-msg chat-msg--${message.from}`}>
                {message.text}
                {message.from === 'error' && <> Or <Link href="/contact">send a message</Link>.</>}
              </p>
            ))}
            {busy && <p className="chat-msg chat-msg--assistant chat-typing">Typing…</p>}
          </div>

          <form className="chat-form" onSubmit={send}>
            <label className="visually-hidden" htmlFor="chat-input">Your message</label>
            <textarea
              id="chat-input"
              ref={inputRef}
              rows={1}
              maxLength={1000}
              value={draft}
              placeholder="Type a question"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onInputKey}
            />
            <button className="chat-send" type="submit" disabled={busy || !draft.trim()} aria-label="Send">
              <IconSend size={18} />
            </button>
          </form>
        </section>
      )}
      <button
        ref={toggleRef}
        className="btn chat-toggle"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={open ? 'chat-panel' : undefined}
      >
        <IconMessageCircle size={18} aria-hidden="true" /> {open ? 'Close chat' : 'Ask AI'}
      </button>
    </div>
  );
};
