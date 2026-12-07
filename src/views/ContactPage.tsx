'use client';

import { useState, type FormEvent } from 'react';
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

export const ContactPage = () => {
  const [copied, setCopied] = useState(false);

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

        <form onSubmit={sendMessage}>
          <div className="field-row">
            <label><span>Your name</span><input name="name" type="text" placeholder="Ada Lovelace" autoComplete="name" required /></label>
            <label><span>Email address</span><input name="email" type="email" placeholder="ada@company.com" autoComplete="email" required /></label>
          </div>
          <label>
            <span>What are you looking to build?</span>
            <select name="project" defaultValue="">
              <option value="" disabled>Select a project type</option>
              <option>Product interface</option>
              <option>Frontend development</option>
              <option>Full-stack web application</option>
              <option>Backend / API development</option>
              <option>Something else</option>
            </select>
          </label>
          <label><span>Tell me about it</span><textarea name="message" placeholder="A little context and where you need help..." rows={6} required /></label>
          <button className="btn" type="submit">Open email draft <IconSend size={18} /></button>
          <p className="small">This opens your email app with everything filled in. You stay in control of the final message.</p>
        </form>
      </div>
    </PageWrapper>
  );
};
