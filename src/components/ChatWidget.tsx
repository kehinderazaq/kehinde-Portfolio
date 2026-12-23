'use client';

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type SubmitEvent, type KeyboardEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { IconArrowUp, IconMessageCircle, IconRefresh, IconX } from '@tabler/icons-react';

type Message = { id: number; from: 'visitor' | 'assistant' | 'error'; text: string };

const GREETING: Message = {
  id: 0,
  from: 'assistant',
  text: "Hi, I'm Kehinde's AI assistant. Are you hiring for a role, or do you have a project in mind? Ask me anything about Kehinde's work.",
};

const SUGGESTIONS = [
  "I'm hiring for a role",
  'I have a project in mind',
  'What does Kehinde work with?',
  'Is Kehinde available now?',
];

const MAX_LENGTH = 1000;
const STORAGE_KEY = 'kr-chat';
const PHONE = '(max-width: 639px)';

const newSessionId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');

// Turns links, email addresses and **bold** in a reply into real elements. Everything else stays plain text.
const TOKEN = /(https?:\/\/[^\s)]+[^\s).,!?]|[\w.+-]+@[\w-]+\.[\w.-]*\w|\*\*[^*]+\*\*)/g;
const formatText = (text: string): ReactNode[] =>
  text.split(TOKEN).map((part, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
    if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.includes('@') && !part.startsWith('http')) return <a key={index} href={`mailto:${part}`}>{part}</a>;
    return <a key={index} href={part} target="_blank" rel="noopener noreferrer">{part.replace(/^https?:\/\/(www\.)?/, '')}</a>;
  });

type Saved = { messages: Message[]; sessionId: string };

const load = (): Saved | null => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null') as Saved | null;
    return saved && Array.isArray(saved.messages) && saved.messages.length ? saved : null;
  } catch {
    return null;
  }
};

