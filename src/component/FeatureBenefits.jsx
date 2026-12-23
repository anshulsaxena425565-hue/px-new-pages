import "./FeatureBenefits.css";

const icons = {
  rupee: "M5 4h14M5 9h14M7 4a5 5 0 0 1 0 10H5l9 8",
  truck: "M2 17V5h13v12H8m-6 0h2m11-9h4l3 5v4h-1m-6-4h7M8 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m13 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0M15 17h2",
  clock: "M21 4v6h-6m6 0a9 9 0 1 0-2 8M12 7v5l4 2",
  dashboard: "M3 4h18v16H3zM3 10h18M10 10v10",
  parcel: "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5v5",
  growth: "M3 3v18h18M3 16l6-6 5 4 7-7",
};

export default function FeatureBenefits({ heading, benefits }) {
  return (
    <section className="section03 container text-center">
      <h2 className="heading mb-5">{heading}</h2>
      <div className="row g-4">
        {benefits.map(([icon, title, description]) => (
          <div className="col-sm-6 col-lg-4" key={title}>
            <div className="feature-benefit h-100 p-4 border d-flex flex-column align-items-center gap-4">
              <svg aria-hidden="true" className="rounded-circle" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                <path d={icons[icon]} />
              </svg>
              <h3 className="fw-600 mb-0">{title}</h3>
              <p className="mb-0">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
