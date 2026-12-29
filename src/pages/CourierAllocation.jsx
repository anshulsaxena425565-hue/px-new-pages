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
  ["Lowest cost", "Economy", 48, 4, "Save ₹47 compared with Express when the delivery date is flexible."],
  ["Within 2 days", "Standard", 62, 2, "Meet the two-day deadline for ₹33 less than Express."],
  ["Fastest", "Express", 95, 1, "Deliver a day earlier than Standard for an extra ₹33."],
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

function ServiceArt({ days }) {
  return (
    <svg className="ai-vehicle" viewBox="0 0 150 100" aria-hidden="true" fill="currentColor">
      <circle cx="80" cy="51" r="44" opacity=".1" />
      <ellipse cx="79" cy="89" rx="56" ry="4" opacity=".15" />
      <g>
        <path d="M12 51h16M5 61h19M19 71h10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".5" />
        {days === 4 ? (
          <>
            <path d="M41 32l37-16 37 16v42L78 90 41 74Z" />
            <path d="M41 32l37 16 37-16-37-16Z" fill="white" opacity=".45" />
            <path d="M78 48v42l37-16V32Z" fill="#142547" opacity=".23" />
            <path d="M55 26l38 16v16l9-4V38L65 22ZM48 58l16 7v7l-16-7Z" fill="white" opacity=".9" />
          </>
        ) : days === 2 ? (
          <>
            <rect x="32" y="26" width="63" height="49" rx="6" />
            <path d="M99 40h16l15 19v16H99Z" />
            <path d="M104 45h9l10 13h-19Z" fill="#233250" />
            <path d="M48 51h28m-9-9 9 9-9 9" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M30 74h102" stroke="#27324b" strokeWidth="6" strokeLinecap="round" />
            {[53, 111].map(x => <circle key={x} cx={x} cy="77" r="8" stroke="#27324b" strokeWidth="6" fill="white" />)}
          </>
        ) : (
          <g transform="rotate(-22 78 50)">
            <path d="M27 59 19 32h10l14 13h76q12 0 20 11-1 6-19 6H43Z" />
            <path d="M78 46 55 13h14l37 33M80 56 53 89h16l39-33" />
            <path d="M80 56 53 89h16l39-33" fill="#162348" opacity=".24" />
            <path d="M54 52h49" stroke="white" strokeWidth="4" strokeDasharray="4 5" />
          </g>
        )}
      </g>
    </svg>
  );
}

function CourierDemo() {
  const [choice, setChoice] = useState(1);
  const [, name, , , reason] = services[choice];
  return (
    <section id="compare" className="ai-demo" aria-labelledby="ai-compare-title">
      <span className="ai-label">Try courier allocation</span>
      <h2 id="ai-compare-title">What matters most for this delivery?</h2>
      <p>Choose a priority for a <b>500 g</b> parcel from <b>Delhi</b> to <b>Mumbai</b>.</p>
      <div className="ai-options" role="group" aria-label="Delivery priority">
        {services.map(([label, service, price, days], i) => (
          <button key={service} type="button" aria-pressed={choice === i} onClick={() => setChoice(i)}>
            <span className="ai-priority">{label}</span>
            <ServiceArt days={days} />
            <span className="ai-rate"><strong>₹{price}</strong>{service}</span>
            <span className="ai-eta">{days === 1 ? "Next day" : `In ${days} days`}</span>
          </button>
        ))}
      </div>
      <div className="ai-verdict" aria-live="polite" aria-atomic="true">
        <p key={name}><b>{name} is your best match.</b> {reason}</p>
      </div>
      <small>Sample rates and delivery times. Check your seller account for current quotes.</small>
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
