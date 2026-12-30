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
const orders = [
  { item: "T-shirt", weight: "500 g", from: "Delhi", to: "Mumbai",
    icon: "M8 3a4 4 0 0 0 8 0l6 4-3 5-2-1v10H7V11l-2 1-3-5Z",
    quotes: [[48, 4], [62, 2], [95, 1]] },
  { item: "Headphones", weight: "1 kg", from: "Pune", to: "Hyderabad",
    icon: "M3 16v-4a9 9 0 0 1 18 0v4M3 14q0-2 4-2h1v9H6q-3 0-3-3ZM21 14q0-2-4-2h-1v9h2q3 0 3-3Z",
    quotes: [[105, 1], [68, 3], [79, 2]] },
  { item: "Backpack", weight: "2 kg", from: "Jaipur", to: "Delhi",
    icon: "M9 5V4a3 3 0 0 1 6 0v1M4 19v-8a8 6 0 0 1 16 0v8q0 2-2 2H6q-2 0-2-2ZM8 21v-7h8v7M10 9h4",
    quotes: [[99, 2], [135, 1], [82, 3]] },
];

const priorities = ["Lowest cost", "Within 2 days", "Fastest"];
const couriers = ["Courier A", "Courier B", "Courier C"];

function matchCourier(quotes, priority) {
  const fastest = Math.min(...quotes.map(([, days]) => days));
  const deadline = [Infinity, 2, fastest][priority];
  const eligible = quotes.map(([price, days], i) => ({ price, days, i }))
    .filter(q => q.days <= deadline).sort((a, b) => a.price - b.price);
  const [pick, alternative] = eligible;
  if (!alternative) {
    const runnerUp = Math.min(...quotes.map(([, days]) => days).filter(days => days > fastest));
    const gap = runnerUp - fastest;
    return [pick.i, `${gap} day${gap === 1 ? "" : "s"} faster`, "Only this courier offers next-day delivery for this order."];
  }
  const saving = alternative.price - pick.price;
  return [pick.i, `Save ₹${saving}`, priority === 1
    ? `Two couriers meet the deadline. ${couriers[pick.i]} costs ₹${saving} less than ${couriers[alternative.i]}.`
    : `Delivery takes ${pick.days} days. You save ₹${saving} compared with the next lowest rate.`];
}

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
  { question: "Will ParcelX always recommend the cheapest courier?", answer: "The lowest rate may come with a longer delivery time. For the T-shirt in the demo, Courier A costs ₹48 but takes four days. For a two-day deadline, Courier B is the lowest-priced option at ₹62." },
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
  const [order, setOrder] = useState(0);
  const [priority, setPriority] = useState(1);
  const { from, to, quotes } = orders[order];
  const [choice, benefit, reason] = matchCourier(quotes, priority);
  const maxRate = Math.max(...quotes.map(([price]) => price));
  const selection = order + "-" + priority;
  return (
    <section id="compare" className="ai-demo" data-service={choice} aria-labelledby="ai-compare-title">
      <div>
        <span className="ai-label">Try AI courier allocation</span>
        <h2 id="ai-compare-title">Which courier <span>fits?</span></h2>
        <p>Pick an order, then choose what matters most.</p>
        <div className="ai-orders" role="group" aria-label="Sample order">
          {orders.map(({ item, weight, icon }, i) => (
            <button key={item} type="button" aria-pressed={order === i} onClick={() => setOrder(i)}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
                <path d={icon} />
              </svg>
              {item}<small>{weight}</small>
            </button>
          ))}
        </div>
        <div className="ai-options" role="group" aria-label="Courier selection priority">
          {priorities.map((label, i) => (
            <button key={label} type="button" aria-pressed={priority === i} onClick={() => setPriority(i)}>{label}</button>
          ))}
        </div>
        <div className="ai-verdict" aria-live="polite" aria-atomic="true">
          <p key={selection}><b>{couriers[choice]} <em>{benefit}</em></b>{reason}</p>
        </div>
      </div>
      <div className="ai-quotes">
        <div className="ai-route">
          {from}
          <span aria-hidden="true">
            <svg key={selection} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="M4 17H1V5h13v12H8m6-9h5l4 5v4h-2m-4 0h-3" />
              <circle cx="6" cy="17" r="2" /><circle cx="19" cy="17" r="2" />
            </svg>
          </span>
          {to}
        </div>
        <div className="ai-row ai-head"><span>Courier</span><span>Est. time</span><span>Rate</span></div>
        {quotes.map(([price, days], i) => (
          <div key={couriers[i]} data-service={i} className={choice === i ? "ai-row ai-pick" : "ai-row"}>
            <b>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={serviceIcons[i]} />
              </svg>
              {couriers[i]}
            </b>
            <span>{days === 1 ? "Next day" : `${days} days`}</span>
            <strong>₹{price}<span className="ai-rate-bar" aria-hidden="true" style={{ width: `${price / maxRate * 100}%` }} /></strong>
          </div>
        ))}
        <small>This demo uses sample couriers, rates and delivery estimates.</small>
      </div>
    </section>
  );
}

function BatchComparison() {
  const [single, setSingle] = useState(false);
  const [partner, setPartner] = useState(0);
  const rows = orders.map(order => {
    const index = single ? partner : matchCourier(order.quotes, 1)[0];
    const [price, days] = order.quotes[index];
    return { ...order, index, price, days };
  });
  const total = rows.reduce((sum, row) => sum + row.price, 0);
  const onTime = rows.filter(row => row.days <= 2).length;
  const singleCost = orders.reduce((sum, order) => sum + order.quotes[partner][0], 0);

  return (
    <section className="ai-batch" id="batch" aria-labelledby="batch-title">
      <div>
        <span className="ai-label">Batch comparison</span>
        <h2 id="batch-title">Three orders.<br /><em>One deadline.</em></h2>
        <p>All three customers need delivery within two days. Compare using one courier for every order with choosing the lowest qualifying rate on each route.</p>
        <div className="ai-options" role="group" aria-label="Allocation method">
          <button type="button" aria-pressed={single} onClick={() => setSingle(true)}>One courier</button>
          <button type="button" aria-pressed={!single} onClick={() => setSingle(false)}>AI allocation</button>
        </div>
        <label>Compare against
          <select value={partner} onChange={e => setPartner(Number(e.target.value))}>
            {couriers.map((name, i) => <option key={name} value={i}>{name}</option>)}
          </select>
        </label>
      </div>
      <div className="ai-dispatch" aria-live="polite" aria-atomic="true">
        <div className="ai-summary">
          <div>Estimated within 2 days<strong>{onTime} of {rows.length}</strong></div>
          <div>Total shipping<strong>₹{total}</strong></div>
        </div>
        {rows.map(({ from, to, index, price, days, icon }) => (
          <div className="ai-shipment" key={from + index} data-service={index}>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
              <path d={icon} />
            </svg>
            <div><b>{from} → {to}</b><small>{couriers[index]}</small></div>
            <div><b>₹{price}</b><small className={days > 2 ? "ai-late" : ""}>{days > 2 && "Late · "}{days} {days === 1 ? "day" : "days"}</small></div>
          </div>
        ))}
        <p>{single ? `${couriers[partner]} misses the deadline on ${rows.length - onTime} route.` :
          `₹${singleCost - total} less than using ${couriers[partner]} for all three orders.`}</p>
        <small>Illustrative rates and transit times.</small>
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
        <BatchComparison />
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
