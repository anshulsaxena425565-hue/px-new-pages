import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../images/ParcelX_Logo.svg";
import "./Header.css";

const menus = {
  Solutions: [
    { title: "Shipping & fulfilment", items: [
      ["ai-courier-allocation", "AI Courier Allocation", "Compare couriers for each order", "M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6zM20 2v4m-2-2h4"],
      ["ftl-ptl", "FTL & PTL", "Book a full or shared truck", "M2 17V5h12v12H8m-6 0h2m10-9h5l3 5v4h-1m-7-4h8M8 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m13 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 17h3"],
      ["warehousing", "Warehousing", "Store, pack and dispatch orders", "M3 21V8l9-5 9 5v13H3zm4 0V10h10v11M7 14h10M7 17h10"],
      ["secure", "Secure", "Protect parcels in transit", "M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6"],
    ] },
    { title: "Tools & payments", items: [
      ["custom-tracking", "Branded Tracking", "Personalise your tracking page", "M3 4h18v16H3zM3 9h18M7 6.5h.1M9 14l2 2 4-4"],
      ["cod-settlements", "COD Settlements", "Explore early COD payouts", "M5 4h14M5 9h14M7 4a5 5 0 0 1 0 10H5l9 8"],
      ["volumetric", "Volumetric Calculator", "Calculate dimensional weight", "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"],
      ["pricing", "Pricing", "Compare shipping plans", "M3 3h9l10 10-9 9L3 12zM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0"],
    ] },
  ],
  Products: [{ items: [
    ["parcel-videsh", "Parcel Videsh", "Ship internationally", "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20"],
    ["pacex", "PaceX", "Same-day and next-day delivery", "M14 2 4 14h7l-1 8 10-12h-7z"],
  ] }],
  Partners: [{ items: [
    ["courier-partners", "Courier Partners", "Explore our delivery network", "M4 5h16v14H4zM4 10h16M10 5v5m4-5v5M7 15h4"],
    ["channel-integration", "Channel Integration", "Connect your online stores", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17h8m-4-4v8"],
  ] }],
};

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef(null);
  const toggle = useRef(null);
  const timer = useRef();
  const hovered = useRef(null);

  function close() {
    clearTimeout(timer.current);
    setOpen(null);
    hovered.current = null;
    setMobile(false);
  }

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 20);
    const outside = e => { if (!nav.current.contains(e.target)) close(); };
    const escape = e => {
      if (e.key === "Escape" && !nav.current.contains(e.target)) close();
    };
    const desktop = window.matchMedia("(min-width: 1100px)");
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", close);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", close);
    };
  }, []);

  useEffect(() => { close(); }, [pathname]);

  function hover(e, name) {
    if (e.pointerType !== "mouse" || !window.matchMedia("(min-width: 1100px)").matches) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (nav.current.querySelector(".px-panel :focus-visible")) return;
      hovered.current = name;
      setOpen(name);
    }, name ? 100 : 180);
  }

  function toggleGroup(name) {
    clearTimeout(timer.current);
    // The first click after a hover keeps the panel available.
    setOpen(open === name && hovered.current !== name ? null : name);
    hovered.current = null;
  }

  function keyboard(e) {
    if (e.key === "Escape") {
      clearTimeout(timer.current);
      if (open) {
        document.getElementById("trigger-" + open).focus();
        setOpen(null);
      } else if (mobile) {
        setMobile(false);
        toggle.current.focus();
      }
      return;
    }
    const group = e.target.closest(".px-group");
    if (!group || !["ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    clearTimeout(timer.current);
    hovered.current = null;
    const links = [...group.querySelectorAll("a")];
    const index = links.indexOf(e.target);
    const next = e.key === "ArrowDown" ? index + 1 : index < 0 ? links.length - 1 : index - 1;
    setOpen(group.dataset.name);
    requestAnimationFrame(() => links[(next + links.length) % links.length].focus());
  }

  return (
    <header className={`sticky-top px-header ${scrolled || open || mobile ? "is-raised" : ""}`}>
      <nav ref={nav} aria-label="Main navigation" onKeyDown={keyboard}
        onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}>
        <NavLink to="/" onClick={close}><img src={logo} width="145" alt="ParcelX home" /></NavLink>
        <button className="px-toggle" ref={toggle} aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-controls="px-navigation" aria-expanded={mobile} onClick={() => mobile ? close() : setMobile(true)}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d={mobile ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
        <div id="px-navigation" className={mobile ? "is-visible" : ""}>
          <div className="px-links">
            <NavLink to="/about" onClick={close}>About</NavLink>
            <NavLink to="/features" onClick={close}>Features</NavLink>
            {Object.entries(menus).map(([name, groups]) => {
              const expanded = open === name;
              const wide = name === "Solutions";
              const active = groups.some(g => g.items.some(([slug]) => pathname === "/" + slug)) || (wide && pathname === "/career");
              return (
                <div className="px-group" key={name} data-name={name}
                  onPointerEnter={e => hover(e, name)} onPointerLeave={e => hover(e, null)}
                  onBlur={e => {
                    if (expanded && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(null);
                  }}>
                  <button id={"trigger-" + name} aria-expanded={expanded} aria-controls={"panel-" + name}
                    className={active ? "active" : ""} onClick={() => toggleGroup(name)}>
                    {name}<span aria-hidden="true" />
                  </button>
                  <div id={"panel-" + name} hidden={!expanded} aria-labelledby={"trigger-" + name}
                    className={`px-panel ${wide ? "px-wide" : ""}`}>
                    {groups.map(({ title, items }) => (
                      <div key={title || name}>
                        {title && <h2>{title}</h2>}
                        {items.map(([slug, label, hint, path]) => (
                          <NavLink key={slug} to={"/" + slug} onClick={close}>
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"><path d={path} /></svg>
                            <span>{label}<small>{hint}</small></span>
                          </NavLink>
                        ))}
                      </div>
                    ))}
                    {wide && <div className="px-careers"><NavLink to="/career" onClick={close}>Careers at ParcelX <span aria-hidden="true">→</span></NavLink></div>}
                  </div>
                </div>
              );
            })}
            <NavLink to="/tracking" onClick={close}>Tracking</NavLink>
            <NavLink to="/contact-us" onClick={close}>Contact</NavLink>
          </div>
          <div className="px-actions">
            <a href="https://seller.parcelx.in/login" className="btn btn-secondary">Login</a>
            <a href="https://seller.parcelx.in/register" className="btn btn-primary">Sign Up</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
