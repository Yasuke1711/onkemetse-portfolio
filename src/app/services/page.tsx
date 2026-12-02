import type { Metadata } from "next";
import Link from "next/link";
import { CurrencySelector } from "@/components/currency-provider";
import PricingCards from "@/components/pricing-cards";
import { projectSteps, serviceOffers } from "@/data/services";

export const metadata: Metadata = {
  title: "Services | Onkemetse Khavara",
  description: "Website development, web applications, AI integrations and software prototyping by Onkemetse Khavara.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Onkemetse Khavara",
    description: "Explore development services, website starting prices and the project process.",
    url: "https://onkemetse-portfolio.vercel.app/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main className="services-page">
      <header className="site-header glass-header contact-page-header route-page-header">
        <Link className="wordmark" href="/" aria-label="Onkemetse home">Onkemetse <span>Khavara</span></Link>
        <nav className="main-nav contact-page-nav" aria-label="Main navigation">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="/#about">About</Link>
          <span className="nav-link nav-link-active" aria-current="page">Services</span>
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

      <section className="contact-page-hero services-page-hero">
        <div className="contact-page-hero-inner">
          <p className="eyebrow"><Link href="/">HOME</Link><span>/</span> SERVICES</p>
          <h1>Useful work.<br /><em>Built around the problem.</em></h1>
          <p className="contact-page-lede">I work across websites, web applications and software. The right starting point depends on what needs to work better, who will use it and what the project needs to achieve.</p>
          <div className="contact-page-meta"><span>01 / WEBSITES</span><span>02 / APPLICATIONS</span><span>03 / AI &amp; PROTOTYPES</span></div>
        </div>
      </section>

      <div className="services-page-content">
        <section className="services-offerings" aria-labelledby="services-offerings-heading">
          <div className="services-section-heading">
            <div><p className="eyebrow">WHAT I CAN HELP BUILD</p><h2 id="services-offerings-heading">Different problems.<br /><em>Different kinds of work.</em></h2></div>
            <p>Each project starts with the intended outcome. I will recommend a sensible scope rather than force an idea into a package that does not fit.</p>
          </div>
          <div className="service-offering-grid">
            {serviceOffers.map((service) => (
              <article className="service-offering-card" key={service.number}>
                <span className="service-offering-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="service-process-section" aria-labelledby="service-process-heading">
          <div className="services-section-heading">
            <div><p className="eyebrow">HOW A PROJECT MOVES</p><h2 id="service-process-heading">A clear route from<br /><em>brief to handover.</em></h2></div>
            <p>The proposal is where the exact deliverables, schedule and price are agreed. The enquiry is a starting conversation, not a commitment to a fixed package.</p>
          </div>
          <div className="service-process-grid">
            {projectSteps.map((step) => (
              <article className="service-process-card" key={step.number}>
                <span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-pricing-section" aria-labelledby="service-pricing-heading">
          <div className="services-section-heading">
            <div><p className="eyebrow">WEBSITE PROJECTS</p><h2 id="service-pricing-heading">A useful starting point<br /><em>for the investment.</em></h2></div>
            <p>These packages apply to website projects. Custom applications, integrations and research prototypes are estimated after the requirements are understood.</p>
          </div>
          <PricingCards />
          <p className="services-terms-note">Prices displayed outside BWP are indicative conversions from the Pula base price and are rounded for readability. The final proposal confirms the project price and agreed payment currency. <Link href="/terms">Read the project terms.</Link></p>
        </section>

        <section className="services-cta">
          <div>
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>Let&apos;s work out<br /><em>what it needs.</em></h2>
            <p>Share the idea, the people it is for and what you need it to do. I will review the brief and recommend a useful next step.</p>
          </div>
          <Link className="button button-dark" href="/contact">Start a project enquiry <span aria-hidden="true">↗</span></Link>
        </section>
      </div>

      <footer className="site-footer contact-page-footer">
        <Link className="wordmark" href="/">Onkemetse <span>Khavara</span></Link>
        <p>Independent developer · Design, development and software.</p>
        <Link href="/terms" className="back-to-top">PROJECT TERMS</Link>
        <span className="footer-year">© {new Date().getFullYear()} Onkemetse Khavara</span>
      </footer>
    </main>
  );
}
