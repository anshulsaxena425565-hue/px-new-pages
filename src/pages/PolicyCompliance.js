import React from 'react'
import { Link } from 'react-router-dom'
import LegalPage from './LegalPage'
import complianceArt from '../images/compliance-balance.webp'

const sections = [
  {
    id: 'fair-treatment', title: 'Equal Treatment of Logistics Buyers',
    body: <>
      <p>The ParcelX Logistics Seller App operates independently and does not engage in any form of differential treatment towards any logistics buyer.</p>
      <p>Updated on <time dateTime="2023-10-03">03rd October 2023</time></p>
    </>
  },
  {
    id: 'related', title: 'Related Policies',
    body: (
      <ul>
        <li><Link to="/privacy">Privacy Policy</Link></li>
        <li><Link to="/terms">Terms &amp; Conditions</Link></li>
        <li><Link to="/refund-cancellation">Refund &amp; Cancellation Policy</Link></li>
        <li><Link to="/general-data">Data Protection</Link></li>
      </ul>
    )
  },
  {
    id: 'contact', title: 'Contact Us',
    body: <p>For any queries, please contact <a href="mailto:support@parcelx.in">support@parcelx.in</a></p>
  },
]

export default function PolicyCompliance() {
  return (
    <LegalPage sections={sections} title="Policy Compliance" art={complianceArt}
      summary="Read ParcelX’s commitment to equal treatment for logistics buyers and find the policies that apply to our services."
      jump="fair-treatment" label="Our policy" />
  )
}
