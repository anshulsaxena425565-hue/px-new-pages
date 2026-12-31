import React from 'react'
import LegalPage from './LegalPage'
import termsArt from '../images/terms-document.webp'

const sections = [
  {
    id: 'introduction', title: 'Data Protection & Security Policy',
    body: <>
      <p><span>ParcelX – Data Protection & Security Policy</span></p>
      <p>This document outlines how ParcelX protects data accessed via the <span>Amazon Selling Partner API (SP-API)</span> and customer data.</p>
    </>
  },
  {
    id: 'handling', title: 'Data Handling Principles',
    body: <>
      <ul>
        <li><span>Data Minimization: </span>Only essential order and customer details required for shipping are accessed.</li>
        <li><span>Purpose Limitation:</span> Amazon data is used <span>only</span> for order fulfillment.</li>
        <li><span>Restricted Access:</span> Only authorized employees with shipping-related duties may access Amazon data.</li>
      </ul>
    </>
  },
  {
    id: 'retention', title: 'Data Retention & Disposal',
    body: <>
      <ul>
        <li><span>Amazon SP-API Data:</span> Retained for <span>no longer than 30 days</span> after order completion, unless required for disputes or law.</li>
        <li><span>Backup Retention:</span> Encrypted backups stored for <span>90 days</span> maximum.</li>
        <li><span>Secure Deletion:</span> Expired data is permanently erased using <span>NIST SP 800-88 standards.</span></li>
      </ul>
    </>
  },
  {
    id: 'security', title: 'Security Measures',
    body: <>
      <h3>Encryption Standards</h3>
      <ul>
        <li>Data in transit: TLS 1.2+</li>
        <li>Data at rest: AES-256</li>
        <li>Passwords: Salted & hashed (bcrypt/SHA-256)</li>
      </ul>
      <h3>Access Management</h3>
      <ul>
        <li>MFA required for all developer and admin accounts</li>
        <li>Role-based access with “least privilege” enforcement</li>
        <li>Employee offboarding triggers immediate credential revocation</li>
      </ul>
      <h3>System Monitoring & Logging</h3>
      <ul>
        <li>Centralized logging of all Amazon API calls</li>
        <li>Logs retained for 90 days for investigation</li>
        <li>Automated alerts on suspicious access</li>
      </ul>
      <h3>Infrastructure Security</h3>
      <ul>
        <li>Hosted on <span>ISO 27001, SOC 2 compliant cloud providers</span></li>
        <li>Regular patching & vulnerability scanning</li>
        <li>Web Application Firewall (WAF) for API protection</li>
      </ul>
    </>
  },
  {
    id: 'response', title: 'Incident Response Plan',
    body: <>
      <ul>
        <li><span>Detection:</span> Continuous monitoring & intrusion detection</li>
        <li><span>Containment:</span> Isolate affected servers immediately</li>
        <li><span>Notification:</span> Amazon & regulators notified within <span>72 hours</span> if breach involves SP-API data</li>
        <li><span>Recovery:</span> Data restored from secure backups</li>
        <li><span>Post-Mortem:</span> Root cause analysis & policy improvements documented</li>
      </ul>
    </>
  },
  {
    id: 'training', title: 'Employee Training & Governance',
    body: <>
      <ul>
        <li>All employees undergo <span>annual data protection training</span></li>
        <li>Signed <span>Confidentiality & NDA agreements</span> are mandatory</li>
        <li>Regular phishing & security awareness simulations</li>
      </ul>
    </>
  },
  {
    id: 'compliance', title: 'Legal & Regulatory Compliance',
    body: <>
      <ul>
        <li><span>DPDPA 2023 (India)</span> – Consent, purpose limitation, user rights</li>
        <li><span>IT Act 2000 & IT Rules 2011</span> – Reasonable security practices</li>
        <li><span>Amazon SP-API Policy</span> – Data must not be shared, resold, or misused</li>
        <li><span>GDPR (where applicable)</span> – Data subject rights, secure processing</li>
      </ul>
    </>
  },
  {
    id: 'contact', title: 'Contact for Security Concerns',
    body: <>
      <p><span>Data Protection Officer (DPO)</span></p>
      <p>Email: <a href="mailto:support@parcelx.in">support@parcelx.in</a></p>
      <p>Address: Unit No. 8.4, 8th Floor, Eco Towers, Plot A-14, Sector-125, Noida – 201301, UP, India</p>
    </>
  },
]

export default function Terms() {
  return (
    <LegalPage sections={sections} title="Terms &amp; Conditions" art={termsArt}
      summary="Read how ParcelX handles customer and Amazon order data, manages access and responds to security incidents."
      jump="security" label="Security" />
  )
}
