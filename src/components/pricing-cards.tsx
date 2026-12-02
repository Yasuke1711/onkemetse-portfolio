"use client";

import { startingPackages } from "@/data/services";
import { useCurrency } from "@/components/currency-provider";

function startingPrice(value: string) {
  if (value === "Rate unavailable" || value === "Converting…" || value.toLowerCase().includes("request")) return value;
  return value + "+";
}

export default function PricingCards() {
  const { currency, formatPrice, rateDate, rateState } = useCurrency();

  return (
    <div className="pricing-panel">
      <div className="pricing-head">
        <div>
          <p className="eyebrow">Website starting prices</p>
          <h3>Clear scope. Clear terms.</h3>
          <p className="pricing-intro">These are starting points for website projects, not fixed quotes. Applications, AI integrations and custom software are scoped separately.</p>
        </div>
      </div>
      <div className="price-grid">
        {startingPackages.map((item, index) => (
          <article className={"price-card" + (index === 0 ? " price-card-featured" : "")} key={item.name}>
            <p className="price-label">{item.name}</p>
            <p className="price-amount">{startingPrice(formatPrice(item.amount))}</p>
            <p className="price-description">{item.description}</p>
            <p className="price-bwp">{currency === "BWP" ? "Botswana pula" : "Base price: P" + item.amount.toLocaleString("en-BW") + " BWP"}</p>
          </article>
        ))}
      </div>
      <div className="pricing-footnote">
        <span>{currency === "BWP" ? "Base prices are shown in Botswana pula." : rateState === "ready" ? "Converted from BWP for guidance and rounded to readable price points." : "Exchange-rate conversion is unavailable at the moment. You can still request a quote."}</span>
        <span>{rateState === "ready" && rateDate ? "Rate feed updated " + rateDate + " · " : ""}<a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">Exchange-rate source</a></span>
      </div>
      <div className="payment-terms">
        <div className="payment-terms-title">
          <span className="payment-icon">50/50</span>
          <div><p className="eyebrow">Payment terms</p><h4>Half to begin. Half before handover.</h4></div>
        </div>
        <div className="payment-steps">
          <div><b>01 · 50% deposit</b><span>Confirms the booking and starts the project.</span></div>
          <div><b>02 · 50% final payment</b><span>Due after the agreed work is complete and approved, before final handover.</span></div>
        </div>
      </div>
    </div>
  );
}
