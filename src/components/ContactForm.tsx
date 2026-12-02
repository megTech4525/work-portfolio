"use client";

import { useState } from "react";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="form-card form-success" role="status">
        <div className="success-icon" aria-hidden="true">✓</div>
        <h3>Message sent</h3>
        <p>Thanks for reaching out. I&apos;ll get back to you by email soon.</p>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus({ kind: "idle" })}>
          Send another
        </button>
      </div>
    );
  }

  const sending = status.kind === "sending";

  return (
    <form className="form-card contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Jane Doe" />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="jane@company.com" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Tell me about your project, role or idea…" />
      </div>

      {/* Honeypot for bots: hidden from people and screen readers */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-hp">Leave this field empty</label>
        <input id="cf-hp" name="bot_trap_x7" type="text" tabIndex={-1} autoComplete="new-password" data-lpignore="true" data-1p-ignore />
      </div>

      <div className="form-footer">
        <p className={`form-status ${status.kind === "error" ? "is-error" : ""}`} role="alert" aria-live="polite">
          {status.kind === "error" ? status.message : "I usually reply within 24 hours."}
        </p>
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? (
            <>
              <span className="spinner" aria-hidden="true" /> Sending…
            </>
          ) : (
            "Send message →"
          )}
        </button>
      </div>
    </form>
  );
}
