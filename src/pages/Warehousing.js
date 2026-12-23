import React from 'react'
import SecondaryBtn from '../component/btn/SecondaryBtn'
import Counter from '../component/Counter'
import Warehousimg from '../images/px-img18.png'
import smart01 from '../images/icon/smart-icon01.png'
import smart02 from '../images/icon/smart-icon02.png'
import smart03 from '../images/icon/smart-icon03.png'
import TechSection from '../component/TechSection'
import img_01 from '../images/px-img19.png'
import img_03 from '../images/px-img20.png'
function Warehousing() {
    return (
        <div>
            <section className="section01 overflow-hidden">
                <div className="container-fluid position-relative">
                    <div className='col-md-11 mx-auto'>
                        <div className='row'>
                            <div className='col-lg-8 pe-0'>
                                <h3 className='pt-5'>Smart, Seamless Warehousing & Fulfillment partner</h3>
                                <p>Store smarter, ship faster, and scale without limits — with ParcelX’s tech-enabled fulfilment, real-time inventory sync, lightning-fast dispatch, and multi-channel order management.</p>
                                <SecondaryBtn text={'Get Started'} href="https://seller.parcelx.in/register"/>
                                <div className='counter-main-box'>
                                    <Counter target={500} suffix="+" label="Global Clients" />
                                    <Counter target={0} suffix="%" label="Weight Despute" />
                                    <Counter target={40} suffix="%" label="Faster Delivery" />
                                </div>
                            </div>
                            <div className='col-lg-4 position-static'>
                                <img src={Warehousimg} className="img-fluid right-image top-40" alt="" />
                            </div>
                        </div>
                    </div>     
                </div>
            </section>
            <section className='section-02'>
                <div className='container-fluid'>
                    <div className='col-md-11 mx-auto'>
                        <div className='text-center mb-5'>
                            <div className='subheading'>The Smarter Way to Store, Sell & Ship</div>
                            <p>Deliver faster, reduce costs, minimise RTOs, and unlock powerful insights — all from our  unified platform.</p>
                        </div>
                        <div className='smart-items'>
                            <div className='smart-item'>
                                <img src={smart01} className='img-fluid' />
                                <h2>Support</h2>
                                <p>Seamless assistance whenever you need it from onboarding to daily operations, our team ensures smooth fulfilment without slowdowns.</p>
                            </div>
                            <div className='smart-item'>
                                <img src={smart02} className='img-fluid' />
                                <h2>Sales</h2>
                                <p>Boost conversions with faster deliveries, lower shipping costs, and smarter fulfilment that helps you sell more, effortlessly.</p>
                            </div>
                            <div className='smart-item'>
                                <img src={smart03} className='img-fluid' />
                                <h2>Onboarding</h2>
                                <p>Seamless assistance whenever you need it from onboarding to daily operations, our team ensures smooth fulfilment without slowdowns.</p>
                            </div>
                        </div>
                        <div className='smart-items second'>
                            <div className='smart-item'>
                                <img src={smart01} className='img-fluid' />
                                <h2>Support</h2>
                                <p>Seamless assistance whenever you need it from onboarding to daily operations, our team ensures smooth fulfilment without slowdowns.</p>
                            </div>
                            <div className='smart-item'>
                                <img src={smart02} className='img-fluid' />
                                <h2>Sales</h2>
                                <p>Boost conversions with faster deliveries, lower shipping costs, and smarter fulfilment that helps you sell more, effortlessly.</p>
                            </div>
                            <div className='smart-item'>
                                <img src={smart03} className='img-fluid' />
                                <h2>Onboarding</h2>
                                <p>Seamless assistance whenever you need it from onboarding to daily operations, our team ensures smooth fulfilment without slowdowns.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='section-02'>
                <div className='container-fluid'>
                    <div className='col-md-11 mx-auto'>
                        <div className='tech-bg'>
                            <div className='row'>
                                <div className='col-md-6'>
                                    <img src={img_01} className='img-fluid'  alt=''/>
                                </div>
                                <div className='col-md-6 '>
                                    <h2 className='subheading'>Tech That Gives You an Edge</h2>
                                    <p>Manage everything from one dashboard with real-time order, warehouse and tracking control. AI forecasting keeps inventory ready, while  geo-routing speeds deliveries and reduces costs. 
                                        <br /><br />
                                        You also get clear insights on sales, courier performance, COD trends and RTO reduction to help you scale smarter.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="section-02">
                <div className='container-fluid'>
                    <div className='col-md-11 mx-auto'>
                        <div className='row align-items-center'>
                            <div className='col-md-6 order-md-2'>
                                <img src={img_03} className='img-fluid' alt='' />
                            </div>
                            <div className='col-md-6'>
                                <h2 className='subheading'>Powerful Dashboard for Complete Control</h2>
                                <p>Everything you need to manage, track, and scale — in one unified view.</p>
                                <p><b>Unified Overview</b></p>
                                <p>All orders, inventory, warehouses, returns, and billing in one dashboard.</p>
                                <p><b>Real-Time Inventory</b></p>
                                <p>Live stock visibility with instant sync and low-stock alerts.</p>
                                <p><b>Smart Insights</b></p>
                                <p>Sales heatmaps, courier performance, COD trends & RTO analytics.</p>
                                <p><b>Order Tracking Hub</b> </p>
                                <p>Track every shipment in real time — for you and your customers.</p>
                            </div>
                        </div> 
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Warehousing
