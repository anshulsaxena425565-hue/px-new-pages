import React from "react";
import dashboard from "../images/home-dashboard.webp";
import "./HeroDashboard.css";

const width = 1924;
const height = 1384;
const visibleHeight = 970; // End just below the Shipment Count chart.

// Panel bounds in the original dashboard, in pixels. Reuse the same asset at every size.
const panels = [
  ...[324, 497, 670, 843, 1016, 1189, 1378, 1551, 1724].map(x => [x, 218, 165, 177]),
  ...[315, 848, 1381].map(x => [x, 430, 508, 110]),
  [312, 564, 386, 400], [706, 564, 1181, 400],
];

function HeroDashboard() {
  return (
    <div className="top-img hero-dashboard">
      <div className="dashboard-preview" style={{ aspectRatio: `${width} / ${visibleHeight}` }}>
        <img src={dashboard} width={width} height={height} fetchPriority="high"
          alt="ParcelX dashboard with shipment totals, COD payouts, shipment status and shipment count" />
        {panels.map(([x, y, w, h], index) => (
          <span key={index} className={`dashboard-panel${index === 12 ? " dashboard-status-chart" : index === 13 ? " dashboard-count-chart" : ""}`} aria-hidden="true" onPointerMove={index === 13 ? (event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty("--chart-x", `${Math.max(8, Math.min(96, (event.clientX - bounds.left) / bounds.width * 100))}%`);
          } : undefined} style={{
            left: `${100 * x / width}%`, top: `${100 * y / visibleHeight}%`,
            width: `${100 * w / width}%`, height: `${100 * h / visibleHeight}%`,
            backgroundSize: `${100 * width / w}% ${100 * height / h}%`,
            backgroundPosition: `${100 * x / (width - w)}% ${100 * y / (height - h)}%`,
            "--delay": `${140 + index * 38}ms`,
          }} />
        ))}
        <div className="dashboard-activity" aria-hidden="true">
          <span className="dashboard-activity-icon">✓</span>
          <span><strong>Shipping simplified</strong><small>Track · Manage · Deliver</small></span>
        </div>
        <div className="dashboard-proof">
          <strong>50K+</strong>
          <span>Businesses use<br />our Superpower</span>
        </div>
      </div>
    </div>
  );
}

export default React.memo(HeroDashboard);
