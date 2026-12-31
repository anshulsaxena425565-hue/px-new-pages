import React from 'react'
import { Helmet } from 'react-helmet'
import './CourierPartners.css'
import SecondaryBtn from '../component/btn/SecondaryBtn'
import pxImg01 from '../images/px-img-13.png'
import Tabs from '../component/Tabs'
import MainTestimonial from "../component/slider/MainTestimonial" 

import Cta from '../component/Cta'
import logo from '../images/courier/courier-logo01.png'
import logo01 from '../images/courier/courier-logo02.png'
import logo02 from '../images/courier/courier-logo03.png'
import logo03 from '../images/courier/courier-logo04.png'
import logo04 from '../images/courier/courier-logo05.png'
import logo05 from '../images/courier/courier-logo06.png'
import logo06 from '../images/courier/courier-logo07.png'
import logo07 from '../images/courier/courier-logo08.png'
import logo08 from '../images/courier/courier-logo09.png'
import logo09 from '../images/courier/courier-logo10.png'
import logo10 from '../images/courier/courier-logo11.png'
import logo11 from '../images/courier/courier-logo12.png'
import logo12 from '../images/courier/courier-logo13.png'
import logo13 from '../images/courier/courier-logo14.png'
import logo14 from '../images/courier/courier-logo15.png'
import logo15 from '../images/courier/courier-logo16.png'
import logo16 from '../images/courier/courier-logo17.png'
import logo17 from '../images/courier/courier-logo18.png'
import logo18 from '../images/courier/courier-logo19.png'
import logo19 from '../images/courier/courier-logo20.png'
import logo20 from '../images/courier/courier-logo21.png'
import logo21 from '../images/courier/courier-logo22.png'
import logo22 from '../images/courier/courier-logo23.png'
import logo23 from '../images/courier/courier-logo24.png'
const partnerNames = new Map([
    [logo, "Xpressbees"], [logo01, "Delhivery"], [logo02, "Blue Dart"], [logo03, "Ekart"],
    [logo04, "DTDC"], [logo05, "Amazon Shipping"], [logo06, "Gati"], [logo07, "Shadowfax"],
    [logo08, "Trackon"], [logo09, "Shree Maruti"], [logo10, "Abhilaya"], [logo11, "Rivigo"],
    [logo12, "Pikndel"], [logo13, "Blitz"], [logo14, "Delhivery B2B"], [logo15, "India Post"],
    [logo16, "Xpressbees B2B"], [logo17, "DVC Express"], [logo18, "Delhivery B2B 10 CFT"],
    [logo19, "Delhivery B2B 6 CFT"], [logo20, "UPS"], [logo21, "FedEx"], [logo22, "Aramex"], [logo23, "DHL"]
])

function followPointer({ currentTarget, clientX, clientY, pointerType }) {
    if (pointerType !== 'mouse') return
    const { left, top } = currentTarget.getBoundingClientRect()
    currentTarget.style.setProperty('--spot', `${clientX - left}px ${clientY - top}px`)
}

