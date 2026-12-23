import React from "react";

export default function TechSection() {
  return (
    <section className="tech-section">
      <div className="tech-left">
        <div className="warehouse">
          <img
            src="/images/warehouse.png"
            alt="Warehouse"
          />
        </div>

        <div className="person">
          <img
            src="/images/person.png"
            alt="Person"
          />
        </div>

        <div className="chart">
          <img
            src="/images/chart.png"
            alt="Chart"
          />
        </div>

        <div className="box">
          <img
            src="/images/box.png"
            alt="Package"
          />
        </div>
      </div>

      <div className="tech-right">
        <h2>Tech That Gives You an Edge</h2>

        <p>
          Manage everything from one dashboard with real-time order,
          warehouse and tracking control. AI forecasting keeps inventory
          ready, while geo-routing speeds deliveries and reduces costs.
        </p>

        <p>
          You also get clear insights on sales, courier performance,
          COD trends and RTO reduction to help you scale smarter.
        </p>
      </div>
    </section>
  );
}