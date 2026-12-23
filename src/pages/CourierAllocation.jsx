import { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import SecondaryBtn from "../component/btn/SecondaryBtn";
import hero from "../images/ai-courier.jpg";
import "./CourierAllocation.css";

const register = "https://seller.parcelx.in/register";
const services = [
  { name: "Economy", days: 4, price: 48, color: "#007e72" },
  { name: "Standard", days: 2, price: 62, color: "#6750cf" },
  { name: "Express", days: 1, price: 95, color: "#c54a00" },
];

const priorities = [
  ["Lowest cost", 4, "With a flexible delivery date, Economy saves ₹47 compared with Express."],
  ["Within 2 days", 2, "Standard meets the two-day deadline and costs ₹33 less than Express."],
  ["Fastest", 1, "Only Express arrives tomorrow. It costs ₹33 more than Standard and saves a day."],
];

function CourierDemo() {
  const [priority, setPriority] = useState(1);
  const [, deadline, explanation] = priorities[priority];
  // Illustrative comparison only. Pick the lowest sample price within the deadline.
  const match = services.find(service => service.days <= deadline);
  return (
    <section id="compare" className="ai-demo row g-0 align-items-center" aria-labelledby="compare-heading">
      <div className="col-lg-5 pe-lg-5">
        <span className="ai-label">Interactive example</span>
        <h2 id="compare-heading">One parcel. <br />Three ways to ship.</h2>
        <p>Imagine a customer in Mumbai orders a 500 g parcel from your Delhi store. How soon do they need it?</p>
        <div className="ai-options" role="group" aria-label="Delivery priority">
          {priorities.map(([label], i) => (
            <button key={label} type="button" aria-pressed={priority === i} onClick={() => setPriority(i)}>{label}</button>
          ))}
        </div>
        <small>Sample rates and delivery estimates for illustration only.</small>
      </div>
      <div className="col-lg-7">
        <div className="ai-board">
          <div className="d-flex align-items-center gap-3">
            <strong>Delhi</strong><span className="ai-route" aria-hidden="true" key={priority}>→</span><strong>Mumbai</strong>
            <small className="ms-auto">500 g</small>
          </div>
          <ul className="list-unstyled my-4">
            {services.map(service => (
              <li key={service.name} className={match === service ? "ai-match" : ""}
                style={{ "--tone": service.color, "--distance": service.days * 25 + "%" }}>
                <span>{service.name}</span>
                <span className="ai-line" aria-hidden="true" />
                <span>{service.days === 1 ? "1 day" : service.days + " days"}</span>
                <strong>₹{service.price}</strong>
              </li>
            ))}
          </ul>
          <div aria-live="polite" aria-atomic="true">
            <div className="ai-result" key={match.name}>
              <strong>✓ Best fit for this example · {match.name}</strong>
              <p className="mb-0">{explanation}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["Check the route", "Start with the pickup and delivery PIN codes. If the buyer wants cash on delivery, check COD availability too.", "Explore courier partners", "/courier-partners"],
  ["Measure the parcel", "A light but bulky box can cost more than its scale weight suggests. Measure the packed order before comparing rates.", "Calculate volumetric weight", "/volumetric"],
  ["Keep the delivery promise", "Compare arrival estimates with the date you promised at checkout. Once you dispatch, give the buyer a way to follow the parcel.", "Explore branded tracking", "/custom-tracking"],
];

const faqs = [
  ["What does AI courier allocation do?", "ParcelX helps you compare courier options for an order using service availability, price and estimated delivery time. The example above explains the trade-off using a simple deadline filter."],
  ["Why can two orders have different courier options?", "The pickup location, destination PIN code, parcel size and payment method can all affect which services are available. Check the options for each order before booking."],
  ["Are the prices above what I’ll pay?", "No. The example uses fixed sample prices. Sign in to your seller account and enter your shipment details to see the rates available to you."],
  ["What if my buyer needs delivery tomorrow?", "Check the estimated arrival date and the pickup cut-off for your location. If today’s pickup has closed, a one-day transit estimate may still mean delivery after tomorrow."],
  ["Can I use ParcelX for orders from different stores?", "Yes. Connect supported sales channels to bring your orders into ParcelX and review shipping options from one dashboard."],
];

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
          <div className="ai-art col-lg-6">
            <img src={hero} width="1536" height="1024" alt="ParcelX AI comparing four courier options" />
            <span aria-hidden="true">✓ Route covered</span><span aria-hidden="true">₹ Rates compared</span>
          </div>
        </section>
        <CourierDemo />
        <section className="ai-guide">
          <span className="ai-label">Before you book</span>
          <h2>Three checks for a better courier choice</h2>
          <div className="row g-4">
            {steps.map(([title, text, label, path], i) => (
              <div className="col-md-4" key={title}>
                <Link className="ai-step d-flex flex-column h-100" to={path}>
                  <span aria-hidden="true">0{i + 1}</span>
                  <h3>{title}</h3><p>{text}</p>
                  <strong className="mt-auto">{label} ↗</strong>
                </Link>
              </div>
            ))}
          </div>
        </section>
        <section className="ai-questions row g-4">
          <div className="col-lg-5">
            <span className="ai-label">Seller questions</span>
            <h2>Courier allocation,<br /> explained.</h2>
            <Link to="/contact-us">Ask the ParcelX team ↗</Link>
          </div>
          <div className="col-lg-7">
            {faqs.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>
        <section className="ai-end text-center">
          <h2>Ready to compare your own orders?</h2>
          <p>Enter your parcel details in ParcelX to see available couriers and rates.</p>
          <SecondaryBtn text="Create a seller account" href={register} />
        </section>
      </div>
    </main>
  );
}
