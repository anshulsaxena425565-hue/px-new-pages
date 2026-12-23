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

// A single cargo colour represents one shipper. PTL combines three loads.
function Truck({ shared }) {
  const paint = shared ? "ptl-paint" : "ftl-paint";
  return (
    <svg className="freight-truck" viewBox="0 0 440 148" aria-hidden="true">
      <defs>
        <linearGradient id={paint} x2="0" y2="1">
          <stop stopColor="var(--light)" /><stop offset="1" stopColor="var(--tone)" />
        </linearGradient>
      </defs>
      <g fill="currentColor" opacity=".09">
        <path d="M0 124V84h24V61h33v63h9V88h44v36h237V81h28V46h28v78h8V69h29v55Z" />
        <circle cx="326" cy="61" r="58" />
      </g>
      <path d="M0 129h440" stroke="currentColor" opacity=".25" />
      <g className="freight-vehicle">
        <ellipse cx="222" cy="131" rx="157" ry="5" fill="#192643" opacity=".12" />
        <path d="M51 52h21M29 68h43M44 84h28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".4" />
        <rect x="84" y="21" width="201" height="85" rx="7" fill="white" stroke="currentColor" strokeWidth="3" />
        <rect x="91" y="28" width="187" height="72" rx="3" fill="#24324b" />
        {Array.from({ length: 12 }, (_, i) => {
          const col = i % 6;
          const fill = shared && col > 1 ? (col < 4 ? "#39c8aa" : "#ffaf43") : "url(#" + paint + ")";
          return (
            <g key={i} transform={`translate(${96 + col * 30} ${33 + Math.floor(i / 6) * 33})`}>
              <rect width="27" height="30" rx="3" fill={fill} />
              <path d="M10 0h7v11l-3.5-2-3.5 2Z" fill="white" opacity=".75" />
              <path d="M4 25h8" stroke="#fff" strokeWidth="2" opacity=".65" />
            </g>
          );
        })}
        <path d="M291 106V41q0-6 6-6h28q7 0 11 6l23 35v30Z" fill={`url(#${paint})`} />
        <path d="M300 45h26l19 29h-45Z" fill="#203653" />
        <path d="M305 48h17l-17 20Z" fill="#7cc6ef" opacity=".75" />
        <path d="M302 82h10" stroke="white" strokeWidth="3" strokeLinecap="round" />
        <rect x="348" y="90" width="12" height="7" rx="2" fill="#fff5ac" />
        <rect x="80" y="103" width="285" height="12" rx="4" fill="#273149" />
        {[113, 151, 325].map(x => (
          <g key={x} transform={`translate(${x} 113)`}>
            <circle r="16" fill="#192234" />
            <circle r="9" fill="#ecf0f9" />
            <path className="freight-wheel" d="M-5 0H5M0-5V5" stroke="#77829a" strokeWidth="3" />
          </g>
        ))}
      </g>
    </svg>
  );
}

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
                <p>{shared ? "Pay for the space your goods need. Your cargo travels alongside other shipments." : "Reserve the entire truck for your goods, even when you don’t fill every last space."}</p>
              </div>
              <Truck shared={shared} />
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
