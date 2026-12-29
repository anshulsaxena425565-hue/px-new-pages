import { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import SecondaryBtn from "../component/btn/SecondaryBtn";
import animatedHero from "../images/ai-courier.gif";
import animatedWebp from "../images/ai-courier.webp";
import hero from "../images/ai-courier.jpg";
import "./CourierAllocation.css";

import PrimaryBtn from "../component/btn/PrimaryBtn";
import Client from "../component/Client";
import Faq from "../component/Faq";
import MainTestimonial from "../component/slider/MainTestimonial";
import shipping from "../images/slider-img-01.png";
import boxes from "../images/img-box-01.png";
import packing from "../images/img-box-02.png";
import delivery from "../images/img-box-03.png";

const register = "https://seller.parcelx.in/register";
const services = [
  ["Lowest cost", "Economy", 48, 4, "Save ₹47", "Arrives in four days for ₹47 less than Express."],
  ["Within 2 days", "Standard", 62, 2, "Save ₹33", "Meet your two-day deadline for less than Express."],
  ["Fastest", "Express", 95, 1, "1 day faster", "Arrives tomorrow for ₹33 more than Standard."],
];

const tools = [
  ["Courier network", "Find a partner that serves your buyer’s PIN code and supports the payment method they chose.", "/courier-partners"],
  ["Channel integration", "Bring orders from your online stores into ParcelX before choosing how to ship them.", "/channel-integration"],
  ["Branded tracking", "Give buyers a place to check delivery updates that looks and feels like your store.", "/custom-tracking"],
  ["COD settlements", "Plan your next stock purchase around cash collected at delivery.", "/cod-settlements"],
];

const guides = [
  [shipping, "Courier selection", "How to weigh a lower rate against an earlier delivery", "#compare"],
  [boxes, "Parcel size", "Check the volumetric weight of a bulky box", "/volumetric"],
  [packing, "Freight", "When to book a full truck or share the space", "/ftl-ptl"],
  [delivery, "Local delivery", "Explore same-day and next-day delivery with PaceX", "/pacex"],
];

const faqs = [
  { question: "What is AI courier allocation?", answer: "It helps you choose a courier for each order by comparing available services, shipping rates and estimated delivery times." },
  { question: "What details do I need?", answer: "Have the pickup and delivery PIN codes, parcel weight and dimensions ready. These details affect service availability and pricing." },
  { question: "Is the cheapest courier always the best choice?", answer: "For an urgent delivery, check the estimated arrival date first. For a flexible deadline, compare prices among the carriers that can meet it." },
  { question: "Why do courier options vary by order?", answer: "Coverage, weight limits and available services vary by carrier and route. A courier that accepts one parcel may not accept a larger one." },
  { question: "How can I follow a shipment after booking?", answer: "Open Tracking and enter the tracking number assigned to your shipment." },
];

const serviceIcons = [
  "M6 4h12M6 9h12M7 4a5 5 0 0 1 0 10H6l9 7",
  "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l4 2",
  "M14 2 4 14h7l-1 8 10-12h-7Z",
];

function CourierDemo() {
  const [choice, setChoice] = useState(1);
  const [, name, , , benefit, reason] = services[choice];
  return (
    <section id="compare" className="ai-demo" data-service={name} aria-labelledby="ai-compare-title">
      <div>
        <span className="ai-label">Courier comparison</span>
        <h2 id="ai-compare-title">Speed or <span>savings?</span></h2>
        <p>Pick a priority to find the best rate for your 500 g parcel.</p>
        <div className="ai-options" role="group" aria-label="Delivery priority">
          {services.map(([label], i) => (
            <button key={label} type="button" aria-pressed={choice === i} onClick={() => setChoice(i)}>{label}</button>
          ))}
        </div>
        <div className="ai-verdict" aria-live="polite" aria-atomic="true">
          <p key={name}><b>{name} <em>{benefit}</em></b>{reason}</p>
        </div>
      </div>
      <div className="ai-quotes">
        <div className="ai-route">
          Delhi
          <span aria-hidden="true">
            <svg key={name} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="M4 17H1V5h13v12H8m6-9h5l4 5v4h-2m-4 0h-3" />
              <circle cx="6" cy="17" r="2" /><circle cx="19" cy="17" r="2" />
            </svg>
          </span>
          Mumbai
        </div>
        <div className="ai-row ai-head"><span>Service</span><span>Delivery</span><span>Rate</span></div>
        {services.map(([, service, price, days], i) => (
          <div key={service} data-service={service} className={choice === i ? "ai-row ai-pick" : "ai-row"}>
            <b>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={serviceIcons[i]} />
              </svg>
              {service}
            </b>
            <span>{days === 1 ? "Next day" : `In ${days} days`}</span>
            <strong>₹{price}</strong>
          </div>
        ))}
        <small>Example rates and delivery times. Sign in for current quotes.</small>
      </div>
    </section>
  );
}

function CourierArtwork() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="ai-art col-lg-6">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={hero} />
        {!paused && <source type="image/webp" srcSet={animatedWebp} />}
        <img src={paused ? hero : animatedHero} width="960" height="640" alt="Parcels moving between the ParcelX AI hub and four couriers" />
      </picture>
      <button className="ai-motion" type="button" aria-label={paused ? "Play parcel animation" : "Pause parcel animation"}
        onClick={() => setPaused(value => !value)}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M4 2v12l10-6z" : "M3 2h4v12H3zm6 0h4v12H9z"} />
        </svg>
      </button>
      <span aria-hidden="true">✓ Route covered</span><span aria-hidden="true">₹ Rates compared</span>
    </div>
  );
}

