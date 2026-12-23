import truckLoads from "../images/freight/load-comparison.webp";
import "./FreightBenefits.css";

const tips = [
  {
    title: "Compare freight rates",
    copy: "Compare quotes for the same load, route and pickup date.",
    tip: "Check whether each quote includes loading, unloading and any waiting charges.",
    icon: "M5 4h14M5 9h14M7 4a5 5 0 0 1 0 10H5l9 8",
  },
  {
    title: "Plan your dispatch",
    copy: "Match estimated transit times to your delivery deadline.",
    tip: "Work back from the delivery date and confirm the carrier’s pickup cut-off before booking.",
    icon: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2",
  },
  {
    title: "Track your shipment",
    copy: "Follow the journey from pickup to delivery with your tracking number.",
    tip: "Keep the tracking number from your booking handy and share it with the receiver.",
    icon: "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5v5",
  },
  {
    title: "Reach new destinations",
    copy: "Check which carriers serve both ends of your route.",
    tip: "Confirm the pickup and delivery PIN codes, then check whether the truck can access both locations.",
    icon: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  },
];

export default function FreightBenefits() {
  return (
    <section className="freight-benefits section03 container" aria-labelledby="freight-title">
      <h2 id="freight-title" className="heading text-center">Why ship freight with <span>ParcelX?</span></h2>
      <p className="text-center mb-4">Choose the space you need, then plan your shipment from pickup to delivery.</p>
      <div className="row g-3 g-xl-4">
        {[false, true].map(shared => (
          <div className="col-md-6" key={String(shared)}>
            <article className={`freight-load h-100 ${shared ? "is-shared" : ""}`}>
              <div>
                <span>{shared ? "PTL · Part Truck Load" : "FTL · Full Truck Load"}</span>
                <h3>{shared ? "Share space with PTL" : "Book a dedicated truck"}</h3>
                <p>{shared ? "Book space for a smaller load and share the truck with other shippers." : "Keep the entire truck for your shipment, even if your goods only fill part of it."}</p>
              </div>
              <img className="freight-truck" src={truckLoads} loading="lazy" decoding="async"
                alt={shared ? "Purple truck carrying three separately strapped shipments" : "Orange truck carrying one shipper’s cartons"} />
            </article>
          </div>
        ))}
        {tips.map(({ icon, title, copy, tip }) => (
          <div className="col-sm-6 col-xl-3" key={title}>
            <details className="freight-tip">
              <summary>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
                <strong>{title}</strong>
                <span>{copy}</span>
              </summary>
              <p className="mb-0">{tip}</p>
            </details>
          </div>
        ))}
      </div>
    </section>
  );
}
