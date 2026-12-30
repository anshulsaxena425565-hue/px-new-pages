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
  ["Lowest cost", "Courier A", 48, 4, "Save ₹47", "With four days to deliver, Courier A has the lowest rate. It costs ₹47 less than Courier C."],
  ["Within 2 days", "Courier B", 62, 2, "Save ₹33", "Courier A takes too long. Courier B meets the two-day deadline for ₹33 less than Courier C."],
  ["Fastest", "Courier C", 95, 1, "1 day faster", "Only Courier C offers next-day delivery. It costs ₹33 more than Courier B."],
];

const tools = [
  ["PIN code coverage", "A courier needs to collect from your pickup location and deliver to your customer’s PIN code.", "/courier-partners"],
  ["Parcel size and weight", "A bulky box can cost more to ship than a compact one of the same weight. Check its volumetric weight before comparing rates.", "/volumetric"],
  ["Delivery speed", "If your customer needs the order tomorrow, narrow the choice to couriers offering next-day delivery on that route.", "/pacex"],
  ["Shipping cost", "When two couriers meet the deadline, the lower rate can save you money on each order.", "#compare"],
];

const guides = [
  [shipping, "Courier network", "Explore the courier partners available through ParcelX", "/courier-partners"],
  [boxes, "Sample allocation", "See why a two-day deadline changes the recommendation", "#compare"],
  [packing, "Parcel dimensions", "Calculate the volumetric weight of your shipment", "/volumetric"],
  [delivery, "Urgent orders", "Check same-day and next-day options with PaceX", "/pacex"],
];

const faqs = [
  { question: "How does ParcelX AI Courier Allocation work?", answer: "ParcelX checks which courier partners serve your pickup and delivery PIN codes. It compares available rates and estimated delivery times to recommend a courier for that shipment." },
  { question: "Can I choose the courier myself?", answer: "Yes. You can select an available courier partner in ParcelX or use AI Courier Allocation to help you decide. For example, you might choose a faster service for an urgent order." },
  { question: "Will ParcelX always recommend the cheapest courier?", answer: "The lowest rate may come with a longer delivery time. In the example above, Courier A costs ₹48 but takes four days. For a two-day deadline, Courier B is the lowest-priced option at ₹62." },
  { question: "Why might two orders have different courier recommendations?", answer: "A courier that serves one PIN code may not cover another. Even on the same route, a parcel’s weight and dimensions can change the rates, and an earlier deadline can rule out a slower service." },
  { question: "What details do I need to get a courier recommendation?", answer: "Have both PIN codes, the packed weight and the parcel’s length, width and height ready. Enter these details when you create a shipment in ParcelX to see the options for your order." },
];

const serviceIcons = [
  "M6 4h12M6 9h12M7 4a5 5 0 0 1 0 10H6l9 7",
  "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l4 2",
  "M14 2 4 14h7l-1 8 10-12h-7Z",
];

function AllocationLink({ path, children }) {
  return path === "#compare" ? <a href={path}>{children}</a> : <Link to={path}>{children}</Link>;
}

function CourierDemo() {
  const [choice, setChoice] = useState(1);
  const [, name, , , benefit, reason] = services[choice];
  return (
    <section id="compare" className="ai-demo" data-service={choice} aria-labelledby="ai-compare-title">
      <div>
        <span className="ai-label">AI allocation example</span>
        <h2 id="ai-compare-title">Which courier <span>fits?</span></h2>
        <p>Three couriers can deliver this 500 g parcel. Change your priority to see which courier ParcelX would recommend and why.</p>
        <div className="ai-options" role="group" aria-label="Courier selection priority">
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
        <div className="ai-row ai-head"><span>Courier</span><span>Est. time</span><span>Rate</span></div>
        {services.map(([, service, price, days], i) => (
          <div key={service} data-service={i} className={choice === i ? "ai-row ai-pick" : "ai-row"}>
            <b>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={serviceIcons[i]} />
              </svg>
              {service}
            </b>
            <span>{days === 1 ? "Next day" : `${days} days`}</span>
            <strong>₹{price}</strong>
          </div>
        ))}
        <small>This demo uses sample couriers, rates and delivery estimates.</small>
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
        <img src={paused ? hero : animatedHero} width="960" height="640" alt="ParcelX AI matching individual orders with courier partners" />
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
        <meta name="description" content="See how ParcelX AI Courier Allocation matches each order with a courier based on PIN code coverage, shipping rates and estimated delivery times." />
      </Helmet>
      <div className="ai-wrap">
        <section className="ai-hero row g-0 align-items-center">
          <div className="col-lg-6">
            <span className="ai-label">AI Courier Allocation</span>
            <h1>Match each order <br />with the <em>right courier.</em></h1>
            <p>ParcelX AI checks which couriers serve both PIN codes, then compares rates and delivery times to recommend a courier for each shipment.</p>
            <div className="d-flex flex-wrap gap-3 align-items-center">
              <SecondaryBtn text="Sign up for ParcelX" href={register} />
              <a className="ai-try" href="#compare">Try the allocation demo <span aria-hidden="true">↓</span></a>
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
          <h2>Which courier fits your next order?</h2>
          <p>Create a shipment in ParcelX. Use AI Courier Allocation to get a recommendation or choose a courier yourself.</p>
          <PrimaryBtn text="Sign up for ParcelX" href={register} />
        </section>

        <section className="ai-tools">
          <h2>How ParcelX <em>matches couriers</em></h2>
          <p>The same courier may be a good fit for one order and too slow or too expensive for another.</p>
          <div className="ai-grid">
            {tools.map(([title, description, path]) => (
              <AllocationLink path={path} key={path}>
                <span aria-hidden="true">↗</span>
                <p>{description}</p>
                <h3>{title}</h3>
              </AllocationLink>
            ))}
          </div>
        </section>
      </div>
      <div className="container-fluid">
        <Faq title={{ highlight: "AI courier allocation", text: "FAQs" }} faqs={faqs} />
      </div>
      <MainTestimonial />
      <section className="ai-wrap ai-insights">
        <h2>Before you <em>choose a courier</em></h2>
        <div>
          {guides.map(([image, topic, title, path]) => {
            const content = <><img src={image} loading="lazy" alt="" /><div><small>{topic}</small><h3>{title}</h3></div></>;
            return <AllocationLink key={path} path={path}>{content}</AllocationLink>;
          })}
        </div>
      </section>
    </main>
  );
}
