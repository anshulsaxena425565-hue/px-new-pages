import React, { useState } from "react";
import desktop from "../images/gif/home-gif.png";
import mobile from "../images/r-home.svg";
import "./HeroDashboard.css";

function dashboardPoint(event) {
  const frame = event.currentTarget;
  const rect = frame.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  frame.style.setProperty("--lens-x", `${100 * x}%`);
  frame.style.setProperty("--lens-y", `${100 * y}%`);
}

function HeroDashboard() {
  const [ready, setReady] = useState(false);
  const [zoom, setZoom] = useState(false);

  function toggleZoom(event) {
    if (event.detail && !event.target.closest(".dashboard-zoom")) dashboardPoint(event);
    else {
      event.currentTarget.style.removeProperty("--lens-x");
      event.currentTarget.style.removeProperty("--lens-y");
    }
    setZoom(value => !value);
  }

  return (
    <div className="top-img hero-dashboard">
      <button type="button" className="dashboard-preview" data-ready={ready}
        aria-label="Magnify ParcelX shipping dashboard preview"
        aria-pressed={zoom}
        onClick={toggleZoom}
        onPointerMove={event => {
          if (zoom && event.pointerType === "mouse" && !event.target.closest(".dashboard-zoom")) dashboardPoint(event);
        }}
        onKeyDown={event => { if (event.key === "Escape") setZoom(false); }}
        onBlur={() => setZoom(false)}>
        <picture>
          <source media="(max-width: 575.98px)" srcSet={mobile} width="987" height="631" />
          <img src={desktop} width="1168" height="530" fetchPriority="high" onLoad={() => setReady(true)}
            alt="ParcelX dashboard showing order totals, delivery status and shipment trends" />
        </picture>
        <span className="dashboard-metrics" aria-hidden="true" />
        <span className="dashboard-chart" aria-hidden="true" />
        <span className="dashboard-donut" aria-hidden="true" />
        <span className="dashboard-lens" aria-hidden="true" />
        <span className="dashboard-zoom" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6M7 10h6" />
            {!zoom && <path d="M10 7v6" />}
          </svg>
        </span>
      </button>
    </div>
  );
}

export default React.memo(HeroDashboard);
