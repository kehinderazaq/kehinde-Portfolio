import { useState, type FormEvent } from 'react';
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconCheck,
  IconCopy,
  IconMail,
  IconMapPin,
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
      eyebrow="Start a conversation"
      title="Let’s build something useful."
      subtitle="Have a product idea, a front-end that needs more care, or a team that could use another thoughtful developer? My inbox is open."
      number="05"
    >
      <section className="contact-grid">
        <div className="contact-sidebar">
          <div className="contact-sidebar__lead">
            <p className="eyebrow">Direct line</p>
            <a href={`mailto:${portfolioConfig.email}`}>{portfolioConfig.email}<IconArrowUpRight size={24} /></a>
            <button type="button" onClick={copyEmail}>
              {copied ? <IconCheck size={17} /> : <IconCopy size={17} />}
              {copied ? 'Copied to clipboard' : 'Copy email address'}
            </button>
          </div>
          <div className="contact-facts">
            <div><IconMapPin size={21} /><span><small>Based in</small><strong>{portfolioConfig.location}</strong></span></div>
            <div><IconMail size={21} /><span><small>Availability</small><strong>{portfolioConfig.availability}</strong></span></div>
          </div>
          <div className="contact-socials">
            <a href={portfolioConfig.socials.github} target="_blank" rel="noreferrer"><IconBrandGithub size={20} /> GitHub</a>
            <a href={portfolioConfig.socials.linkedin} target="_blank" rel="noreferrer"><IconBrandLinkedin size={20} /> LinkedIn</a>
          </div>
          <p className="contact-note">I usually respond within 1–2 working days. No forms disappearing into a database—this opens a properly addressed email in your own mail app.</p>
        </div>

        <form className="contact-form" onSubmit={sendMessage}>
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
          <label>
            <span>Tell me about it</span>
            <textarea name="message" placeholder="A little context, the problem you’re solving, and where you need help…" rows={7} required />
          </label>
          <button className="button contact-form__submit" type="submit">Open email draft <IconSend size={18} /></button>
          <p>By sending this, your email app will open with everything pre-filled. You stay in control of the final message.</p>
        </form>
      </section>
    </PageWrapper>
  );
};