function drive({ currentTarget, pointerType, type }) {
    if ((type === 'pointerenter') !== (pointerType === 'mouse')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const truck = currentTarget.querySelector('.partner-road svg')
    truck.getAnimations().forEach(animation => animation.cancel())
    truck.animate([
        { left: '0%', transform: 'translateX(0)', opacity: 0 },
        { opacity: 1, offset: 0.12 },
        { opacity: 1, offset: 0.84 },
        { left: '100%', transform: 'translateX(-100%)', opacity: 0 }
    ], { duration: 1050, easing: 'ease-in-out' })
}

function PartnerCard({ img, text }) {
    return (
        <article className="couriers-box partner-card" onPointerMove={followPointer}
            onPointerEnter={drive} onPointerUp={drive}>
            <img src={img} alt={partnerNames.get(img)} />
            <div className="partner-road" aria-hidden="true">
                <svg viewBox="0 0 32 24" width="30" height="24">
                    <rect x="1" y="3" width="18" height="15" rx="3" fill="currentColor" />
                    <path d="M20 8h6l5 6v4H20Z" fill="currentColor" />
                    <path d="M22 10h3l3 4h-6Z" fill="white" />
                    <path d="M5 10h9m-3-3 3 3-3 3" fill="none" stroke="white" strokeWidth="1.6" />
                    <g fill="#252525" stroke="white"><circle cx="8" cy="19" r="4"/><circle cx="25" cy="19" r="4"/></g>
                </svg>
            </div>
            <p>{text}</p>
        </article>
    )
}

function CourierPartners() {
    const tabsData = [
        {
            title: "All Couriers",
            items: [
                { img: logo, text: "Reliable for eCommerce deliveries with strong coverage in tier 2 and tier 3 cities. Known for fast last-mile delivery and competitive pricing. Best suited for high-volume D2C brands looking for cost-efficient nationwide delivery." },
                { img: logo01, text: "One of India's largest logistics providers offering end-to-end supply chain solutions, including warehousing, express shipping, and freight. Ideal for businesses scaling operations with integrated logistics and fulfillment needs." },
                { img: logo02, text: "Premium courier service with high reliability, strong air network, and time-definite deliveries. Ideal for urgent and high-value shipments.Preferred for critical shipments where speed and reliability are non-negotiable." },
                { img: logo03, text: "Logistics arm of Flipkart, known for strong last-mile delivery and deep reach across India. Founded in 2009, Ekart services 27,000+ pincodes, making it one of the widest-reaching logistics networks in the country." },
                { img: logo04, text: "One of India's oldest courier networks with extensive domestic coverage and affordable shipping options. Suitable for businesses seeking budget-friendly shipping across wide regions." },
                { img: logo05, text: "Backed by Amazon's logistics network, offering reliable last-mile delivery with strong metro coverage. Launched in 2020, it covers 20,000+ pincodes with high delivery accuracy." },
                { img: logo06, text: "Well-known for surface logistics and bulk shipments, especially for B2B and heavy consignments. Founded in 1989, Gati offers extensive nationwide coverage with strong expertise in express distribution." },
                { img: logo07, text: "India’s trusted partner for fast and reliable deliveries, including express, same-day, and next-day shipping. Founded in 2015, it specializes in hyperlocal and quick-commerce deliveries." },
                { img: logo08, text: "Cost-effective courier service with strong reach across tier 2 and tier 3 cities in India. Founded in 2002, Trackon covers 17,000+ pincodes with a wide franchise network." },
                { img: logo09, text: "Affordable courier service with strong presence in North India and growing nationwide coverage. Founded in 1986, it covers 22,000+ pincodes with a wide franchise network." },
                { img: logo10, text: "Focused on last-mile delivery solutions for eCommerce brands with a growing presence across India. Backed by Total Transport Systems Ltd, it delivers 200K+ shipments daily across 1,500+ pincodes." },
                { img: logo11, text: "Tech-driven logistics company known for fast line-haul delivery using its innovative relay trucking model. Founded in 2014, Rivigo covers 4,000+ cities with strong network efficiency and real-time tracking." },
                { img: logo12, text: "Tech-first logistics platform focused on quick commerce and hyperlocal deliveries for D2C and eCommerce brands. Founded in 2022, Pikndel enables 1-hour, same-day, and next-day delivery." },
                { img: logo13, text: "Blitz is a new-age logistics platform built for speed, intelligence, & reliability. Empowering brands & businesses with 60-minute pickups, dark store services, & SDD across India" },
                { img: logo14, text: "Designed for bulk and business shipments with reliable long-distance freight movement across India. Backed by Delhivery’s nationwide network, ideal for heavy and high-volume B2B logistics." },
                { img: logo15, text: "Government-operated postal service offering the widest reach across urban and rural India with reliable delivery options.Established in 1854, India Post covers 19000+ pincodes through the largest postal networks in the world." },
                { img: logo16, text: "Designed for bulk and heavy shipments with reliable surface logistics across India. Backed by XpressBees’ extensive network, ideal for high-volume B2B deliveries with cost-efficient transport." },
                { img: logo17, text: "Reliable courier and cargo service known for fast deliveries across major cities in India. Founded in 2015, it covers 18,000+ destinations with 96% shipments delivered within 24–48 hours." },
                { img: logo18, text: "Built for larger shipments with higher volume capacity, ensuring efficient bulk movement. Ideal for heavy consignments requiring scalable and reliable B2B logistics solutions." },
                { img: logo19, text: "Optimized for medium-sized shipments with a volume capacity of up to 6 cubic feet. Suitable for businesses shipping moderate-sized goods with cost-efficient surface transport." },
                { img: logo20, text: "Global logistics leader offering reliable international shipping, freight, and supply chain solutions. Founded in 1907, UPS operates in 220+ countries with strong global delivery infrastructure." },
                { img: logo21, text: "Global logistics leader known for fast and reliable international shipping with strong tracking systems. Founded in 1971, FedEx operates in 220+ countries with time-definite delivery services." },
                { img: logo22, text: "Global logistics provider specializing in cross-border eCommerce and international shipping solutions. Founded in 1982, Aramex operates in 65+ countries with strong presence in emerging markets." },
                { img: logo23, text: "Global leader in international logistics, offering fast and reliable express shipping with strong customs expertise. Founded in 1969, DHL operates in 220+ countries with time-definite delivery services." },
                // { img: logo24, text: "Al" },
            ],
        },
        {
            title: "Domestic Couriers",
            items: [
            { img: logo, text: "Reliable for eCommerce deliveries with strong coverage in tier 2 and tier 3 cities. Known for fast last-mile delivery and competitive pricing. Best suited for high-volume D2C brands looking for cost-efficient nationwide delivery." },
                { img: logo01, text: "One of India's largest logistics providers offering end-to-end supply chain solutions, including warehousing, express shipping, and freight. Ideal for businesses scaling operations with integrated logistics and fulfillment needs." },
                { img: logo02, text: "Premium courier service with high reliability, strong air network, and time-definite deliveries. Ideal for urgent and high-value shipments.Preferred for critical shipments where speed and reliability are non-negotiable." },
                { img: logo03, text: "Logistics arm of Flipkart, known for strong last-mile delivery and deep reach across India. Founded in 2009, Ekart services 27,000+ pincodes, making it one of the widest-reaching logistics networks in the country." },
                { img: logo04, text: "One of India's oldest courier networks with extensive domestic coverage and affordable shipping options. Suitable for businesses seeking budget-friendly shipping across wide regions." },
                { img: logo05, text: "Backed by Amazon's logistics network, offering reliable last-mile delivery with strong metro coverage. Launched in 2020, it covers 20,000+ pincodes with high delivery accuracy." },
                { img: logo06, text: "Well-known for surface logistics and bulk shipments, especially for B2B and heavy consignments. Founded in 1989, Gati offers extensive nationwide coverage with strong expertise in express distribution." },
                { img: logo07, text: "India’s trusted partner for fast and reliable deliveries, including express, same-day, and next-day shipping. Founded in 2015, it specializes in hyperlocal and quick-commerce deliveries." },
                { img: logo08, text: "Cost-effective courier service with strong reach across tier 2 and tier 3 cities in India. Founded in 2002, Trackon covers 17,000+ pincodes with a wide franchise network." },
                { img: logo09, text: "Affordable courier service with strong presence in North India and growing nationwide coverage. Founded in 1986, it covers 22,000+ pincodes with a wide franchise network." },
                { img: logo10, text: "Focused on last-mile delivery solutions for eCommerce brands with a growing presence across India. Backed by Total Transport Systems Ltd, it delivers 200K+ shipments daily across 1,500+ pincodes." },
                { img: logo11, text: "Tech-driven logistics company known for fast line-haul delivery using its innovative relay trucking model. Founded in 2014, Rivigo covers 4,000+ cities with strong network efficiency and real-time tracking." },
                { img: logo12, text: "Tech-first logistics platform focused on quick commerce and hyperlocal deliveries for D2C and eCommerce brands. Founded in 2022, Pikndel enables 1-hour, same-day, and next-day delivery." },
                { img: logo13, text: "Blitz is a new-age logistics platform built for speed, intelligence, & reliability. Empowering brands & businesses with 60-minute pickups, dark store services, & SDD across India" },
                { img: logo14, text: "Designed for bulk and business shipments with reliable long-distance freight movement across India. Backed by Delhivery’s nationwide network, ideal for heavy and high-volume B2B logistics." },
                { img: logo15, text: "Government-operated postal service offering the widest reach across urban and rural India with reliable delivery options.Established in 1854, India Post covers 19000+ pincodes through the largest postal networks in the world." },
                { img: logo16, text: "Designed for bulk and heavy shipments with reliable surface logistics across India. Backed by XpressBees’ extensive network, ideal for high-volume B2B deliveries with cost-efficient transport." },
                { img: logo17, text: "Reliable courier and cargo service known for fast deliveries across major cities in India. Founded in 2015, it covers 18,000+ destinations with 96% shipments delivered within 24–48 hours." },
                { img: logo18, text: "Built for larger shipments with higher volume capacity, ensuring efficient bulk movement. Ideal for heavy consignments requiring scalable and reliable B2B logistics solutions." },
                { img: logo19, text: "Optimized for medium-sized shipments with a volume capacity of up to 6 cubic feet. Suitable for businesses shipping moderate-sized goods with cost-efficient surface transport." },
            ],
        },
        {
            title: "International Couriers",
            items: [
            { img: logo20, text: "Global logistics leader offering reliable international shipping, freight, and supply chain solutions. Founded in 1907, UPS operates in 220+ countries with strong global delivery infrastructure." },
                { img: logo21, text: "Global logistics leader known for fast and reliable international shipping with strong tracking systems. Founded in 1971, FedEx operates in 220+ countries with time-definite delivery services." },
                { img: logo22, text: "Global logistics provider specializing in cross-border eCommerce and international shipping solutions. Founded in 1982, Aramex operates in 65+ countries with strong presence in emerging markets." },
                { img: logo23, text: "Global leader in international logistics, offering fast and reliable express shipping with strong customs expertise. Founded in 1969, DHL operates in 220+ countries with time-definite delivery services." },
            ],
        },
    ];
    return (
        <div>
            <Helmet>
                <title>ParcelX - Courier Partners </title>
            </Helmet>
            <section className="section01 ">
                <div className="container-fluid">
                    <div className='col-md-11 mx-auto'>
                        <div className='row position-relative'>
                            <div className='col-md-8'>
                                <h3 className='pt-5'>Our Trusted Courier Partner Network</h3>
                                <p>Powered by ParcelX’s smart aggregation of India’s leading courier providers, ship smarter with a curated network of reliable domestic and international partners. Compare rates, delivery timelines, and serviceability in real time to choose the best option for every shipment.</p>
                                <p>With access to 20+ trusted courier partners, ParcelX ensures wider reach, faster deliveries, and consistent performance across regions. Whether you're shipping locally, nationwide, or globally, our platform helps you optimize costs while maintaining high delivery success rates.</p>
                                <SecondaryBtn text={'Get Started'} href='https://seller.parcelx.in/register'/>
                            </div>
                            <div className='col-md-4  text-md-end '>
                                <img alt="" className='img-fluid right-image courier-img' src={pxImg01} />
                            </div>
                        </div>
                    </div>     
                </div>
            </section>
            <section className='section02 partner-network'>
                <div className='container-fluid'>
                    <div className='col-md-11 mx-auto'>
                        <Tabs tabsData={tabsData} renderItem={item => <PartnerCard {...item} />} />
                    </div>
                </div>
            </section>
            <MainTestimonial />
            <Cta />
        </div>
    )
}

export default CourierPartners
