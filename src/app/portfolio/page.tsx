import type { Metadata } from "next";
import Link from "next/link";
import { CurrencySelector } from "@/components/currency-provider";
import { PortfolioExplorer } from "@/components/project-showcase";

export const metadata: Metadata = {
  title: "Portfolio | Onkemetse Khavara",
  description: "Explore independent website concepts across hospitality, restaurants, retail, construction, professional services and more by Onkemetse Khavara.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portfolio | Onkemetse Khavara",
    description: "A collection of independent website concepts, each exploring a different business and digital experience.",
    url: "https://onkemetse-portfolio.vercel.app/portfolio",
    type: "website",
  },
};

export default function PortfolioPage() {
  return (
    <main className="portfolio-page">
      <header className="site-header glass-header contact-page-header route-page-header">
        <Link className="wordmark" href="/" aria-label="Onkemetse home">Onkemetse <span>Khavara</span></Link>
        <nav className="main-nav contact-page-nav" aria-label="Main navigation">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="/#about">About</Link>
          <Link className="nav-link" href="/services">Services</Link>
          <span className="nav-link nav-link-active" aria-current="page">Portfolio</span>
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
      <section className="contact-page-hero portfolio-page-hero">
        <div className="contact-page-hero-inner">
          <p className="eyebrow"><Link href="/">HOME</Link><span>/</span> PORTFOLIO</p>
          <h1>Website concepts.<br /><em>Different directions.</em></h1>
          <p className="contact-page-lede">
            A collection of self-initiated websites, each exploring a different business, audience and digital experience. Browse the concepts, filter by industry and visit the live demonstrations.
          </p>
          <div className="contact-page-meta">
            <span>01 / ALL CONCEPTS</span>
            <span>02 / FILTER BY INDUSTRY</span>
            <span>03 / LIVE DEMONSTRATIONS</span>
          </div>
        </div>
      </section>
      <PortfolioExplorer />
      <footer className="site-footer contact-page-footer">
        <Link className="wordmark" href="/">Onkemetse <span>Khavara</span></Link>
        <p>Independent developer · Design, development and software.</p>
        <Link href="/services" className="back-to-top">VIEW SERVICES</Link>
        <span className="footer-year">© {new Date().getFullYear()} Onkemetse Khavara</span>
      </footer>
    </main>
  );
}
