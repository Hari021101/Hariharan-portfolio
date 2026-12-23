import React, { useState, useRef, useEffect } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  Copy,
  Check,
  Download,
  Send,
  MessageSquare,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
const REQUEST_TIMEOUT_MS = WEB3FORMS_ACCESS_KEY ? 10000 : 25000;

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [sendLabel, setSendLabel] = useState('Sending...');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot anti-spam field
  });
  const [formStatus, setFormStatus] = useState(null);
  const slowTimerRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    return () => {
      if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  const triggerCopied = (key) => {
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const handleCopy = async (e, text, key) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      triggerCopied(key);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      triggerCopied(key);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formStatus) setFormStatus(null);
  };

  const buildMailBody = () => {
    const lines = [
      formData.message.trim(),
      '',
      '---',
      `From: ${formData.name.trim() || 'Portfolio Visitor'}`,
    ];
    if (formData.email.trim()) {
      lines.push(`Reply-To: ${formData.email.trim()}`);
    }
    return lines.join('\n');
  };

  const getMailtoUrl = () => {
    const subject =
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim() || 'Visitor'}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMailBody())}`;
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    if (isSending) return;

    // Silent ignore for bots filling the hidden honeypot
    if (formData.website) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim() || `New Portfolio Message from ${name || 'Visitor'}`;
    const message = formData.message.trim();

    if (!name) {
      setFormStatus({ type: 'error', text: 'Please enter your name.' });
      return;
    }

    if (!email || !EMAIL_PATTERN.test(email)) {
      setFormStatus({ type: 'error', text: 'Please enter a valid email address so I can reply.' });
      return;
    }

    if (!message) {
      setFormStatus({ type: 'error', text: 'Please enter your message before sending.' });
      return;
    }

    setIsSending(true);
    setSendLabel('Sending...');
    setFormStatus(null);

    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    slowTimerRef.current = setTimeout(() => {
      setSendLabel('Delivering to inbox...');
    }, 2500);

    try {
      let response;

      if (WEB3FORMS_ACCESS_KEY) {
        response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            from_name: name,
            name,
            email,
            replyto: email,
            subject,
            message,
            botcheck: '',
          }),
          signal: controller.signal,
        });
      } else {
        response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
            message,
          }),
          signal: controller.signal,
        });
      }

      const data = await response.json().catch(() => ({}));
      const isSuccess =
        response.ok && (data.success === true || data.success === 'true');
      const serverMessage = typeof data.message === 'string' ? data.message : '';

      if (isSuccess) {
        setFormStatus({
          type: 'success',
          text: `Message sent! Thank you, ${name} — it has been delivered to my inbox.`,
        });
        setFormData({ name: '', email: '', subject: '', message: '', website: '' });
      } else if (serverMessage.toLowerCase().includes('activat')) {
        setFormStatus({
          type: 'info',
          text: `Please confirm the one-time activation email sent to ${PROFILE.email}, then try again.`,
          showFallback: true,
        });
      } else {
        setFormStatus({
          type: 'error',
          text:
            serverMessage ||
            'Could not send automatically right now. Please use the email app link or copy the message below.',
          showFallback: true,
        });
      }
    } catch (err) {
      const timedOut = err && err.name === 'AbortError';
      setFormStatus({
        type: 'error',
        text: timedOut
          ? 'The mail server took too long to respond. Please try again or use your email app below.'
          : 'Network error while sending message. Please try again or use your email app below.',
        showFallback: true,
      });
    } finally {
      clearTimeout(timeoutId);
      if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
      abortRef.current = null;
      setIsSending(false);
    }
  };

  const handleCopyInquiry = async () => {
    const formatted = [
      `To: ${PROFILE.email}`,
      `Subject: ${formData.subject.trim() || 'Portfolio Inquiry'}`,
      '',
      buildMailBody(),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      triggerCopied('inquiry');
      setFormStatus({ type: 'success', text: 'Message copied to clipboard!' });
    } catch {
      setFormStatus({ type: 'error', text: 'Could not copy automatically. Please copy manually.' });
    }
  };

  const contactLinks = [
    {
      key: 'email',
      label: 'Business Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      isExternal: false,
      canCopy: true,
      copyValue: PROFILE.email,
    },
    {
      key: 'phone',
      label: 'Contact Phone',
      value: PROFILE.phoneDisplay,
      href: `tel:${PROFILE.phoneRaw}`,
      icon: Phone,
      isExternal: false,
      canCopy: true,
      copyValue: PROFILE.phoneRaw,
    },
    {
      key: 'location',
      label: 'Location',
      value: PROFILE.location,
      href: null,
      icon: MapPin,
      isExternal: false,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: PROFILE.githubHandle,
      href: PROFILE.githubUrl,
      icon: GitHubIcon,
      isExternal: true,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: PROFILE.linkedinHandle,
      href: PROFILE.linkedinUrl,
      icon: LinkedInIcon,
      isExternal: true,
    },
  ];

  return (
    <div className="contact-section-wrapper reveal-on-scroll reveal-slide-right">
      <div className="education-header-flex">
        <h3 className="sub-panel-heading">
          Direct <span className="text-gradient">Channels</span>
        </h3>
        <a
          href={PROFILE.resumeUrl}
          download={PROFILE.resumeFileName}
          className="btn-data-reload"
          title="Download Resume PDF"
        >
          <Download size={13} />
          <span>Resume PDF</span>
        </a>
      </div>

      <div className="glass-panel contact-info">
        {contactLinks.map((item) => {
          const Icon = item.icon;
          const isCopied = copiedKey === item.key;

          const content = (
            <>
              <div className="contact-icon" aria-hidden="true">
                <Icon size={20} />
              </div>
              <div className="contact-details">
                <div className="contact-label">{item.label}</div>
                <div className="contact-val">{item.value}</div>
              </div>
              {item.canCopy && (
                <button
                  type="button"
                  className={`contact-copy-btn ${isCopied ? 'copied' : ''}`}
                  onClick={(e) => handleCopy(e, item.copyValue, item.key)}
                  title={isCopied ? 'Copied to clipboard!' : `Copy ${item.label}`}
                  aria-label={`Copy ${item.label}`}
                >
                  {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  <span className="copy-tooltip">{isCopied ? 'Copied!' : 'Copy'}</span>
                </button>
              )}
              {item.isExternal && <ExternalLink size={16} className="contact-external-icon" />}
            </>
          );

          if (item.href) {
            return (
              <a
                key={item.key}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                className="contact-item"
              >
                {content}
              </a>
            );
          }

          return (
            <div key={item.key} className="contact-item contact-item-static">
              {content}
            </div>
          );
        })}
      </div>

      {/* Direct Message Form (delivers straight to email inbox via FormSubmit) */}
      <form className="glass-panel contact-composer" onSubmit={handleSendEmail} noValidate>
        <div className="composer-header">
          <MessageSquare size={18} className="composer-icon" />
          <div>
            <h4 className="composer-title">Send a Quick Note</h4>
            <p className="composer-subtitle">
              Send a message directly to my inbox — I&apos;ll reply to the email you provide.
            </p>
          </div>
        </div>

        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={handleInputChange}
          tabIndex={-1}
          autoComplete="off"
          className="composer-honeypot"
          aria-hidden="true"
        />

        <div className="composer-row-2">
          <label className="composer-field">
            <span>Your Name</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              autoComplete="name"
              disabled={isSending}
              required
            />
          </label>
          <label className="composer-field">
            <span>Your Email</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              autoComplete="email"
              disabled={isSending}
              required
            />
          </label>
        </div>

        <label className="composer-field">
          <span>Subject</span>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            disabled={isSending}
          />
        </label>

        <label className="composer-field">
          <span>Message</span>
          <textarea
            name="message"
            rows="3"
            value={formData.message}
            onChange={handleInputChange}
            disabled={isSending}
            required
          />
        </label>

        {formStatus && (
          <div
            className={`composer-status ${formStatus.type}`}
            role="status"
            aria-live="polite"
          >
            <div className="composer-status-row">
              {formStatus.type === 'success' ? (
                <CheckCircle2 size={16} className="composer-status-icon" />
              ) : (
                <AlertCircle size={16} className="composer-status-icon" />
              )}
              <span>{formStatus.text}</span>
            </div>
            {formStatus.showFallback && (
              <a href={getMailtoUrl()} className="composer-fallback-link">
                Open pre-filled message in your email app →
              </a>
            )}
          </div>
        )}

        <div className="composer-actions">
          <button
            type="submit"
            className="btn btn-primary btn-glow composer-submit"
            disabled={isSending}
          >
            {isSending ? (
              <>
                <Loader2 size={15} className="spin-icon" />
                <span>{sendLabel}</span>
              </>
            ) : (
              <>
                <Send size={15} />
                <span>Send Message</span>
              </>
            )}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCopyInquiry}
            disabled={isSending}
          >
            {copiedKey === 'inquiry' ? <Check size={15} /> : <Copy size={15} />}
            <span>{copiedKey === 'inquiry' ? 'Copied!' : 'Copy Message'}</span>
          </button>
        </div>

        <p className="composer-hint">
          Prefer your own mail app?{' '}
          <a href={getMailtoUrl()} className="composer-inline-link">
            Open in Email App
          </a>
        </p>
      </form>
    </div>
  );
}
