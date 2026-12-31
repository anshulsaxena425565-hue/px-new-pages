import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import "./Pricing.css";
import { Icon } from "@iconify/react";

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

function trackGlow({ currentTarget: card, clientX, clientY, pointerType }) {
  if (pointerType !== "mouse") return;
  const { left, top } = card.getBoundingClientRect();
  card.style.setProperty("--glow-position", `${clientX - left}px ${clientY - top}px`);
}

function Plan({ plan, business }) {
  const rate = business ? plan.businessRate : plan.rate;
  const featured = plan.businessRate && !business;
  return (
    <article className={featured ? "plan featured" : "plan"}
      onPointerEnter={trackGlow} onPointerMove={trackGlow}
      onPointerLeave={event => event.currentTarget.style.removeProperty("--glow-position")}>
      <div className="plan-intro">
        <div className="plan-heading">
          <div>
            {featured && <span className="plan-badge"><Icon icon="ph:star-fill" aria-hidden="true" /> Popular</span>}
            <h2>{plan.name}</h2>
          </div>
          <span className={`plan-art ${plan.icon}`} aria-hidden="true" />
        </div>
        <p>{business ? "For businesses shipping goods to retailers, distributors and other businesses." : plan.description}</p>
        <div className="plan-rate">
          {rate ? <><strong>₹{rate}</strong> per {business ? "kg" : "500 g"}</> : <strong className="plan-custom">Custom pricing</strong>}
        </div>
        <a className="plan-action"
           href="https://seller.parcelx.in/register" aria-label={`Get started with ${plan.name}`}>
          Get started <Icon className="plan-arrow" icon="ph:arrow-right" aria-hidden="true" />
        </a>
      </div>
      <ul>
        <li><Icon className="plan-check" icon="ph:check-circle-fill" aria-hidden="true" />{plan.channels}</li>
        <li><Icon className="plan-check" icon="ph:check-circle-fill" aria-hidden="true" />{plan.labels} label customisation</li>
        <li><Icon className="plan-check" icon="ph:check-circle-fill" aria-hidden="true" />{plan.support}</li>
        <li><Icon className="plan-check" icon="ph:check-circle-fill" aria-hidden="true" />Automatic order sync</li>
        <li><Icon className="plan-check" icon="ph:check-circle-fill" aria-hidden="true" />Domestic shipping</li>
      </ul>
    </article>
  );
}

const comparison = [
  ["Store integrations", "channels"],
  ["Label customisation", "labels"],
  ["Support", "support"],
];

function PlanComparison() {
  return (
    <details className="plan-compare">
      <summary>Compare plan features <Icon className="plan-caret" icon="ph:caret-down" aria-hidden="true" /></summary>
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
      </section>
      <section className="plan-list" aria-label="Shipping plans" aria-live="polite">
        {plans.filter(plan => !business || plan.businessRate).map(plan =>
          <Plan key={plan.name + business} plan={plan} business={business} />
        )}
      </section>
      {!business && <PlanComparison />}
      <div className="plan-help">
        <div>
          <h2>Need help choosing a plan?</h2>
          <p>Tell us what you ship and where you sell. Our team can help you compare options.</p>
        </div>
        <Link to="/contact-us">Talk to our team <Icon icon="ph:arrow-up-right" aria-hidden="true" /></Link>
      </div>
    </main>
  );
}
