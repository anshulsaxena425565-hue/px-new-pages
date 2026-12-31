import React from 'react'
import { Link } from 'react-router-dom'
import LegalPage from './LegalPage'
import refundArt from '../images/refund-parcel.webp'

const sections = [
  {
    id: 'deactivation', title: 'Account Deactivation Policy',
    body: (
      <ul>
        <li>For Account Deactivation, contact your concerned POC.</li>
        <li>The request for account deactivation will be processed after the closure of all your shipments.</li>
        <li>Once your deactivation request is completed your wallet balance will be transferred to your bank account.</li>
      </ul>
    )
  },
  {
    id: 'cancellation', title: 'Cancellation Before Pickup',
    body: (
      <ul>
        <li>you can cancel the order, and a refund will be credited immediately to your wallet.</li>
      </ul>
    )
  },
  {
    id: 'insured', title: 'Insured Shipments',
    body: (
      <ul>
        <li>you will get up to 98% of the invoice value for lost shipments.</li>
        <li>For damaged shipments, it is mandatory to share packaging and unboxing videos to process the claim.</li>
      </ul>
    )
  },
  {
    id: 'uninsured', title: 'Non-insured Shipments',
    body: (
      <ul>
        <li>we will issue a COF (Certificate of Fact) or refund to the extent of the lost liability clause.</li>
        <li>for damaged shipments, it is mandatory to share packaging and unboxing videos, we will issue a COF (Certificate of Fact) or refund to the extent of the lost liability clause.</li>
      </ul>
    )
  },
  {
    id: 'refund', title: 'Refund Policy',
    body: <p>The refund amount will be credited either to your wallet or bank account as per your request.</p>
  },
  {
    id: 'contact', title: 'Contact Us',
    body: <p>Have a question about a cancellation or refund? <Link to="/contact-us">Contact ParcelX support</Link>.</p>
  },
]

export default function RefundCancellation() {
  return (
    <LegalPage sections={sections} title="Refund &amp; Cancellation Policy" art={refundArt}
      summary="Find out how to cancel a shipment before pickup, request a refund or report a lost or damaged parcel."
      jump="cancellation" label="Cancellations" />
  )
}
