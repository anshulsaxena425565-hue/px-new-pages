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
  ["Lowest price", "Economy", 48, 4, "Save ₹47", "Pay less than Express if your customer can wait four days."],
  ["Within 2 days", "Standard", 62, 2, "Save ₹33", "Meet a two-day deadline and save ₹33 compared with Express."],
  ["Fastest", "Express", 95, 1, "1 day faster", "Get next-day delivery for ₹33 more than Standard."],
];

const tools = [
  ["Courier partners", "Check which couriers serve both your pickup and delivery PIN codes.", "/courier-partners"],
  ["Store integrations", "Connect your online stores to manage orders in one ParcelX dashboard.", "/channel-integration"],
  ["Branded tracking", "Let customers track their parcels on your store’s branded tracking page.", "/custom-tracking"],
  ["COD settlements", "See when you’ll receive payments for cash on delivery (COD) orders.", "/cod-settlements"],
];

const guides = [
  [shipping, "Courier rates", "Compare shipping costs for a 500 g parcel", "#compare"],
  [boxes, "Parcel weight", "Calculate volumetric weight from box dimensions", "/volumetric"],
  [packing, "Freight", "Compare full and part truckload shipping", "/ftl-ptl"],
  [delivery, "PaceX", "Explore same-day and next-day delivery", "/pacex"],
];

const faqs = [
  { question: "How does AI courier allocation work?", answer: "ParcelX checks which couriers serve your pickup and delivery PIN codes. It then compares their rates and estimated delivery times to recommend a service for your order." },
  { question: "What do I need to compare shipping rates?", answer: "Enter the pickup and delivery PIN codes, the packed parcel’s weight and its length, width and height. Measure the outside of the box and include the packaging when you weigh it." },
  { question: "How can I keep costs down on urgent orders?", answer: "Compare only the services expected to meet your deadline. In the example above, choosing Standard over Express saves ₹33 if your customer can wait two days." },
  { question: "Why do rates vary for parcels that weigh the same?", answer: "Rates depend on the route, courier and delivery speed. Box size can also affect the price. A large, light parcel may cost more because couriers can charge for the space it takes up, known as volumetric weight." },
  { question: "Are the rates in the comparison available for my order?", answer: "The example uses a 500 g parcel travelling from Delhi to Mumbai. Sign in to ParcelX and enter your shipment details to see the services, rates and delivery estimates for your order." },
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
        <span className="ai-label">Sample shipment</span>
        <h2 id="ai-compare-title">Speed or <span>savings?</span></h2>
        <p>You’re shipping a 500 g parcel from Delhi to Mumbai. Choose a priority to see which service fits.</p>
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
        <small>These rates and delivery times are examples. Actual quotes depend on your shipment.</small>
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
        <img src={paused ? hero : animatedHero} width="960" height="640" alt="ParcelX matching parcels with courier partners" />
      </picture>
      <button className="ai-motion" type="button" aria-label={paused ? "Play parcel animation" : "Pause parcel animation"}
        onClick={() => setPaused(value => !value)}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M4 2v12l10-6z" : "M3 2h4v12H3zm6 0h4v12H9z"} />
        </svg>
      </button>
      <span aria-hidden="true">✓ PIN codes checked</span><span aria-hidden="true">₹ Rates compared</span>
    </div>
  );
}

export default function CourierAllocation() {
  return (
    <main className="allocation">
      <Helmet>
        <title>AI Courier Allocation | Compare Shipping Rates with ParcelX</title>
        <meta name="description" content="Compare courier rates, PIN code coverage and estimated delivery times with ParcelX. See how AI courier allocation helps you choose a service for each order." />
      </Helmet>
      <div className="ai-wrap">
        <section className="ai-hero row g-0 align-items-center">
          <div className="col-lg-6">
            <span className="ai-label">AI Courier Allocation</span>
            <h1>Find the right <br />courier for <em>every order.</em></h1>
            <p>ParcelX compares rates and delivery times for your route to recommend a courier that fits your budget and delivery deadline.</p>
            <div className="d-flex flex-wrap gap-3 align-items-center">
              <SecondaryBtn text="Create an account" href={register} />
              <a className="ai-try" href="#compare">Compare sample rates <span aria-hidden="true">↓</span></a>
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
          <h2>What will your next shipment cost?</h2>
          <p>Create a ParcelX account, then enter your pickup and delivery PIN codes, parcel weight and dimensions to see your rates.</p>
          <PrimaryBtn text="Sign up for ParcelX" href={register} />
        </section>

        <section className="ai-tools">
          <h2>From order to <em>delivery</em></h2>
          <p>Manage orders, send tracking updates and check COD payouts in ParcelX.</p>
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
        <Faq title={{ highlight: "AI courier allocation", text: "FAQs" }} faqs={faqs} />
      </div>
      <MainTestimonial />
      <section className="ai-wrap ai-insights">
        <h2>Explore <em>shipping options</em></h2>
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
