import type { Metadata } from "next";
import Link from "next/link";
import { CurrencySelector } from "@/components/currency-provider";

export const metadata: Metadata = {
  title: "Project Terms | Onkemetse Khavara",
  description: "An overview of how project scope, starting prices, payment and handover are approached.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Project Terms | Onkemetse Khavara",
    description: "Review the working terms that guide project enquiries and proposals.",
    url: "https://onkemetse-portfolio.vercel.app/terms",
    type: "website",
  },
};

const terms = [
  { number: "01", title: "Scope and written proposal", body: "The starting packages are reference points, not automatic quotes. Before work begins, the project proposal should identify the agreed deliverables, requirements, schedule and final price." },
  { number: "02", title: "Prices and currency", body: "Website package prices are maintained in Botswana pula (BWP). Other currencies are shown as indicative conversions for convenience and rounded to readable price points. The proposal confirms the amount and currency that will apply to the project." },
  { number: "03", title: "Payment schedule", body: "The standard payment structure is 50% to confirm the booking and begin the project, followed by the remaining 50% after the agreed work is complete and approved, before final handover." },
  { number: "04", title: "Changes to the agreed scope", body: "The proposal defines what is included. Requests that add to or materially change the agreed work should be discussed and approved separately; they may affect the price or schedule." },
  { number: "05", title: "Review and handover", body: "The work is reviewed against the agreed deliverables. Final handover takes place after the completed work is approved and the outstanding project payment has been settled." },
  { number: "06", title: "Project-specific details", body: "Items such as third-party services, ongoing maintenance, support arrangements, cancellation terms and ownership or licensing details should be stated in the project proposal where they apply." },
];

export default function TermsPage() {
  return (
    <main className="terms-page">
      <header className="site-header glass-header contact-page-header route-page-header">
        <Link className="wordmark" href="/" aria-label="Onkemetse home">Onkemetse <span>Khavara</span></Link>
        <nav className="main-nav contact-page-nav" aria-label="Main navigation">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="/#about">About</Link>
          <Link className="nav-link" href="/services">Services</Link>
          <Link className="nav-link" href="/portfolio">Portfolio</Link>
          <Link className="nav-link" href="/contact">Contact</Link>
        </nav>
        <CurrencySelector />
        <details className="route-mobile-menu">
          <summary aria-label="Open navigation menu">Menu</summary>
          <div>
            <Link href="/">Home</Link>
            <Link href="/#about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </details>
        <Link className="header-cta" href="/contact">Start a project</Link>
      </header>
      <section className="contact-page-hero terms-page-hero">
        <div className="contact-page-hero-inner">
          <p className="eyebrow"><Link href="/">HOME</Link><span>/</span> PROJECT TERMS</p>
          <h1>Clear expectations.<br /><em>Before the work begins.</em></h1>
          <p className="contact-page-lede">This page summarises the working principles used for project enquiries. The written proposal sets the exact terms for each engagement.</p>
        </div>
      </section>
      <div className="terms-content">
        <div className="terms-intro">
          <p className="eyebrow">WORKING AGREEMENT</p>
          <h2>What to expect<br /><em>when we work together.</em></h2>
          <p>Use this as a plain-language overview. It does not replace a project-specific proposal or a signed agreement; details that depend on the project should be confirmed in writing before work starts.</p>
        </div>
        <div className="terms-grid">
          {terms.map((item) => (
            <article className="terms-card" key={item.number}>
              <span>{item.number}</span><h3>{item.title}</h3><p>{item.body}</p>
            </article>
          ))}
        </div>
        <div className="terms-note">
          <b>A note on quotations</b>
          <p>Submitting an enquiry does not create a booking or guarantee a fixed price. A project only moves forward once its scope, schedule and commercial details have been discussed and agreed.</p>
        </div>
        <div className="terms-actions">
          <Link className="button button-dark" href="/contact">Start a project enquiry</Link>
          <Link className="text-link text-link-blue" href="/services">Back to services</Link>
        </div>
      </div>
      <footer className="site-footer contact-page-footer">
        <Link className="wordmark" href="/">Onkemetse <span>Khavara</span></Link>
        <p>Independent developer · Design, development and software.</p>
        <Link href="/services" className="back-to-top">VIEW SERVICES</Link>
        <span className="footer-year">© {new Date().getFullYear()} Onkemetse Khavara</span>
      </footer>
    </main>
  );
}
