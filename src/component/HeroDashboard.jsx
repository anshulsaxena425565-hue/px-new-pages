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

function AnimatedChart({ status }) {
  const [hover, setHover] = React.useState(null);
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || hover !== null) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !media.matches) setPhase(p => (p + 1) % 120);
    }, 100);
    return () => window.clearInterval(timer);
  }, [hover]);
  const values = [22, 35, 55, 31, 25, 39, 24, 31, 18, 25, 15].map((v,i) => v + 5 * Math.sin(phase * Math.PI / 60 + i * .8));
  const pts = values.map((v,i) => [44+i*50, 158-v*2]);
  const path = pts.map(([x,y],i) => i ? "C "+(x-25)+" "+pts[i-1][1]+" "+(x-25)+" "+y+" "+x+" "+y : "M "+x+" "+y).join(" ");
  const selected = hover === null ? Math.floor(phase / 10) % pts.length : hover;
  const [x,y] = pts[selected];
  const share = 52 + 7 * Math.sin(phase * Math.PI / 60);
  return status ? <svg className="px-live-chart" viewBox="0 0 200 200" onPointerEnter={() => setHover(0)} onPointerLeave={() => setHover(null)}>
    <rect width="200" height="200" rx="9" fill="#f7f8fa"/>
    <text x="12" y="20" fontSize="10" fill="#252525">Shipment Status</text>
    <circle cx="100" cy="105" r="56" fill="none" stroke="#e2e8f0" strokeWidth="22"/>
    <circle cx="100" cy="105" r="56" fill="none" stroke="#48a879" strokeWidth="22" pathLength="100" strokeDasharray={share+" 100"} transform="rotate(-90 100 105)"/>
    <circle cx="100" cy="105" r="56" fill="none" stroke="#64748b" strokeWidth="22" pathLength="100" strokeDasharray="23 100" strokeDashoffset={-share} transform="rotate(-90 100 105)"/>
    <text x="100" y="105" textAnchor="middle" fontSize="22" fontWeight="700" fill="#171717">{Math.round(share)}%</text>
    <text x="100" y="120" textAnchor="middle" fontSize="9" fill="#64748b">Delivered</text>
    <text x="100" y="187" textAnchor="middle" fontSize="9" fill="#64748b">Illustrative data</text>
  </svg> : <svg className="px-live-chart" viewBox="0 0 600 200" onPointerMove={e => {const b=e.currentTarget.getBoundingClientRect();setHover(Math.max(0,Math.min(10,Math.round(((e.clientX-b.left)/b.width*600-44)/50))));}} onPointerLeave={() => setHover(null)}>
    <rect width="600" height="200" rx="9" fill="#f7f8fa"/>
    <text x="14" y="20" fontSize="10" fill="#252525">Shipment Count</text>
    <text x="586" y="20" textAnchor="end" fontSize="9" fill="#64748b">Illustrative data</text>
    {[40,80,120,160].map((v,i)=><g key={v}><path d={"M44 "+v+" H550"} stroke="#dce1e7" strokeDasharray="3 4"/><text x="36" y={v+3} textAnchor="end" fontSize="9" fill="#64748b">{60-i*20}k</text></g>)}
    <path d={path+" L544 160 L44 160 Z"} fill="#64748b" opacity=".08"/>
    <path d={path} fill="none" stroke="#334155" strokeWidth="2.5" strokeLinecap="round"/>
    <path d={"M"+x+" 32 V160"} stroke="#94a3b8" strokeDasharray="4 4"/>
    <circle cx={x} cy={y} r="4" fill="#334155" stroke="white" strokeWidth="2"/>
    <g transform={"translate("+Math.min(490,Math.max(44,x-42))+" "+Math.max(27,y-29)+")"}><rect width="84" height="22" rx="5" fill="#171717"/><text x="42" y="14" textAnchor="middle" fontSize="10" fill="white">{Math.round(values[selected])}k shipments</text></g>
    {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i)=><text key={d} x={44+i*83.3} y="181" textAnchor="middle" fontSize="9" fill="#64748b">{d}</text>)}
  </svg>;
}

function HeroDashboard() {
  return (
    <div className="top-img hero-dashboard">
      <div className="dashboard-preview" style={{ aspectRatio: `${width} / ${visibleHeight}` }}>
        <img src={dashboard} width={width} height={height} fetchPriority="high"
          alt="ParcelX dashboard with shipment totals, COD payouts, shipment status and shipment count" />
        {panels.map(([x, y, w, h], index) => (
          <span key={index} className={`dashboard-panel${index === 12 ? " dashboard-status-chart" : index === 13 ? " dashboard-count-chart" : ""}`} aria-hidden="true" style={{
            left: `${100 * x / width}%`, top: `${100 * y / visibleHeight}%`,
            width: `${100 * w / width}%`, height: `${100 * h / visibleHeight}%`,
            backgroundSize: `${100 * width / w}% ${100 * height / h}%`,
            backgroundPosition: `${100 * x / (width - w)}% ${100 * y / (height - h)}%`,
            "--delay": `${140 + index * 38}ms`,
          }}>{index >= 12 && <AnimatedChart status={index === 12} />}</span>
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
