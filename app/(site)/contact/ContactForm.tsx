"use client";

import { useRef, useState, type FormEvent } from "react";

const PICKS = ["Website / landing page", "Web app / dashboard", "Fix / improve existing site", "Other / question"];

type Status = { kind: "idle" | "sending" | "sent" | "error"; text: string };

/** Posts to /api/contact, which forwards the message to Discord. */
export default function ContactForm() {
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });
  const message = useRef<HTMLTextAreaElement>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus({ kind: "sending", text: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: data.get("subject"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Failed to send message.");
      form.reset();
      setSubject("");
      setStatus({ kind: "sent", text: "Sent. Thanks for writing, I'll get back to you soon." });
    } catch (error) {
      setStatus({
        kind: "error",
        text: `Couldn't send it: ${error instanceof Error ? error.message : "something went wrong."}`,
      });
    }
  }

  const sending = status.kind === "sending";

  return (
    <form className="form" onSubmit={onSubmit}>
      {/* Honeypot: bots fill it, people never see it. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" required maxLength={100} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required maxLength={254} autoComplete="email" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="subject">
          Subject <span className="field-opt">(optional)</span>
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          maxLength={200}
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="e.g. Website / landing page"
        />
        <div className="picks" role="group" aria-labelledby="picks-label">
          <span id="picks-label">Or pick one:</span>
          {PICKS.map((pick) => (
            <button
              key={pick}
              type="button"
              className="pick"
              aria-pressed={subject === pick}
              onClick={() => {
                setSubject(pick);
                message.current?.focus();
              }}
            >
              {pick}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          ref={message}
          id="message"
          name="message"
          required
          maxLength={5000}
          rows={8}
          placeholder={
            "A few bullets is perfect:\n- What are you building?\n- Must-haves (features/pages)\n- Deadline (if any)\n- Budget range (optional)\n- Links (examples, docs, repo, current site)"
          }
        />
      </div>

      <div className="form-foot">
        <button type="submit" className="send" disabled={sending}>
          {sending ? "Sending…" : "Send message"}
        </button>
        <p className={`form-status form-status--${status.kind}`} role="status">
          {status.text}
        </p>
      </div>
      <p className="fineprint">No spam. Your message goes straight to me. I usually reply within 24–48 hours.</p>
    </form>
  );
}
