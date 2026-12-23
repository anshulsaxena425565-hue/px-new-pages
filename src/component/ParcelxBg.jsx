import React from 'react'
import parcel from '../images/bg-parcelx.png'
export default function ParcelxBg() {
  return (
    <div>
        <section className='section03 pt-0'>
            <div className="container-fluid">
                <div className="bg-section">
                    <img src={parcel} className='w-100 img-fluid' alt="bg-ParcelX" />
                    <div className="section-heading">
                        <h2 className="heading">Connect with your audience <br /> like never before with Px Conect!</h2>
                        <p className="f-24">Send SMS, Emails, WhatsApp & IVR calls at unbeatable rates.</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}
