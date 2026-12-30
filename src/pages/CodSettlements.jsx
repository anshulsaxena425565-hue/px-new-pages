import { Helmet } from "react-helmet";
import PrimaryBtn from "../component/btn/PrimaryBtn";
import SecondaryBtn from "../component/btn/SecondaryBtn";
import FeatureBenefits from "../component/FeatureBenefits";
import Faq from "../component/Faq";
import MainTestimonial from "../component/slider/MainTestimonial";
import Blog from "../component/Blog";
import hero from "../images/cod/hero.jpg";
import reports from "../images/cod/reports.webp";
import rates from "../images/cod/rates.webp";
import ndr from "../images/cod/ndr.webp";
import kyc from "../images/cod/kyc.webp";
import tracking from "../images/cod/tracking.webp";
import "./CodSettlements.css";

const tools = [
  [reports, "Shipping reports", "Review shipment activity and compare order volumes over time."],
  [rates, "Rate calculator and shipping modes", "Compare courier rates and delivery options before you dispatch."],
  [ndr, "NDR management", "Review failed delivery attempts and follow up with buyers to arrange redelivery."],
  [kyc, "KYC verification", "Complete your business verification during onboarding."],
  [tracking, "Branded tracking", "Let buyers follow their COD orders on a tracking page with your store’s branding."],
];

const benefits = [
  ["rupee", "Early COD remittance", "Ask about earlier payouts for eligible cash-on-delivery orders."],
  ["truck", "Courier choice", "Compare couriers that offer COD at the delivery PIN code."],
  ["clock", "Predictable planning", "Use your agreed settlement cycle to plan supplier payments."],
  ["dashboard", "Payment reconciliation", "Match delivered orders with the amounts credited to your bank."],
  ["parcel", "Return visibility", "Separate returned shipments from orders paid for at delivery."],
  ["growth", "Stock replenishment", "Plan your next inventory purchase around incoming COD payments."],
];

const faqs = [
  { question: "What is a COD settlement?", answer: "The courier collects payment from your customer at delivery. Settlement is the transfer of the amount due to you to your registered bank account." },
  { question: "When will I receive my payment?", answer: "Your payout date depends on your agreed settlement cycle. The D+2 timeline in the illustration is an example. Check your account terms for the schedule that applies to you." },
  { question: "How can I request early COD remittance?", answer: "Contact ParcelX with your seller details to confirm eligibility, available payout cycles and any applicable charges." },
  { question: "What happens if the customer refuses delivery?", answer: "If the courier returns the parcel without collecting payment, there is no COD amount to settle for that order." },
  { question: "What should I do if a payment is missing?", answer: "Check delivery status and your settlement schedule first. If the payment is overdue, share the shipment tracking number, delivery date and expected amount with ParcelX support." },
];

export default function CodSettlements() {
  return (
    <main className="cod-page">
      <Helmet><title>COD Settlements &amp; Early Remittance | ParcelX</title></Helmet>
      <div className="container-fluid">
        <section className="col-md-11 mx-auto row align-items-center pt-4">
          <div className="col-lg-6 px-0">
            <h1 className="heading">Faster COD Settlements for Growing Businesses</h1>
            <p className="heading-des">Get paid sooner for eligible cash-on-delivery orders. Put your collections back into stock, shipping and supplier payments.</p>
            <div className="d-flex flex-wrap gap-3 my-4">
              <SecondaryBtn text="Get Started" href="https://seller.parcelx.in/register" />
              <PrimaryBtn text="Talk to Us" href="/contact-us" />
            </div>
            <dl className="d-flex justify-content-between flex-wrap gap-3 border-top pt-4">
              {["Dispatch", "Collect COD", "Settle funds"].map((step, i) => (
                <div key={step}>
                  <dt className="display-5 fw-600 text-primary">0{i + 1}</dt>
                  <dd>{step}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="col-lg-6 px-0">
            <img className="img-fluid" src={hero} width="1536" height="1024" alt="Early COD remittance illustration with an example payout" />
          </div>
        </section>

        <section className="cod-solutions col-md-11 mx-auto py-5">
          <span className="cod-eyebrow d-inline-block mb-3">Solutions</span>
          <h2 className="heading col-lg-8">Domestic shipping tools for COD orders</h2>
          <p className="mb-4">Compare rates, track COD orders and follow up on missed deliveries.</p>
          <div className="row g-4">
            {tools.map(([image, title, text], index) => (
              <div className={index < 2 ? "col-md-6" : "col-md-4"} key={title}>
                <article className="cod-tool h-100">
                  <div className="cod-preview">
                    <img src={image} loading="lazy" alt="" />
                  </div>
                  <div className="cod-caption">
                    <h3>{title}</h3>
                    <p className="mb-0">{text}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>

        <FeatureBenefits heading="Why sellers choose ParcelX for COD" benefits={benefits} />
        <div className="section03">
          <Faq title={{ highlight: "Frequently Asked Questions", text: "about COD settlements" }} faqs={faqs} />
        </div>
      </div>
      <MainTestimonial />
      <Blog showButton={false} />
    </main>
  );
}