export default function CourierAllocation() {
  return (
    <main className="allocation">
      <Helmet>
        <title>AI Courier Allocation for Online Sellers | ParcelX</title>
        <meta name="description" content="Compare courier coverage, cost and delivery time for each order. Try a shipping example and see how a delivery deadline changes the best option." />
      </Helmet>
      <div className="ai-wrap">
        <section className="ai-hero row g-0 align-items-center">
          <div className="col-lg-6">
            <span className="ai-label">AI Courier Allocation</span>
            <h1>Choose the right <br />courier for <em>every order.</em></h1>
            <p>ParcelX helps you compare couriers that serve your buyer’s PIN code. See when it pays to ship faster and when a lower rate works just as well.</p>
            <div className="d-flex flex-wrap gap-3 align-items-center">
              <SecondaryBtn text="Start shipping" href={register} />
              <a className="ai-try" href="#compare">Try the example <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <CourierArtwork />
        </section>
        <section className="ai-brands text-center">
          <h2>Brands that ship with ParcelX</h2>
          <Client compact />
        </section>
        <CourierDemo />
        <section className="ai-cta text-center">
          <h2>Ready for smarter shipping?</h2>
          <p>Enter your pickup and delivery PIN codes, parcel size and weight to compare options for your next shipment.</p>
          <PrimaryBtn text="Get Started" href={register} />
        </section>

        <section className="ai-tools">
          <h2>Built for online sellers.<br />Powered by <em>AI.</em></h2>
          <p>Connect your store, choose a courier and keep customers updated after dispatch.</p>
          <div className="ai-grid">
            {tools.map(([title, description, path]) => (
              <Link to={path} key={path}>
                <span aria-hidden="true">↗</span>
                <p>{description}</p>
                <h3>{title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <div className="container-fluid">
        <Faq title={{ highlight: "Frequently Asked Questions", text: "about AI courier allocation" }} faqs={faqs} />
      </div>
      <MainTestimonial />
      <section className="ai-wrap ai-insights">
        <h2><em>Shipping insights.</em> Plan your next dispatch.</h2>
        <div>
          {guides.map(([image, topic, title, path], i) => {
            const content = <><img src={image} loading="lazy" alt="" /><div><small>{topic}</small><h3>{title}</h3></div></>;
            return i === 0 ? <a key={path} href={path}>{content}</a> : <Link key={path} to={path}>{content}</Link>;
          })}
        </div>
      </section>
    </main>
  );
}
