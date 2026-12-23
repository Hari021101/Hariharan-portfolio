import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  Copy,
  Check,
  Download,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);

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
    </div>
  );
}
