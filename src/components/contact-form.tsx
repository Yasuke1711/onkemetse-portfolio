"use client";

import { ValidationError, useForm } from "@formspree/react";
import { useRef, useState } from "react";
import { useCurrency } from "@/components/currency-provider";

const FORMSPREE_FORM_ID = "mbgoekge";
const formSteps = ["Details", "Project", "Package", "Scope", "Timing"];

export default function ContactForm() {
  const [state, handleSubmit, reset] = useForm(FORMSPREE_FORM_ID);
  const [step, setStep] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const { currency, formatPrice, formatRange, rateDate } = useCurrency();

  const displayStartingPrice = (amount: number) => {
    const price = formatPrice(amount);
    if (price === "Rate unavailable" || price === "Converting…" || price.toLowerCase().includes("request")) return price;
    return price + "+";
  };

  const moveNext = () => {
    const currentSection = formRef.current?.querySelector<HTMLElement>(`[data-form-step="${step}"]`);
    const invalidField = currentSection?.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      "input:invalid, select:invalid, textarea:invalid",
    );

    if (invalidField) {
      invalidField.reportValidity();
      return;
    }

    setStep((current) => Math.min(current + 1, formSteps.length - 1));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const moveBack = () => {
    setStep((current) => Math.max(current - 1, 0));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const startAnother = () => {
    setStep(0);
    reset();
  };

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
        <button className="success-reset" type="button" onClick={startAnother}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
      <input type="hidden" name="displayCurrency" value={currency} />
      <input type="hidden" name="baseCurrency" value="BWP" />
      <input type="hidden" name="exchangeRateUpdated" value={rateDate ?? "Unavailable"} />
      <div className="form-progress" aria-label={`Project enquiry step ${step + 1} of ${formSteps.length}`}>
        <div className="form-progress-heading">
          <span className="form-progress-kicker">PROJECT INTAKE</span>
          <strong><span>{String(step + 1).padStart(2, "0")}</span> / 05 <i>{formSteps[step]}</i></strong>
        </div>
        <div
          className="form-progress-track"
          role="progressbar"
          aria-label="Enquiry completion"
          aria-valuemin={1}
          aria-valuemax={5}
          aria-valuenow={step + 1}
        >
          <span style={{ width: `${((step + 1) / formSteps.length) * 100}%` }} />
        </div>
        <ol className="form-progress-steps">
          {formSteps.map((label, index) => (
            <li
              className={index === step ? "form-progress-step form-progress-step-active" : index < step ? "form-progress-step form-progress-step-complete" : "form-progress-step"}
              aria-current={index === step ? "step" : undefined}
              key={label}
            >
              <span>{index < step ? "✓" : String(index + 1).padStart(2, "0")}</span>
              <b>{label}</b>
            </li>
          ))}
        </ol>
      </div>
      <div className="form-intro">
        <p className="eyebrow">PROJECT ENQUIRY</p>
        <p>Share what you have in mind. These details help me recommend the right package and prepare a useful estimate before we speak.</p>
        <span>Usually takes 3–4 minutes · Choose “Not sure” whenever you need guidance.</span>
      </div>

      <section className="form-section" data-form-step={0} hidden={step !== 0} aria-labelledby="enquiry-contact-heading">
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

      <section className="form-section" data-form-step={1} hidden={step !== 1} aria-labelledby="enquiry-project-heading">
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

      <section className="form-section" data-form-step={2} hidden={step !== 2} aria-labelledby="enquiry-package-heading">
        <div className="form-section-heading">
          <span className="form-section-number">03</span>
          <div>
            <h3 id="enquiry-package-heading">Choose a starting package</h3>
            <p>These are starting prices displayed in {currency}. Botswana pula remains the base currency; the final quote depends on the agreed scope.</p>
          </div>
        </div>
        <fieldset className="form-choice-fieldset">
          <legend className="form-visually-hidden">Which package are you interested in?</legend>
          <div className="package-options">
            <label className="package-option">
              <input type="radio" name="package" value={"Starter — base P2,500+ BWP; indicative " + displayStartingPrice(2500) + " " + currency} required />
              <span className="package-option-content">
                <span className="package-option-top"><b>Starter</b><strong>From {displayStartingPrice(2500)}</strong></span>
                <span className="package-option-description">A focused, professional website for a small business.</span>
              </span>
            </label>
            <label className="package-option">
              <input type="radio" name="package" value={"Business — base P6,000+ BWP; indicative " + displayStartingPrice(6000) + " " + currency} />
              <span className="package-option-content">
                <span className="package-option-top"><b>Business</b><strong>From {displayStartingPrice(6000)}</strong></span>
                <span className="package-option-description">More pages, richer content and additional functionality.</span>
              </span>
            </label>
            <label className="package-option">
              <input type="radio" name="package" value={"Custom — base P9,000+ BWP; indicative " + displayStartingPrice(9000) + " " + currency} />
              <span className="package-option-content">
                <span className="package-option-top"><b>Custom</b><strong>From {displayStartingPrice(9000)}</strong></span>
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

      <section className="form-section" data-form-step={3} hidden={step !== 3} aria-labelledby="enquiry-scope-heading">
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

      <section className="form-section" data-form-step={4} hidden={step !== 4} aria-labelledby="enquiry-planning-heading">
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
              <option value={"BWP P2,500–P5,999; display " + currency + " " + formatRange(2500, 5999)}>{formatRange(2500, 5999)}</option>
              <option value={"BWP P6,000–P8,999; display " + currency + " " + formatRange(6000, 8999)}>{formatRange(6000, 8999)}</option>
              <option value={"BWP P9,000 or more; display " + currency + " " + displayStartingPrice(9000)}>{displayStartingPrice(9000)} or more</option>
              <option>Not sure yet / need guidance</option>
            </select>
            <span className="form-field-hint">Ranges follow your selected display currency. The underlying amounts remain in BWP and are included in this enquiry.</span>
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
          <label className="form-terms-acceptance form-field-span">
            <input type="checkbox" name="termsAcknowledged" value="I have read the project terms" required />
            <span>I have read the <a href="/terms" target="_blank" rel="noreferrer">project terms</a> and understand that displayed package prices are starting points, not final quotations.</span>
          </label>
        </div>
      </section>

      <input type="hidden" name="subject" value="New portfolio project enquiry" />

      <label className="contact-honeypot" aria-hidden="true">
        Company website
        <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="form-step-actions">
        <button className="form-step-back" type="button" onClick={moveBack} disabled={step === 0}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5m0 0 6 6m-6-6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Back
        </button>
        {step < formSteps.length - 1 ? (
          <button className="button button-dark form-step-next" type="button" onClick={moveNext}>
            Continue
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        ) : (
          <button className="button button-dark form-submit" type="submit" disabled={state.submitting}>
            {state.submitting ? "Sending project brief…" : "Send project brief"}
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        )}
      </div>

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
