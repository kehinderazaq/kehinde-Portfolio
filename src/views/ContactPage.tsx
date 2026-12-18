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

const PROJECT_TYPES = [
  'Product interface',
  'Frontend development',
  'Full-stack web application',
  'Backend / API development',
  'Something else',
] as const;

export const ContactPage = () => {
  const [copied, setCopied] = useState(false);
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

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const project = String(data.get('project') ?? 'A new project');
    const message = String(data.get('message') ?? '');
    const subject = encodeURIComponent(`${project} — enquiry from ${name}`);
    const body = encodeURIComponent(`Hi Kehinde,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${portfolioConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <PageWrapper
      eyebrow="Contact"
      title="Let's build something useful."
      subtitle="Have a product idea, or a team that needs another developer? My inbox is open."
    >
      <a className="contact-mail" href={`mailto:${portfolioConfig.email}`}>
        {portfolioConfig.email}<IconArrowUpRight size={44} aria-hidden="true" />
      </a>

      <div className="contact-grid">
        <div className="facts">
          <div><span className="mono">Based in</span><strong style={{ fontWeight: 500 }}>{portfolioConfig.location}</strong></div>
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
                Start a project
              </span>
              <span className="mono">Usually replies within 24h</span>
            </div>
            <h2 id={formHeadingId} className="contact-form-title">Send a brief</h2>
          </div>

          <form className="contact-form" onSubmit={sendMessage} aria-labelledby={formHeadingId}>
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
              <legend>What are you looking to build?</legend>
              <div className="project-options">
                {PROJECT_TYPES.map((type) => (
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
                placeholder="A little context and where you need help..."
                rows={5}
                required
              />
            </div>

            <div className="contact-form-foot">
              <button className="btn contact-submit" type="submit">
                Open email draft <IconSend size={18} aria-hidden="true" />
              </button>
              <p className="small">
                This opens your email app with everything filled in. You stay in control of the final message.
              </p>
            </div>
          </form>
        </section>
      </div>
    </PageWrapper>
  );
};
