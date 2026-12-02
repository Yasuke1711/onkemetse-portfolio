import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Start a Project | Onkemetse Khavara",
  description: "Share your website or software project requirements with Onkemetse Khavara. Choose a starting package and outline the scope, features, budget and timeline.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Start a Project | Onkemetse Khavara",
    description: "Tell me what you're planning to build and let's work out the right scope.",
    url: "https://onkemetse-portfolio.vercel.app/contact",
    type: "website",
  },
};

const packages = [
  {
    name: "Starter",
    price: "P2,500+",
    description: "A focused, professional website for a small business.",
  },
  {
    name: "Business",
    price: "P6,000+",
    description: "More pages, richer content and additional functionality.",
  },
  {
    name: "Custom",
    price: "P9,000+",
    description: "A more involved website shaped around your requirements.",
  },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <header className="site-header glass-header contact-page-header route-page-header">
        <Link className="wordmark" href="/" aria-label="Onkemetse home">
          Onkemetse <span>Khavara</span>
        </Link>
        <nav className="main-nav contact-page-nav" aria-label="Main navigation">
          <Link className="nav-link" href="/#home">Home</Link>
          <Link className="nav-link" href="/#about">About</Link>
          <Link className="nav-link" href="/#services">Services</Link>
          <Link className="nav-link" href="/#work">Portfolio</Link>
          <span className="nav-link nav-link-active" aria-current="page">Contact</span>
        </nav>
        <Link className="header-cta" href="/#contact">Back to portfolio</Link>
      </header>

      <section className="contact-page-hero">
        <div className="contact-page-hero-inner">
          <p className="eyebrow"><Link href="/">HOME</Link><span>/</span> PROJECT ENQUIRY</p>
          <h1>Tell me what<br /><em>you&apos;re planning.</em></h1>
          <p className="contact-page-lede">
            A little context goes a long way. Share the idea, the features you have in mind and the kind of investment you&apos;re considering. I&apos;ll review the brief and come back with a clear recommendation.
          </p>
          <div className="contact-page-meta">
            <span>01 / PROJECT DETAILS</span>
            <span>02 / SCOPE &amp; FEATURES</span>
            <span>03 / BUDGET &amp; TIMING</span>
          </div>
        </div>
      </section>

      <section className="contact-page-content" id="project-brief">
        <aside className="contact-page-aside">
          <div className="contact-aside-block">
            <p className="eyebrow">STARTING PACKAGES</p>
            <h2>A useful place<br />to begin.</h2>
            <p className="contact-aside-copy">These are starting prices in Botswana pula. The final quotation depends on the requirements we agree together.</p>
            <div className="contact-package-list">
              {packages.map((item, index) => (
                <div className="contact-package-row" key={item.name}>
                  <span className="contact-package-index">0{index + 1}</span>
                  <div>
                    <div className="contact-package-heading"><b>{item.name}</b><strong>{item.price}</strong></div>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-aside-block contact-process-block">
            <p className="eyebrow">WHAT HAPPENS NEXT</p>
            <ol className="contact-process-list">
              <li><span>01</span><div><b>I review the brief</b><p>I look over your goals, requested features and timing.</p></div></li>
              <li><span>02</span><div><b>We confirm the scope</b><p>I may ask a few follow-up questions before finalising the work.</p></div></li>
              <li><span>03</span><div><b>You receive a clear proposal</b><p>We agree deliverables, final pricing and the schedule before work begins.</p></div></li>
            </ol>
          </div>

          <div className="contact-aside-note">
            <span className="contact-aside-note-mark">50/50</span>
            <div><b>Clear payment terms</b><p>50% to begin, with the remaining 50% due after the agreed work is complete and approved, before final handover.</p></div>
          </div>

          <div className="contact-aside-direct">
            <span>Prefer email?</span>
            <a href="mailto:darynnparker@gmail.com">darynnparker@gmail.com</a>
            <small>Francistown, Botswana · Available worldwide</small>
          </div>
        </aside>

        <div className="contact-page-form">
          <ContactForm />
        </div>
      </section>

      <footer className="site-footer contact-page-footer">
        <Link className="wordmark" href="/">Onkemetse <span>Khavara</span></Link>
        <p>Independent developer · Design, development and software.</p>
        <Link href="/#contact" className="back-to-top">BACK TO PORTFOLIO <svg className="button-arrow-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></Link>
        <span className="footer-year">© {new Date().getFullYear()} Onkemetse Khavara</span>
      </footer>
    </main>
  );
}
