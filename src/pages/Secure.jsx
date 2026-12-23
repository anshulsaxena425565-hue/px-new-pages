import { Helmet } from "react-helmet";
import SecondaryBtn from "../component/btn/SecondaryBtn";
import SecureBanner from "../images/secure-banner.png";
import SecureBenefits from "../component/SecureBenefits";
import autosecure from "../images/auto-secure.png";
import dashboard from "../images/dashboard.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";


export default function Secure() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);
    return (
        <div>
            <Helmet>
                <title>ParcelX - Secure</title>
            </Helmet>
            {/* Hero Section */}
            <section className="section01 pb-80">
                <div className="container-fluid">
                    <div className="col-md-11 mx-auto">
                        <div className="row">
                            <div className="col-md-5 order-md-2 text-end">
                                <img src={SecureBanner} alt="Secure Banner" className="img-fluid" />
                            </div>
                            <div className="col-md-7">
                                <h3 className='pt-5'>Secure : Protect your parcels from any loss</h3>
                                <p>Protect your parcels from loss, damage, or transit risks with ParcelX Secure — built to keep your shipments safe and your business confident.</p>
                                <SecondaryBtn text={'Get Started'} href="https://seller.parcelx.in/register" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="section-gradient">
                <div className="container-fluid">
                    <div className="col-md-11 mx-auto">
                        <div className="row main-box-secure">
                            <SecureBenefits
                                number="1"
                                title="No Insurance Charges till Rs 1500"
                                description="Ship worry-free with zero insurance cost on shipments valued up to ₹1,500."
                            />

                            <SecureBenefits
                                number="2"
                                title="1% Insurance Charge"
                                description="Simple, transparent pricing with just a 1% insurance charge on higher-value shipments."
                            />

                            <SecureBenefits
                                number="3"
                                title="Easy Settlement Process"
                                description="Experience fast claim resolution with a streamlined settlement workflow."
                            />

                        </div>
                    </div>
                </div>
            </section>
            <section className="section03">
                <div className="container-fluid">
                    <div className="col-md-12">
                        <div className="row align-items-center">
                            <div className="col-md-7 text-start"data-aos="fade-right">
                                <div className="ms-0">
                                    <img src={dashboard} alt="Secure Banner" className="img-fluid" />
                                </div>
                            </div>
                            <div className="col-md-5 text-start pe-md-5">
                                <h3 className='pt-5'>Get Started with ParcelX</h3>
                                <p>Join ParcelX and manage all your shipments on one powerful platform — with smarter tools, better visibility, and built-in protection for your orders. From order creation to final delivery, everything stays organised, transparent, and easy to control as your business scales.</p>
                                <SecondaryBtn text={'Explore Now'} href="https://seller.parcelx.in/register" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="section04 pb-80">
             <div className="container-fluid">
                    <div className="col-md-11 mx-auto">
                        <div className="row align-items-center">
                            <div className="col-md-7 order-md-2 position-relative">
                                <img src={autosecure} alt="Secure Banner" className="img-fluid right-image top-210" />
                            </div>
                            <div className="col-md-5">
                                <div className="">
                                    <h3 className='pt-5'>Turn on Auto Secure. Stay Stress-Free.</h3>
                                    <p>Planning meetings can help establish the goals and timeline for a company initiative or project. Meetings are important because they give a clear sense of direction.</p>
                                    <SecondaryBtn text={'Explore Now'} href="https://seller.parcelx.in/register" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
            </section >
        </div >
    );
}