export const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [unread, setUnread] = useState(false);
  const [phone, setPhone] = useState(false);
  const sessionId = useRef('');
  const nextId = useRef(1);
  const openRef = useRef(open);
  const panelRef = useRef<HTMLElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);

  openRef.current = open;

  // Keep the conversation while the visitor moves around the site or reloads the page.
  useEffect(() => {
    const saved = load();
    if (!saved) return;
    setMessages(saved.messages);
    sessionId.current = saved.sessionId;
    nextId.current = Math.max(...saved.messages.map((message) => message.id)) + 1;
  }, []);

  useEffect(() => {
    if (messages.length < 2) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ messages, sessionId: sessionId.current }));
    } catch {
      // storage can be full or blocked; the chat still works without it
    }
  }, [messages]);

  useEffect(() => {
    if (!open) {
      // The button is hidden while the chat is open on phones, so focus it once it is back.
      if (returnFocus.current) toggleRef.current?.focus();
      returnFocus.current = false;
      return;
    }
    setUnread(false);
    // On phones, focusing straight away pops the keyboard over the greeting, so leave it to the visitor.
    if (!window.matchMedia(PHONE).matches) inputRef.current?.focus();
    else panelRef.current?.focus();
  }, [open]);

  useLayoutEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: messages.length > 1 ? 'smooth' : 'auto' });
  }, [messages, busy, open]);

  // Track whether the chat should behave as a full-screen modal (phones) or a floating panel.
  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // On phones the chat takes over the screen: the page behind cannot scroll, be tapped or take focus
  // until the chat is closed, and the panel always fits the space above the keyboard.
  useEffect(() => {
    const panel = panelRef.current;
    const chat = panel?.parentElement;
    if (!open || !phone || !panel || !chat) return;

    const { body, documentElement: root } = document;
    const scrollY = window.scrollY;
    const saved = { body: body.style.cssText, root: root.style.overscrollBehavior };
    Object.assign(body.style, { position: 'fixed', top: `-${scrollY}px`, left: '0', right: '0', width: '100%', overflow: 'hidden' });
    root.style.overscrollBehavior = 'none';

    const background = [...body.children].filter((element) => !element.contains(chat) && !element.hasAttribute('inert'));
    background.forEach((element) => element.setAttribute('inert', ''));

    const viewport = window.visualViewport;
    const fit = () => {
      if (!viewport) return;
      panel.style.height = `${viewport.height}px`;
      panel.style.top = `${viewport.offsetTop}px`;
    };
    fit();
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);

    return () => {
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      panel.style.removeProperty('height');
      panel.style.removeProperty('top');
      background.forEach((element) => element.removeAttribute('inert'));
      body.style.cssText = saved.body;
      root.style.overscrollBehavior = saved.root;
      window.scrollTo({ top: scrollY, behavior: 'instant' });
    };
  }, [open, phone]);

  // Grow the message box with its text, up to a few lines.
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 132)}px`;
  }, [draft, open]);

  const add = (from: Message['from'], text: string) =>
    setMessages((current) => [...current, { id: nextId.current++, from, text }]);

  const close = () => {
    returnFocus.current = true;
    setOpen(false);
  };

  const restart = () => {
    setMessages([GREETING]);
    setDraft('');
    sessionId.current = '';
    nextId.current = 1;
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // nothing to clear
    }
    inputRef.current?.focus();
  };

  const request = async (message: string) => {
    sessionId.current ||= newSessionId();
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
      if (!openRef.current) setUnread(true);
    }
  };

  const ask = (text: string) => {
    const message = text.trim();
    if (!message || busy) return;
    add('visitor', message);
    setDraft('');
    void request(message);
  };

  // Drops the error and sends the last question again.
  const retry = () => {
    const question = messages.findLast((message) => message.from === 'visitor');
    if (!question || busy) return;
    setMessages((current) => (current.at(-1)?.from === 'error' ? current.slice(0, -1) : current));
    void request(question.text);
  };

  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(draft);
  };

  const onInputKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      ask(draft);
    }
  };

  // While the chat fills the screen, Tab wraps around inside it instead of leaving the page.
  const onPanelKey = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab' || !phone || !panelRef.current) return;
    const items = panelRef.current.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], textarea, [tabindex="0"]');
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const started = messages.some((message) => message.from === 'visitor');
  const last = messages.at(-1);
  const remaining = MAX_LENGTH - draft.length;

  return (
    <div className={`chat${open ? ' is-open' : ''}`} onKeyDown={(event) => { if (event.key === 'Escape' && open) close(); }}>
      {open && (
        <section
          id="chat-panel"
          ref={panelRef}
          className="chat-panel"
          role="dialog"
          aria-label="Chat with Kehinde's AI assistant"
          aria-modal={phone || undefined}
          tabIndex={-1}
          onKeyDown={onPanelKey}
        >
          <header className="chat-head">
            <span className="chat-avatar" aria-hidden="true"><span className="brand-mark" /></span>
            <div className="chat-title">
              <strong>Ask about Kehinde</strong>
              <small className="mono"><i className="chat-dot" aria-hidden="true" /> AI assistant · online</small>
            </div>
            <div className="chat-actions">
              {started && (
                <button className="round-btn" type="button" onClick={restart} aria-label="Start a new conversation" title="New conversation">
                  <IconRefresh size={17} />
                </button>
              )}
              <button className="round-btn" type="button" onClick={close} aria-label="Close chat"><IconX size={18} /></button>
            </div>
          </header>

          <div className="chat-log" ref={logRef} role="log" aria-live="polite" tabIndex={0} aria-label="Conversation">
            <p className="chat-intro mono">Can make mistakes · <Link href="/contact" onClick={close}>Contact Kehinde</Link></p>
            {messages.map((message, index) => {
              const previous = messages[index - 1];
              const grouped = previous && (previous.from === message.from || (previous.from !== 'visitor' && message.from !== 'visitor'));
              return (
                <div key={message.id} className={`chat-row chat-row--${message.from}${grouped ? ' is-grouped' : ''}`}>
                  {message.from !== 'visitor' && !grouped && <span className="chat-label mono">Assistant</span>}
                  {message.from === 'visitor' && !grouped && <span className="chat-label mono">You</span>}
                  <p className={`chat-msg chat-msg--${message.from}`}>
                    {message.from === 'assistant' ? formatText(message.text) : message.text}
                    {message.from === 'error' && <> Or <Link href="/contact" onClick={close}>send a message</Link>.</>}
                  </p>
                  {message.from === 'error' && message.id === last?.id && !busy && (
                    <button className="chat-retry mono" type="button" onClick={retry}><IconRefresh size={14} aria-hidden="true" /> Try again</button>
                  )}
                </div>
              );
            })}
            {busy && (
              <div className="chat-row chat-row--assistant">
                <p className="chat-msg chat-msg--assistant chat-typing">
                  <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
                  <span className="visually-hidden">Assistant is typing</span>
                </p>
              </div>
            )}
          </div>

          {!started && (
            <div className="chat-suggest" role="group" aria-label="Suggested questions">
              {SUGGESTIONS.map((suggestion) => (
                <button key={suggestion} className="chip" type="button" onClick={() => ask(suggestion)} disabled={busy}>
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form className="chat-form" onSubmit={send}>
            <div className="chat-field">
              <label className="visually-hidden" htmlFor="chat-input">Your message</label>
              <textarea
                id="chat-input"
                ref={inputRef}
                rows={1}
                maxLength={MAX_LENGTH}
                value={draft}
                placeholder="Ask about roles, projects or skills"
                enterKeyHint="send"
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={onInputKey}
              />
              <button className="chat-send" type="submit" disabled={busy || !draft.trim()} aria-label="Send">
                <IconArrowUp size={18} stroke={2.2} />
              </button>
            </div>
            <p className={`chat-hint mono${remaining <= 150 ? ' is-count' : ''}`} aria-live="polite">
              {remaining <= 150 ? `${remaining} characters left` : <><kbd>Enter</kbd> to send · <kbd>Shift</kbd>+<kbd>Enter</kbd> new line</>}
            </p>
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
        {open ? <IconX size={18} aria-hidden="true" /> : <IconMessageCircle size={18} aria-hidden="true" />}
        <span>{open ? 'Close chat' : 'Ask AI'}</span>
        {unread && !open && <i className="chat-badge"><span className="visually-hidden">New reply</span></i>}
      </button>
    </div>
  );
};
