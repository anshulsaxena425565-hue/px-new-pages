import React, { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import privacyArt from '../images/privacy-shield.webp'
import './Privacy.css'

const sections = [
  {
    id: 'introduction', title: 'Introduction',
    body: <>
      <p>Exyte Solutions Private Limited (ParcelX) (“we”, “us”, “our”), a shipping aggregator operated by Exyte Solutions Private Limited, values your trust and is committed to protecting your privacy. This Privacy Policy explains how we collect, use, process, share, and secure your data when you use our website <NavLink to="/" className="d-inline-block">https://parcelx.in</NavLink>, mobile app, and services.
      </p>
      <p>
      We comply with the Digital Personal Data Protection Act (DPDPA) 2023, IT Act 2000 & IT Rules 2011, and applicable international standards including GDPR principles.
      </p>
      <p>
      By using our services, you consent to the practices described in this policy.
      </p>
    </>
  },
  {
    id: 'collection', title: 'Information We Collect',
    body: <>
      <p>We may collect the following categories of data:</p>
      <h3>Personal Identifiable Information (PII)</h3>
      <ul>
        <li>Full Name, Phone Number, Email Address</li>
        <li>KYC Information: PAN, Aadhaar, GSTIN, Passport (where required)</li>
        <li>Billing & Shipping Addresses</li>
        <li>Bank Account/UPI details (for COD remittance)</li>
      </ul>
      <h3>Business & Shipment Data</h3>
      <ul>
        <li>Order IDs, AWB/Tracking Numbers</li>
        <li>Product category/type, dimensions, weight</li>
        <li>Courier preference and routing data</li>
      </ul>
      <h3>Technical Data</h3>
      <ul>
        <li>Device & browser type, IP address, location data</li>
        <li>Login timestamps, usage logs, cookies</li>
      </ul>
      <h3>Sensitive Personal Data (if applicable)</h3>
      <ul>
        <li>Identity proofs for regulatory compliance</li>
        <li>Financial credentials (encrypted & tokenized)</li>
      </ul>
    </>
  },
  {
    id: 'use', title: 'How We Use Your Information',
    body: <>
      <p>We process data strictly for service provision, including:</p>
      <ul>
        <li>Pickup, packaging, courier allocation, and order tracking</li>
        <li>Account registration, onboarding, and verification (KYC)</li>
        <li>Courier invoicing, COD collection, and remittance</li>
        <li>Fraud detection, security monitoring, and legal compliance</li>
        <li>Service improvement, analytics, and reporting</li>
        <li>Notifications, alerts, and customer communication</li>
        <li>Compliance with regulatory, tax, and government requests</li>
      </ul>
      <p>We do not use customer shipment data for profiling, marketing, or resale.</p>
    </>
  },
  {
    id: 'sharing', title: 'Data Sharing & Disclosure',
    body: <>
      <p>We never sell or rent personal data. Information may be shared only with:</p>
      <ul>
        <li>Courier Partners (e.g., Delhivery, DTDC, Bluedart, XpressBees, India Post, FedEx): For delivery execution</li>
        <li>Technology Vendors: Cloud hosting, API connectors, payment gateways (with signed DPAs)</li>
        <li>Financial Institutions: For COD settlement and reconciliations</li>
        <li>Government Authorities: Where legally mandated under Indian law</li>
        <li>Amazon SP-API Access: Only for seller order import & shipment creation (no other use permitted)</li>
      </ul>
      <p>All third parties must comply with our Data Processing Agreements (DPA) and maintain ISO 27001 or equivalent security standards.</p>
    </>
  },
  {
    id: 'retention', title: 'Data Retention',
    body: <>
      <ul>
        <li>Shipment records: 12 months minimum for legal & operational needs</li>
        <li>KYC/financial data: Retained as per Indian law (up to 8 years)</li>
        <li>Access logs: 90 days for monitoring, then securely deleted</li>
        <li>Customer support queries: Deleted within 6 months post-resolution</li>
        <li>Data deletion requests: Processed within 30 working days unless legally restricted</li>
      </ul>
    </>
  },
  {
    id: 'rights', title: 'Your Rights',
    body: <>
      <p>Under DPDPA 2023 and GDPR principles, you may:</p>
      <ul>
        <li>Access your personal data (within 30 days of request)</li>
        <li>Request corrections to inaccurate data</li>
        <li>Request deletion (unless retention is legally required)</li>
        <li>Withdraw consent for marketing communications</li>
        <li>File a grievance with our Data Protection Officer (DPO)</li>
      </ul>
    </>
  },
  {
    id: 'security', title: 'Security Practices',
    body: <>
      <p>We implement layered security controls:</p>
      <ul>
        <li>Encryption: TLS 1.2+ in transit, AES-256 at rest</li>
        <li>MFA: Mandatory for employee and admin accounts</li>
        <li>Access Control: Role-based permissions, least privilege principle</li>
        <li>Logging & Audits: All API access logged, anomalies flagged</li>
        <li>Penetration Testing: Quarterly third-party audits performed</li>
        <li>ISO 27001 Practices: Policy framework for IT & data handling</li>
      </ul>
    </>
  },
  {
    id: 'cookies', title: 'Cookies & Tracking',
    body: <>
      <p>We use cookies for:</p>
      <ul>
        <li>Website performance optimization</li>
        <li>Authentication & session management</li>
        <li>Analytics (Google Analytics, server logs)</li>
      </ul>
      <p>You may disable cookies, but some features may not function correctly.</p>
    </>
  },
  {
    id: 'updates', title: 'Policy Updates',
    body: <>
      <p>We may update this Privacy Policy. Users will be notified of significant changes via email or dashboard alerts. Continued use signifies acceptance</p>
    </>
  },
  {
    id: 'contact', title: 'Contact Us',
    body: <>
      <p>For privacy-related concerns:</p>
      <p>Email: <a href="mailto:support@parcelx.in">support@parcelx.in</a></p>
      <p> Address: Unit No. 8.4, 8th Floor, Eco Towers, Plot A-14, Sector-125, Noida – 201301, UP, India</p>
    </>
  },
]

export default function Privacy() {
  const [active, setActive] = useState('introduction')
  const article = useRef(null)
  const menu = useRef(null)

  useEffect(() => {
    const entries = Array.from(article.current.children).reverse()
    const update = () => {
      const current = entries.find(entry => entry.getBoundingClientRect().top <= 185)
      const atEnd = article.current.getBoundingClientRect().bottom <= window.innerHeight
      setActive(atEnd ? 'contact' : current?.id || 'introduction')
    }
    const frame = requestAnimationFrame(() => {
      entries.find(entry => '#' + entry.id === window.location.hash)?.scrollIntoView()
      update()
    })
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const contents = sections.map(({ id, title }) => (
    <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
       onClick={() => { menu.current.open = false }}>{title}</a>
  ))

  return (
    <main className="privacy-page" id="policy-top" tabIndex={-1}>
      <Helmet><title>Privacy Policy | ParcelX</title></Helmet>
      <div className="policy-hero">
        <div>
          <span>ParcelX Legal</span>
          <h1>Privacy <em>Policy</em></h1>
          <p>Learn how ParcelX handles your information, what rights you have and how to contact us about your data.</p>
          <a href="#rights">Your rights ↓</a>
          <a href="#contact">Contact us ↓</a>
        </div>
        <img src={privacyArt} alt="" width="800" height="800" />
      </div>
      <div className="policy-layout">
        <nav aria-label="Policy contents">
          <div className="policy-index">
            <strong>On this page</strong>
            <div className="policy-links">{contents}</div>
          </div>
          <details ref={menu}>
            <summary>On this page</summary>
            <div className="policy-links">{contents}</div>
          </details>
          <a className="policy-top" href="#policy-top" onClick={() => { menu.current.open = false }}>
            Back to top
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20V4m-7 7 7-7 7 7" />
            </svg>
          </a>
        </nav>
        <article ref={article}>
          {sections.map(({ id, title, body }, index) => (
            <section id={id} key={id} tabIndex={-1} aria-labelledby={id + '-title'}>
              <h2 id={id + '-title'}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{title}</h2>
              {body}
            </section>
          ))}
        </article>
      </div>
    </main>
  )
}
