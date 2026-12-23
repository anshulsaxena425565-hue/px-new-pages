import React, { useState } from "react";
import bussion01 from "../../src/images/icon/Business-icon-01.png"
import bussion02 from "../../src/images/icon/Business-icon-02.png"
import bussion03 from "../../src/images/icon/Business-icon-03.png"
import bussion04 from "../../src/images/icon/Business-icon-04.png"
import bussion05 from "../../src/images/icon/Business-icon-05.png"
import bussion06 from "../../src/images/icon/Business-icon-06.png"
import bussions01 from "../../src/images/icon/Business-icons-01.png"
import bussions02 from "../../src/images/icon/Business-icons-02.png"
import bussions03 from "../../src/images/icon/Business-icons-03.png"
import bussions04 from "../../src/images/icon/Business-icons-04.png"
import bussions05 from "../../src/images/icon/Business-icons-05.png"
import bussions06 from "../../src/images/icon/Business-icons-06.png"
export default function Img_content() {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const cards = [
    { image: bussions02, img:bussion02, counting:"01", title: "One roof solution for all your logistic needs", subtitle: "The moment you think to ship via ParcelX , Your dashboard will be created within 20 minutes with no Dashboard fee or subscription charges."},
    { image: bussion01, img: bussions01, counting:"02", title: "Zero Dashboard fee / Monthly charges", subtitle: "Watch your favorite content on any device, including smart TVs, smartphones, tablets, and computers."},
    { image: bussion03, img: bussions03, counting:"03", title: "Shipping cost customisation", subtitle: "AI tool helps in choosing the courier partner based on pincode , product type , weight and end customer requirement"},
    { image: bussion04, img: bussions04, counting:"04", title: "Dedicated Account Manager", subtitle: "A dedicated account manager will be assigned to resolve all your shipping grievances and queries and help you building a loyal customer chain"},
    { image: bussion05, img: bussions05, counting:"05", title: "Automated shipping process", subtitle: "A three step automated shipping process will help you saving time , cost & energy",list_text01: "Connecting your channel integration", list_text02: "Fetching shipping labels" ,list_text03: "Track your shipment"},
    { image: bussion06, img: bussions06, counting:"06", title: "Remittances and invoices", subtitle: "Timely Remitting the COD in your bank account and unified transparent billing will help you in analysing the cash flow and profit margins simultaneously"},
  ];

  return (
    <div className="row">
        <div className="count-card row">
            {cards.map((card, index) => (
                <div key={index} className={`count col-md-4 ${ hoveredIndex === index ? "active" : "" }`} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(0)} >
                    <div className="count-img">
                        <img src={card.image} className="img-fluid img" alt="" />
                        <img src={card.img} className="img-fluid hover-img" alt="" />
                        <h2>{card.counting}</h2>
                    </div>
                    <div className="count-content">
                        <h4>{card.title}</h4>
                        <h3>{card.subtitle}</h3>
                        <ul>
                            <li>{card.list_text01}</li>
                            <li>{card.list_text02}</li>
                            <li>{card.list_text03}</li>
                        </ul>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
}

