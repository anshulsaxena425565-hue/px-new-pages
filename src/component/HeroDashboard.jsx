import React from "react";
import dashboard from "../images/home-dashboard.webp";
import "./HeroDashboard.css";

const width = 1924;
const height = 1384;

// Panel bounds in the original dashboard, in pixels. Reuse the same asset at every size.
const panels = [
  ...[324, 497, 670, 843, 1016, 1189, 1378, 1551, 1724].map(x => [x, 218, 165, 177]),
  ...[315, 848, 1381].map(x => [x, 430, 508, 110]),
  [312, 564, 386, 400], [706, 564, 1181, 400],
  [312, 974, 386, 401], [708, 974, 387, 401], [1104, 974, 783, 401],
];

function HeroDashboard() {
  return (
    <div className="top-img hero-dashboard">
      <div className="dashboard-preview">
        <img src={dashboard} width={width} height={height} fetchPriority="high"
          alt="ParcelX dashboard with shipment totals, COD payouts, delivery trends and non-delivery reports" />
        {panels.map(([x, y, w, h], index) => (
          <span key={index} className="dashboard-panel" aria-hidden="true" style={{
            left: `${100 * x / width}%`, top: `${100 * y / height}%`,
            width: `${100 * w / width}%`, height: `${100 * h / height}%`,
            backgroundSize: `${100 * width / w}% ${100 * height / h}%`,
            backgroundPosition: `${100 * x / (width - w)}% ${100 * y / (height - h)}%`,
            "--delay": `${140 + index * 38}ms`,
          }} />
        ))}
      </div>
    </div>
  );
}

export default React.memo(HeroDashboard);
