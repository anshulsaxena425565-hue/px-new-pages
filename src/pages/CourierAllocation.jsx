import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Client from "../component/Client";
import Counter from "../component/Counter";
import PrimaryBtn from "../component/btn/PrimaryBtn";
import SecondaryBtn from "../component/btn/SecondaryBtn";
import Faq from "../component/Faq";
import MainTestimonial from "../component/slider/MainTestimonial";
import Blog from "../component/Blog";
import hero from "../images/ai-courier.jpg";
import "./CourierAllocation.css";

const register = "https://seller.parcelx.in/register";
const stats = [
  ["20+", "Courier partners", "Compare carriers for each order"],
  ["29,000+", "PIN codes", "Check delivery coverage in India"],
  ["50K", "Customers", "Across the ParcelX network"],
  ["220+", "Countries", "Reach international buyers"],
];

const tools = [
  ["Courier selection", "See which carriers serve both the pickup and delivery PIN codes for your order.", "/courier-partners"],
  ["Rate comparison", "Compare shipping costs for the same route and parcel weight before you book.", "/shipmentrate"],
  ["Channel integration", "Bring orders from your online stores into one place so you can plan dispatches together.", "/channel-integration"],
  ["Shipment tracking", "Follow a parcel from pickup to delivery with its tracking number.", "/tracking"],
];

const faqs = [
  { question: "What is AI courier allocation?", answer: "It helps you choose a courier for each order by comparing available services, shipping rates and estimated delivery times." },
  { question: "What details do I need?", answer: "Have the pickup and delivery PIN codes, parcel weight and dimensions ready. These details affect service availability and pricing." },
  { question: "Is the cheapest courier always the best choice?", answer: "For an urgent delivery, check the estimated arrival date first. For a flexible deadline, compare prices among the carriers that can meet it." },
  { question: "Why do courier options vary by order?", answer: "Coverage, weight limits and available services vary by carrier and route. A courier that accepts one parcel may not accept a larger one." },
  { question: "How can I follow a shipment after booking?", answer: "Open Tracking and enter the tracking number assigned to your shipment." },
];

export default function CourierAllocation() {
  return (
    <main className="allocation">
      <Helmet><title>AI Courier Allocation | ParcelX</title></Helmet>
      <div className="container-fluid">
        <section className="col-md-11 mx-auto row align-items-center pt-4">
          <div className="col-lg-5 px-0">
            <h1 className="heading">The Ultimate AI<br />Courier Allocation Model</h1>
            <p className="heading-des mb-4">Choose a courier for each order with ParcelX AI. Compare rates, delivery times and coverage for your route.</p>
            <SecondaryBtn text="Get Started" href={register} />
          </div>
          <div className="col-lg-7 px-0">
            <img src={hero} width="1536" height="1024" className="img-fluid" alt="ParcelX AI connecting a shipment with four courier services" />
          </div>
        </section>
        <section className="text-center">
          <h2 className="f-18 fw-500">Brands that ship with ParcelX</h2>
          <Client compact />
        </section>

        <section className="section03 container">
          <p className="col-lg-8 mx-auto mb-5">A courier that works well for one route may cost more or take longer on another. Compare the options for each parcel across the ParcelX network.</p>
          <div className="row gy-4">
            {stats.map(([value, label, detail]) => (
              <div key={label} className="col-6 col-lg-3 allocation-stat">
                <Counter value={value} label={label} />
                <p className="small px-3 text-muted">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="allocation-cta col-lg-9 mx-auto text-center border py-5 px-3 my-5">
          <h2 className="heading">Ready for smarter shipping?</h2>
          <p className="mb-4">Create a ParcelX account to compare courier options for your next order.</p>
          <PrimaryBtn text="Get Started" href={register} />
        </section>

        <section className="section03 col-md-11 mx-auto">
          <h2 className="heading">Designed for sellers.<br />Powered by <span>AI.</span></h2>
          <p className="mb-4">Explore the tools you can use before and after choosing a courier.</p>
          <div className="row g-4">
            {tools.map(([title, text, path], index) => (
              <div key={path} className={["col-md-6", "col-md-6", "col-md-8", "col-md-4"][index]}>
                <Link to={path} className="allocation-tool d-flex flex-column justify-content-between gap-4 h-100 border p-4">
                  <div className="d-flex gap-3 justify-content-between">
                    <p className="mb-0">{text}</p>
                    <i aria-hidden="true" className="fas fa-arrow-up rounded-circle flex-shrink-0" />
                  </div>
                  <h3 className="mb-0">{title}</h3>
                </Link>
              </div>
            ))}
          </div>
        </section>
        <Faq title={{ highlight: "Frequently Asked Questions", text: "about AI courier allocation" }} faqs={faqs} />
      </div>
      <MainTestimonial />
      <Blog showButton={false} />
    </main>
  );
}
