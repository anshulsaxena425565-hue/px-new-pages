import { Helmet } from "react-helmet";
import PrimaryBtn from "../component/btn/PrimaryBtn";
import SecondaryBtn from "../component/btn/SecondaryBtn";
import Faq from "../component/Faq";
import MainTestimonial from "../component/slider/MainTestimonial";
import Blog from "../component/Blog";
import channels from "../images/freight/channel.webp";
import order from "../images/freight/order.webp";
import "./Freight.css";

const benefits = [
  ["M5 4h14M5 9h14M7 4a5 5 0 0 1 0 10H5l9 8", "Compare freight rates", "Compare quotes for the same route, load size and pickup date."],
  ["M2 17V5h13v12H8m-6 0h2m11-9h4l3 5v4h-1m-6-4h7M8 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m13 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0M15 17h2", "Book a dedicated truck", "Reserve an entire truck with FTL, even if your goods fill only part of it."],
  ["M21 4v6h-6m6 0a9 9 0 1 0-2 8M12 7v5l4 2", "Plan your dispatch", "Compare estimated transit times against your delivery deadline."],
  ["M3 4h18v16H3zM3 10h18M10 10v10", "Track your shipments", "Use your tracking number to check the latest shipment updates."],
  ["M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5v5", "Share space with PTL", "Ship smaller loads alongside other freight without booking a full truck."],
  ["M3 3v18h18M3 16l6-6 5 4 7-7", "Reach new destinations", "Check carrier coverage using your pickup and delivery PIN codes."],
];

const faqs = [
  { question: "What is the difference between FTL and PTL?", answer: "Full Truck Load reserves a vehicle for your goods. With Part Truck Load, your goods share a vehicle with other shipments." },
  { question: "Can I book FTL without filling the truck?", answer: "Yes. You can reserve the entire vehicle for a smaller load if you need dedicated space. The quote covers the vehicle." },
  { question: "What do I need for a freight quote?", answer: "Share both PIN codes, the pickup date, the type of goods, the number of packages, their dimensions and total weight. Mention any loading or unloading requirements." },
  { question: "Which option is faster?", answer: "FTL can travel directly to the destination. PTL may involve additional stops or transfers. Compare the estimated arrival dates for your route." },
  { question: "How do I track my shipment?", answer: "Open Tracking in the navigation and enter the tracking number provided after booking." },
];

export default function Freight() {
  return (
    <main className="freight">
      <Helmet><title>FTL &amp; PTL Freight Shipping | ParcelX</title></Helmet>
      <section className="freight-hero text-center px-3">
        <h1 className="heading">Full Truck Load or Part Truck Load</h1>
        <p className="mb-4">Book an entire truck or just the space you need.<br />Compare freight quotes and choose a carrier for your route.</p>
        <SecondaryBtn text="Get Quote" href="/contact-us?service=ftl-ptl" />
      </section>

      <section className="section03 container-fluid">
        <div className="col-md-11 mx-auto">
          <h2 className="heading mb-4"><span>Multiple Integrations:</span> Connect your online store</h2>
          <div className="row align-items-center gy-4">
            <div className="col-lg-5">
              <p className="f-18 fw-500">Manage orders from one dashboard.</p>
              <ul className="ps-3">
                <li>Connect Shopify, WooCommerce and other sales channels.</li>
                <li>Check connection status and the last sync time for each store.</li>
                <li>Sync orders before planning your next dispatch.</li>
              </ul>
              <PrimaryBtn text="Explore Integrations" href="/channel-integration" />
            </div>
            <div className="col-lg-7">
              <img className="img-fluid" src={channels} width="1230" height="605" alt="ParcelX channel connections and sync controls" />
            </div>
          </div>
        </div>
      </section>

      <section className="section03 container-fluid">
        <div className="col-md-11 mx-auto">
          <h2 className="heading mb-4"><span>20+ Courier Partners:</span> Choose the right carrier</h2>
          <div className="row align-items-center gy-4">
            <div className="col-lg-5 order-lg-last">
              <p className="f-18 fw-500">Compare options for each shipment.</p>
              <ul className="ps-3">
                <li>Select your pickup warehouse and delivery address.</li>
                <li>Enter the weight and dimensions of your goods.</li>
                <li>Review available rates and estimated delivery dates.</li>
              </ul>
              <PrimaryBtn text="Explore Courier Partners" href="/courier-partners" />
            </div>
            <div className="col-lg-7">
              <img className="img-fluid" src={order} width="1275" height="765" loading="lazy" alt="Order entry and carrier rate comparison" />
            </div>
          </div>
        </div>
      </section>

      <section className="section03 container text-center">
        <h2 className="heading mb-5">Why ship freight with ParcelX?</h2>
        <div className="row g-4">
          {benefits.map(([icon, title, description]) => (
            <div className="col-sm-6 col-lg-4" key={title}>
              <div className="freight-benefit h-100 p-4 border d-flex flex-column align-items-center gap-4">
                <svg aria-hidden="true" className="rounded-circle" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                  <path d={icon} />
                </svg>
                <h3 className="fw-600 mb-0">{title}</h3>
                <p className="mb-0">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="section03 container-fluid">
        <Faq title={{ highlight: "Frequently Asked Questions", text: "about FTL and PTL" }} faqs={faqs} />
      </div>
      <MainTestimonial />
      <Blog showButton={false} />
    </main>
  );
}
