"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { useState } from "react";

export default function NewsletterForm() {
  const [status, setStatus] = useState({ type: "idle", message: "" });

  async function subscribe(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus({ type: "submitting", message: "Subscribing…" });

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || "We couldn’t complete your signup.");
      form.reset();
      setStatus({ type: "success", message: payload.message || "Thank you for subscribing." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    }
  }

  return (
    <div className="footer-newsletter">
      <h3>Stay connected</h3>
      <p>Get news, stories, and updates from our work delivered to your inbox.</p>
      <form onSubmit={subscribe}>
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <input id="newsletter-email" name="email" type="email" autoComplete="email" placeholder="Email address" aria-describedby="newsletter-status" required />
        <label className="newsletter-honeypot" aria-hidden="true">
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <button type="submit" disabled={status.type === "submitting"}>
          {status.type === "submitting" ? "Subscribing…" : "Subscribe"}
          <ArrowRight size={17} weight="bold" aria-hidden="true" />
        </button>
      </form>
      <p id="newsletter-status" className={`newsletter-status ${status.type}`} role="status" aria-live="polite">{status.message}</p>
    </div>
  );
}
