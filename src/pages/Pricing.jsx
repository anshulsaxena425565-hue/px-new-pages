import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import "./Pricing.css";

const plans = [
  {
    name: "Lite", rate: 26,
    description: "A free plan for social sellers and small stores using one channel.",
    channels: "1 e-commerce channel", labels: "Limited",
    support: "Phone, email and chat", icon: "parcel"
  },
  {
    name: "Professional", rate: 20, businessRate: 7,
    description: "For sellers managing orders across marketplaces and online stores.",
    channels: "Multiple e-commerce channels", labels: "Unlimited",
    support: "Priority support from a shared team", icon: "van"
  },
  {
    name: "Enterprise",
    description: "For businesses that need custom integrations and a dedicated contact.",
    channels: "Custom integrations", labels: "Unlimited",
    support: "Dedicated account manager", icon: "warehouse"
  }
];

function Plan({ plan, business }) {
  const rate = business ? plan.businessRate : plan.rate;
  const featured = plan.businessRate && !business;
  return (
    <article className={featured ? "plan featured" : "plan"}>
      <div className="plan-intro">
        <div className="plan-heading">
          <div>
            {featured && <span className="plan-badge">★ Popular</span>}
            <h2>{plan.name}</h2>
          </div>
          <span className={`plan-art ${plan.icon}`} aria-hidden="true" />
        </div>
        <p>{business ? "For businesses shipping goods to retailers, distributors and other businesses." : plan.description}</p>
        <div className="plan-rate">
          {rate ? <><strong>₹{rate}</strong> per {business ? "kg" : "500 g"}</> : <strong className="plan-custom">Custom pricing</strong>}
        </div>
        <a className={`btn ${featured || business ? "btn-primary" : "btn-secondary"}`}
           href="https://seller.parcelx.in/register" aria-label={`Get started with ${plan.name}`}>
          Get started <span aria-hidden="true">→</span>
        </a>
      </div>
      <ul>
        <li>{plan.channels}</li>
        <li>{plan.labels} label customisation</li>
        <li>{plan.support}</li>
        <li>Automatic order sync</li>
        <li>Domestic shipping</li>
      </ul>
    </article>
  );
}

const comparison = [
  ["Store integrations", "channels"],
  ["Label customisation", "labels"],
  ["Support", "support"],
];

function PlanComparison({ business }) {
  const [volume, setVolume] = useState(250);
  const format = rate => "₹" + (volume * rate).toLocaleString("en-IN");
  const unit = business ? "1 kg" : "500 g";
  const [lite, pro] = plans;

  return (
    <section className="plan-compare" id="compare-plans" aria-labelledby="compare-title">
      <div className="plan-calculator">
        <div>
          <h2 id="compare-title">What would you pay?</h2>
          <p>Estimate monthly shipping for {unit} parcels.</p>
          <label htmlFor="parcel-count">Parcels per month <output htmlFor="parcel-count">{volume.toLocaleString("en-IN")}</output></label>
          <input id="parcel-count" type="range" min="1" max="2000" value={volume}
            onChange={event => setVolume(event.target.valueAsNumber)} />
          <div className="volume-scale" aria-hidden="true"><span>1</span><span>2,000</span></div>
        </div>
        <div className="plan-totals" aria-live="polite">
          {!business && <div>Lite <strong>{format(lite.rate)}</strong></div>}
          <div>Professional <strong>{format(business ? pro.businessRate : pro.rate)}</strong></div>
          <p>{business ? `Based on ₹${pro.businessRate} per kg` :
            `${format(lite.rate - pro.rate)} less with Professional at these rates`}</p>
        </div>
      </div>
      <small>Illustration only. Each parcel uses the listed {unit} rate. Actual shipping charges may vary.{!business && " Enterprise rates are custom."}</small>
      {!business && (
        <details>
          <summary>Compare plan features</summary>
          <div className="plan-matrix">
            <div>{plans.map(plan => <b key={plan.name}>{plan.name}</b>)}</div>
            {comparison.map(([label, field]) => (
              <div key={field}>
                <strong>{label}</strong>
                {plans.map(plan => <span key={plan.name}>{plan[field]}</span>)}
              </div>
            ))}
          </div>
          <p>All three plans include domestic shipping and automatic order sync.</p>
        </details>
      )}
    </section>
  );
}

export default function Pricing() {
  const [business, setBusiness] = useState(() => {
    try { return localStorage.getItem("pricingType") === "yearly"; }
    catch { return false; }
  });

  function choose(value) {
    setBusiness(value);
    // Keep existing sellers’ preferences compatible with the original switch.
    try { localStorage.setItem("pricingType", value ? "yearly" : "monthly"); }
    catch { /* Storage may be disabled. The selection still works for this visit. */ }
  }

  return (
    <main className="px-pricing">
      <Helmet><title>Shipping Plans &amp; Pricing | ParcelX</title></Helmet>
      <section className="plan-hero">
        <h1>Your shipping. <em>Your plan.</em></h1>
        <p>Choose how you ship, then compare rates and support.</p>
        <div className="plan-switch" data-business={business} role="group" aria-label="Shipping type">
          <button type="button" aria-pressed={!business} onClick={() => choose(false)}>B2C <span>To customers</span></button>
          <button type="button" aria-pressed={business} onClick={() => choose(true)}>B2B <span>To businesses</span></button>
        </div>
        <a className="plan-skip" href="#compare-plans">Estimate monthly shipping ↓</a>
      </section>
      <section className="plan-list" aria-label="Shipping plans" aria-live="polite">
        {plans.filter(plan => !business || plan.businessRate).map(plan =>
          <Plan key={plan.name + business} plan={plan} business={business} />
        )}
      </section>
      <PlanComparison business={business} />
      <div className="plan-help">
        <div>
          <h2>Need help choosing a plan?</h2>
          <p>Tell us what you ship and where you sell. Our team can help you compare options.</p>
        </div>
        <Link to="/contact-us">Talk to our team <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}
