import React, { useState } from "react";
import { CONTACT } from "../data/portfolioContext";

export function ContactWindow({ onClose }) {
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sendResult, setSendResult] = useState(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setCopyMessage("Email address copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyMessage("Could not copy email address automatically.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setSendResult(null);

    try {
      const res = await fetch("/api/send-mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: senderName.trim(),
          senderEmail: senderEmail.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setSendResult({
          ok: true,
          text: `Email delivered to ${CONTACT.email}!`,
        });
        setSenderName("");
        setSenderEmail("");
        setSubject("");
        setMessage("");
      } else {
        setSendResult({
          ok: false,
          text: data.error || "Could not send email via SMTP.",
        });
      }
    } catch {
      setSendResult({
        ok: false,
        text: "API server is not reachable. Start it with `npm run server` or use your mail client.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="xp-sysdialog">
      <div className="xp-sysdialog-header">
        <div className="xp-sysdialog-icon" aria-hidden="true">
          <svg viewBox="0 0 40 40" width="38" height="38">
            <circle cx="20" cy="20" r="18" fill="#2b71e3" stroke="#0b3b8c" strokeWidth="2" />
            <text x="20" y="27" textAnchor="middle" fill="#fff" fontFamily="Georgia, serif" fontWeight="bold" fontSize="22">
              i
            </text>
          </svg>
        </div>
        <div>
          <p className="xp-sysdialog-title">Rithyam Pathak — Contact Properties</p>
          <p className="xp-muted">Send an actual SMTP email directly to {CONTACT.email} or use links below:</p>
        </div>
      </div>

      <fieldset className="xp-fieldset">
        <legend>Direct Channels</legend>
        <ul className="xp-contact-list">
          <li>
            <span className="xp-contact-label">Email:</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <button type="button" className="xp-btn xp-btn-sm" onClick={handleCopy}>
              {copied ? "Copied!" : "Copy"}
            </button>
          </li>
          <li>
            <span className="xp-contact-label">Phone:</span>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          </li>
          <li>
            <span className="xp-contact-label">LinkedIn:</span>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
              {CONTACT.linkedinLabel}
            </a>
          </li>
          <li>
            <span className="xp-contact-label">GitHub:</span>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
              {CONTACT.githubLabel}
            </a>
          </li>
        </ul>
        <p className="sr-only" aria-live="polite">
          {copyMessage}
        </p>
      </fieldset>

      <form className="xp-fieldset xp-mail-form" onSubmit={handleSubmit}>
        <legend>Send Direct SMTP Mail</legend>
        <div className="xp-form-row">
          <div>
            <label htmlFor="xp-mail-name">Your Name:</label>
            <input
              id="xp-mail-name"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Jane Doe"
            />
          </div>
          <div>
            <label htmlFor="xp-mail-email">Your Email:</label>
            <input
              id="xp-mail-email"
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="jane@company.com"
              required
            />
          </div>
        </div>
        <label htmlFor="xp-mail-subject">Subject:</label>
        <input
          id="xp-mail-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Backend Engineer Opportunity"
          required
        />
        <label htmlFor="xp-mail-body">Message:</label>
        <textarea
          id="xp-mail-body"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Hi Rithyam, let's connect..."
          required
        />

        {sendResult && (
          <div className={`xp-status-banner ${sendResult.ok ? "is-ok" : "is-err"}`} role="status">
            {sendResult.text}
          </div>
        )}

        <div className="xp-dialog-actions">
          <button type="submit" className="xp-btn xp-btn-primary" disabled={sending}>
            {sending ? "Sending..." : "Send Email"}
          </button>
          <button type="button" className="xp-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
