"use client";

import { ValidationError, useForm } from "@formspree/react";

const FORMSPREE_FORM_ID = "mbgoekge";

export default function ContactForm() {
  const [state, handleSubmit, reset] = useForm(FORMSPREE_FORM_ID);

  if (state.succeeded) {
    return (
      <div className="contact-form-success" role="status" aria-live="polite">
        <div className="success-mark" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <circle className="success-mark-circle" cx="24" cy="24" r="21" />
            <path className="success-mark-tick" d="m14 24.5 6.5 6.5L34.5 17" />
          </svg>
        </div>
        <p className="eyebrow">ENQUIRY RECEIVED</p>
        <h3>Thank you for getting in touch.</h3>
        <p>Your message is safely with me. I’ll review it and get back to you by email.</p>
        <button className="success-reset" type="button" onClick={reset}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          name="name"
          type="text"
          placeholder="Your name"
          autoComplete="name"
          maxLength={100}
          required
        />
        <ValidationError field="name" errors={state.errors} className="contact-field-error" />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          maxLength={254}
          required
        />
        <ValidationError field="email" errors={state.errors} className="contact-field-error" />
      </label>

      <label>
        What are you looking to build?
        <select name="projectType" defaultValue="Business website" required>
          <option>Business website</option>
          <option>Hotel / guesthouse website</option>
          <option>Restaurant website</option>
          <option>Online store</option>
          <option>Web application</option>
          <option>Something else</option>
        </select>
        <ValidationError field="projectType" errors={state.errors} className="contact-field-error" />
      </label>

      <label>
        Tell me a little about it
        <textarea
          name="message"
          rows={4}
          placeholder="A few details about your project…"
          minLength={10}
          maxLength={4000}
          required
        />
        <ValidationError field="message" errors={state.errors} className="contact-field-error" />
      </label>

      <input type="hidden" name="subject" value="New portfolio enquiry" />

      <label className="contact-honeypot" aria-hidden="true">
        Company website
        <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <button className="button button-dark form-submit" type="submit" disabled={state.submitting}>
        {state.submitting ? "Sending…" : "Send an enquiry"}
      </button>

      <p className="contact-privacy-note">
        Your details are sent securely through Formspree and used to respond to your enquiry.
      </p>

      {state.errors && (
        <div className="form-status" role="alert" aria-live="polite">
          <ValidationError errors={state.errors} />
          <p>Please check the details above and try again. You can also email me at darynnparker@gmail.com.</p>
        </div>
      )}
    </form>
  );
}
