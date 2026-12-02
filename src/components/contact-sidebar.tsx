"use client";

import Link from "next/link";
import { startingPackages } from "@/data/services";
import { useCurrency } from "@/components/currency-provider";

function startingPrice(value: string) {
  if (value === "Rate unavailable" || value === "Converting…" || value.toLowerCase().includes("request")) return value;
  return value + "+";
}

export default function ContactSidebar() {
  const { currency, formatPrice } = useCurrency();
  return (
    <aside className="contact-page-aside">
      <div className="contact-aside-block">
        <p className="eyebrow">STARTING PACKAGES</p>
        <h2>A useful place<br />to begin.</h2>
        <p className="contact-aside-copy">Website starting prices are shown in {currency}. Converted prices are indicative; the final quotation follows the agreed scope.</p>
        <div className="contact-package-list">
          {startingPackages.map((item, index) => (
            <div className="contact-package-row" key={item.name}>
              <span className="contact-package-index">0{index + 1}</span>
              <div>
                <div className="contact-package-heading"><b>{item.name}</b><strong>{startingPrice(formatPrice(item.amount))}</strong></div>
                <p>{item.description}</p>
                {currency !== "BWP" && <small className="contact-package-base">Base: P{item.amount.toLocaleString("en-BW")} BWP</small>}
              </div>
            </div>
          ))}
        </div>
        <Link className="contact-aside-terms-link" href="/services">View services and package details</Link>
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
        <Link href="/terms" className="contact-aside-terms-link">Read project terms</Link>
      </div>
    </aside>
  );
}
