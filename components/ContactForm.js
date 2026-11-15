"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState({ type: "idle", message: "" });

  async function submitEnquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus({ type: "submitting", message: "Sending your enquiry…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || "We could not send your enquiry.");
      form.reset();
      setStatus({ type: "success", message: "Thank you. Your enquiry has been received and our team will follow up." });
    } catch (error) {
      setStatus({ type: "error", message: `${error.message} Please try again or email Ntonomoreen@christshandsskill.org.` });
    }
  }

  return (
    <form className="contact-form-card" onSubmit={submitEnquiry}>
      <h2>Send an enquiry</h2>
      <p>
        Tell us what you are interested in and the right person will follow up.
        Partnership enquiries reach the same team — choose “Partnership or
        sponsorship” below.
      </p>

      <div className="contact-form-grid">
        <label>
          <span>Name *</span>
          <input id="contact-name" name="name" type="text" required />
        </label>
        <label>
          <span>Email *</span>
          <input name="email" type="email" required />
        </label>
        <label className="contact-form-wide">
          <span>
            Organization <small>(optional)</small>
          </span>
          <input id="contact-organization" name="organization" type="text" />
        </label>
        <label className="contact-form-wide">
          <span>What is your enquiry about?</span>
          <select
            id="contact-enquiry-type"
            name="enquiryType"
            defaultValue="General enquiry"
          >
            <option>General enquiry</option>
            <option>Partnership or sponsorship</option>
            <option>Donations and giving</option>
            <option>Media enquiry</option>
            <option>Volunteering</option>
            <option>Something else</option>
          </select>
        </label>
        <label className="contact-form-wide">
          <span>Message *</span>
          <textarea id="contact-message" name="message" rows="7" required />
        </label>
        <label className="contact-honeypot" aria-hidden="true">
          <span>Website</span>
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button className="contact-submit" type="submit" disabled={status.type === "submitting"}>
        {status.type === "submitting" ? "Sending…" : "Send enquiry"}
        <ArrowUpRight size={15} weight="bold" />
      </button>
      {status.message && <p className={`contact-form-status ${status.type}`} role="status">{status.message}</p>}
      <small className="contact-privacy-note">
        Fields marked * are required. We use your details only to reply to this
        enquiry. Your message is sent directly to Christ’s Hands Centre.
      </small>
    </form>
  );
}
