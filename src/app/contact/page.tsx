import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/contact-form";
import ContactSidebar from "@/components/contact-sidebar";
import { CurrencySelector } from "@/components/currency-provider";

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
          <Link className="nav-link" href="/services">Services</Link>
          <Link className="nav-link" href="/portfolio">Portfolio</Link>
          <span className="nav-link nav-link-active" aria-current="page">Contact</span>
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
        <Link className="header-cta" href="/">Back to portfolio</Link>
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
        <ContactSidebar />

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
