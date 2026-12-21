'use client';

import { useId, useState, type FormEvent } from 'react';
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconCheck,
  IconCopy,
  IconSend,
} from '@tabler/icons-react';
import { PageWrapper } from '../components/PageWrapper';
import { portfolioConfig } from '../store/portfolioData';

const ENQUIRY_TYPES = [
  'Job offer or contract role',
  'Frontend development',
  'Full-stack web application',
  'Backend / API development',
  'n8n automation / AI agent',
  'Something else',
] as const;

export const ContactPage = () => {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [draftHref, setDraftHref] = useState('');
  const formHeadingId = useId();
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  const copyEmail = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(portfolioConfig.email);
    } else {
      const input = document.createElement('textarea');
      input.value = portfolioConfig.email;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error);
      }
      form.reset();
      setStatus('sent');
    } catch (reason) {
      const subject = encodeURIComponent(`${fields.project ?? 'New message'} — enquiry from ${fields.name}`);
      const body = encodeURIComponent(`Hi Kehinde,\n\n${fields.message}\n\nFrom: ${fields.name}\nEmail: ${fields.email}`);
      setDraftHref(`mailto:${portfolioConfig.email}?subject=${subject}&body=${body}`);
      setError((reason instanceof Error && !(reason instanceof TypeError) && reason.message) || 'Your message could not be sent.');
      setStatus('error');
    }
  };

  return (
    <PageWrapper
      eyebrow="Contact"
      title="Offer me a role, or bring me a project."
      subtitle="Hiring? Tell me about the team and the role. Building something? Tell me what it needs to do. Both come straight to me."
    >
      <a className="contact-mail" href={`mailto:${portfolioConfig.email}`}>
        {portfolioConfig.email}<IconArrowUpRight size={44} aria-hidden="true" />
      </a>

      <div className="contact-grid">
        <div className="facts">
          <div><span className="mono">Based in</span><strong style={{ fontWeight: 500 }}>{portfolioConfig.location} · remote or hybrid</strong></div>
          <div><span className="mono">Phone</span><a href={portfolioConfig.phoneHref}>{portfolioConfig.phone}</a></div>
          <div><span className="mono">Availability</span><strong style={{ fontWeight: 500 }}>{portfolioConfig.availability}</strong></div>
          <div>
            <span className="mono">Elsewhere</span>
            <a href={portfolioConfig.socials.github} target="_blank" rel="noreferrer"><IconBrandGithub size={18} /> GitHub</a>
            <a href={portfolioConfig.socials.linkedin} target="_blank" rel="noreferrer"><IconBrandLinkedin size={18} /> LinkedIn</a>
          </div>
          <button className="copy-btn" type="button" onClick={copyEmail}>
            {copied ? <IconCheck size={17} /> : <IconCopy size={17} />}
            {copied ? 'Copied' : 'Copy email address'}
          </button>
        </div>

        <section className="contact-form-card" aria-labelledby={formHeadingId}>
          <div className="contact-form-head">
            <div className="contact-form-meta">
              <span className="contact-badge">
                <i className="status-dot" aria-hidden="true" />
                Roles and projects
              </span>
              <span className="mono">Usually replies within 24h</span>
            </div>
            <h2 id={formHeadingId} className="contact-form-title">Start the conversation</h2>
          </div>

          <form className="contact-form" onSubmit={sendMessage} aria-labelledby={formHeadingId}>
            <div className="visually-hidden" aria-hidden="true">
              <label>Website <input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor={nameId}>
                  Your name <span className="req" aria-hidden="true">*</span>
                </label>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  placeholder="Ada Lovelace"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor={emailId}>
                  Email address <span className="req" aria-hidden="true">*</span>
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  placeholder="ada@company.com"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                />
              </div>
            </div>

            <fieldset className="project-fieldset">
              <legend>What brings you here?</legend>
              <div className="project-options">
                {ENQUIRY_TYPES.map((type) => (
                  <label key={type} className="project-option">
                    <input className="visually-hidden" type="radio" name="project" value={type} />
                    <span className="project-option-label">{type}</span>
                    <span className="project-radio" aria-hidden="true" />
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor={messageId}>
                Tell me about it <span className="req" aria-hidden="true">*</span>
              </label>
              <textarea
                id={messageId}
                name="message"
                placeholder="The role and the team, or the project and where you need help..."
                rows={5}
                required
              />
            </div>

            <div className="contact-form-foot">
              <button className="btn contact-submit" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'} <IconSend size={18} aria-hidden="true" />
              </button>
              <p className="small" role="status">
                {status === 'sent' && 'Thanks, your message has been sent. I will reply by email.'}
                {status === 'error' && <>{error} <a href={draftHref}>Send it from your email app instead</a>.</>}
              </p>
            </div>
          </form>
        </section>
      </div>
    </PageWrapper>
  );
};
