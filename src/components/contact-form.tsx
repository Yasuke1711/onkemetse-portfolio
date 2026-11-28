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
        <h3>Thank you for the project brief.</h3>
        <p>Your details are safely with me. I’ll review the scope and reply by email with the clearest next step.</p>
        <button className="success-reset" type="button" onClick={reset}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-intro">
        <p className="eyebrow">PROJECT ENQUIRY</p>
        <p>Share what you have in mind. These details help me recommend the right package and prepare a useful estimate before we speak.</p>
        <span>Usually takes 3–4 minutes · Choose “Not sure” whenever you need guidance.</span>
      </div>

      <section className="form-section" aria-labelledby="enquiry-contact-heading">
        <div className="form-section-heading">
          <span className="form-section-number">01</span>
          <div>
            <h3 id="enquiry-contact-heading">Your details</h3>
            <p>Where I can reach you.</p>
          </div>
        </div>
        <div className="form-field-grid">
          <label className="form-field">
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

          <label className="form-field">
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
        </div>
      </section>

      <section className="form-section" aria-labelledby="enquiry-project-heading">
        <div className="form-section-heading">
          <span className="form-section-number">02</span>
          <div>
            <h3 id="enquiry-project-heading">The project</h3>
            <p>What are we building, and where are you starting from?</p>
          </div>
        </div>
        <div className="form-field-grid">
          <label className="form-field">
            What are you looking to build?
            <select name="projectType" defaultValue="Business website" required>
              <option>Business website</option>
              <option>Hotel / guesthouse website</option>
              <option>Restaurant website</option>
              <option>Online store</option>
              <option>Web application</option>
              <option>Portfolio / personal website</option>
              <option>Something else</option>
            </select>
            <ValidationError field="projectType" errors={state.errors} className="contact-field-error" />
          </label>

          <label className="form-field">
            Is this a new website or an update?
            <select name="projectStage" defaultValue="" required>
              <option value="" disabled>Select one</option>
              <option>Brand-new website</option>
              <option>Redesign or rebuild of an existing website</option>
              <option>Add features to my existing website</option>
              <option>Not sure yet</option>
            </select>
          </label>

          <label className="form-field form-field-span">
            Existing website address <span className="form-optional">Optional · for redesigns or updates</span>
            <input
              name="currentWebsite"
              type="url"
              placeholder="https://yourwebsite.com"
              maxLength={500}
            />
          </label>
        </div>
      </section>

      <section className="form-section" aria-labelledby="enquiry-package-heading">
        <div className="form-section-heading">
          <span className="form-section-number">03</span>
          <div>
            <h3 id="enquiry-package-heading">Choose a starting package</h3>
            <p>These are starting prices in Botswana pula. The final quote depends on the agreed scope.</p>
          </div>
        </div>
        <fieldset className="form-choice-fieldset">
          <legend className="form-visually-hidden">Which package are you interested in?</legend>
          <div className="package-options">
            <label className="package-option">
              <input type="radio" name="package" value="Starter — from P2,500+" required />
              <span className="package-option-content">
                <span className="package-option-top"><b>Starter</b><strong>From P2,500+</strong></span>
                <span className="package-option-description">A focused, professional website for a small business.</span>
              </span>
            </label>
            <label className="package-option">
              <input type="radio" name="package" value="Business — from P6,000+" />
              <span className="package-option-content">
                <span className="package-option-top"><b>Business</b><strong>From P6,000+</strong></span>
                <span className="package-option-description">More pages, richer content and additional functionality.</span>
              </span>
            </label>
            <label className="package-option">
              <input type="radio" name="package" value="Custom — from P9,000+" />
              <span className="package-option-content">
                <span className="package-option-top"><b>Custom</b><strong>From P9,000+</strong></span>
                <span className="package-option-description">A more involved website shaped around your requirements.</span>
              </span>
            </label>
            <label className="package-option package-option-unsure">
              <input type="radio" name="package" value="Not sure — recommend a package" />
              <span className="package-option-content">
                <span className="package-option-top"><b>Help me choose</b><strong>Recommend one</strong></span>
                <span className="package-option-description">I have an idea, but would like guidance on the right scope.</span>
              </span>
            </label>
          </div>
        </fieldset>
      </section>

      <section className="form-section" aria-labelledby="enquiry-scope-heading">
        <div className="form-section-heading">
          <span className="form-section-number">04</span>
          <div>
            <h3 id="enquiry-scope-heading">Project scope</h3>
            <p>A little more detail helps me understand the work involved.</p>
          </div>
        </div>

        <div className="form-field-grid">
          <label className="form-field">
            Approximately how many pages do you need?
            <select name="pageCount" defaultValue="" required>
              <option value="" disabled>Select an estimate</option>
              <option>One page / landing page</option>
              <option>2–5 pages</option>
              <option>6–10 pages</option>
              <option>11 or more pages</option>
              <option>Not sure yet</option>
            </select>
          </label>

          <label className="form-field">
            Domain status
            <select name="domainStatus" defaultValue="Not sure yet">
              <option>I already own a domain</option>
              <option>I need help choosing or registering one</option>
              <option>Not sure yet</option>
            </select>
          </label>

          <fieldset className="form-choice-fieldset form-field-span">
            <legend>What should the website be able to do? <span className="form-optional">Select all that apply</span></legend>
            <div className="feature-options">
              <label className="feature-option"><input type="checkbox" name="features" value="Contact forms and lead enquiries" /><span>Contact forms and lead enquiries</span></label>
              <label className="feature-option"><input type="checkbox" name="features" value="Bookings and appointment requests" /><span>Bookings and appointment requests</span></label>
              <label className="feature-option"><input type="checkbox" name="features" value="Online store and payments" /><span>Online store and payments</span></label>
              <label className="feature-option"><input type="checkbox" name="features" value="Product or service catalogue" /><span>Product or service catalogue</span></label>
              <label className="feature-option"><input type="checkbox" name="features" value="Blog, news or articles" /><span>Blog, news or articles</span></label>
              <label className="feature-option"><input type="checkbox" name="features" value="Gallery or project portfolio" /><span>Gallery or project portfolio</span></label>
              <label className="feature-option"><input type="checkbox" name="features" value="Customer accounts or member area" /><span>Customer accounts or member area</span></label>
              <label className="feature-option"><input type="checkbox" name="features" value="Third-party integrations or automation" /><span>Third-party integrations or automation</span></label>
            </div>
          </fieldset>

          <fieldset className="form-choice-fieldset form-field-span">
            <legend>What do you already have ready? <span className="form-optional">Select all that apply</span></legend>
            <div className="feature-options">
              <label className="feature-option"><input type="checkbox" name="contentReady" value="Logo and brand identity" /><span>Logo and brand identity</span></label>
              <label className="feature-option"><input type="checkbox" name="contentReady" value="Written website content" /><span>Written website content</span></label>
              <label className="feature-option"><input type="checkbox" name="contentReady" value="Photos or product images" /><span>Photos or product images</span></label>
              <label className="feature-option"><input type="checkbox" name="contentReady" value="Need help preparing content or brand assets" /><span>I need help preparing some or all of these</span></label>
            </div>
          </fieldset>

          <label className="form-field form-field-span">
            Reference websites or examples <span className="form-optional">Optional · links help communicate the style you like</span>
            <input
              name="referenceLinks"
              type="text"
              placeholder="Paste one or more website links"
              maxLength={1200}
            />
          </label>
        </div>
      </section>

      <section className="form-section" aria-labelledby="enquiry-planning-heading">
        <div className="form-section-heading">
          <span className="form-section-number">05</span>
          <div>
            <h3 id="enquiry-planning-heading">Budget and timing</h3>
            <p>So the recommendation fits your expectations.</p>
          </div>
        </div>
        <div className="form-field-grid">
          <label className="form-field">
            What budget range have you set aside?
            <select name="budgetRange" defaultValue="" required>
              <option value="" disabled>Select a range</option>
              <option>Below P2,500</option>
              <option>P2,500–P5,999</option>
              <option>P6,000–P8,999</option>
              <option>P9,000 or more</option>
              <option>Not sure yet / need guidance</option>
            </select>
            <span className="form-field-hint">Ranges are in BWP. International clients can choose “Not sure” and mention their currency in the brief.</span>
          </label>

          <label className="form-field">
            When would you like to launch?
            <select name="timeline" defaultValue="" required>
              <option value="" disabled>Select a timeframe</option>
              <option>As soon as reasonably possible</option>
              <option>Within 2–4 weeks</option>
              <option>Within 1–2 months</option>
              <option>In 3 months or later</option>
              <option>Flexible / still planning</option>
            </select>
          </label>

          <label className="form-field form-field-span">
            Tell me about the idea
            <textarea
              name="message"
              rows={5}
              placeholder="Who is the website for? What should visitors be able to do? Are there any important details or requirements I should know?"
              minLength={20}
              maxLength={4000}
              required
            />
            <ValidationError field="message" errors={state.errors} className="contact-field-error" />
          </label>
        </div>
      </section>

      <input type="hidden" name="subject" value="New portfolio project enquiry" />

      <label className="contact-honeypot" aria-hidden="true">
        Company website
        <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <button className="button button-dark form-submit" type="submit" disabled={state.submitting}>
        {state.submitting ? "Sending project brief…" : "Send project brief"}
      </button>

      <p className="contact-privacy-note">
        Your details are sent securely through Formspree and used to review and respond to your project enquiry. A starting package is not a final quote; the price is confirmed after the scope is agreed.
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
