"use client";
import "./sample-project.css";
import Footer from "@/components/Footer/Footer";
import Copy from "@/components/Copy/Copy";

const Page = () => {
  return (
    <div className="sample-project-page">
      <section className="project-header">
        <Copy delay={0.75}>
          <p className="lg">Card Spotlight</p>
          <h1>Northline Rewards</h1>
        </Copy>
      </section>

      <section className="project-banner-img">
        <div className="project-banner-img-wrapper">
          <img src="/project/sample-project-1.svg" alt="" />
        </div>
      </section>

      <section className="project-details">
        <Copy animateOnScroll={true}>
          <div className="details">
            <p>Concept</p>
            <h3>
              Northline Rewards is built for travelers who want flexible points,
              clear earning categories, and easy transfers.
            </h3>
          </div>

          <div className="details">
            <p>Annual Fee</p>
            <h3>$95 (waived year one)</h3>
          </div>

          <div className="details">
            <p>Welcome Bonus</p>
            <h3>70,000 points after $4,000 spend</h3>
          </div>

          <div className="details">
            <p>Best For</p>
            <h3>Flights, hotels, and flexible redemptions</h3>
          </div>

          <div className="details">
            <p>Rating</p>
            <h3>4.6 / 5</h3>
          </div>
        </Copy>
      </section>

      <section className="project-images">
        <div className="project-images-container">
          <div className="project-img">
            <div className="project-img-wrapper">
              <img src="/project/sample-project-2.svg" alt="" />
            </div>
          </div>

          <div className="project-img">
            <div className="project-img-wrapper">
              <img src="/project/sample-project-3.svg" alt="" />
            </div>
          </div>

          <div className="project-img">
            <div className="project-img-wrapper">
              <img src="/project/sample-project-4.svg" alt="" />
            </div>
          </div>

          <div className="project-img">
            <div className="project-img-wrapper">
              <img src="/project/sample-project-5.svg" alt="" />
            </div>
          </div>

          <div className="project-img">
            <div className="project-img-wrapper">
              <img src="/project/sample-project-6.svg" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="project-details">
        <Copy animateOnScroll={true}>
          <div className="details">
            <p>Rewards</p>
            <h3>3x travel, 2x dining, 1x everything else</h3>
          </div>

          <div className="details">
            <p>Credits</p>
            <h3>Statement credits for TSA PreCheck</h3>
          </div>

          <div className="details">
            <p>Transfer Partners</p>
            <h3>12 airline and hotel programs</h3>
          </div>

          <div className="details">
            <p>Perks</p>
            <h3>Primary rental coverage, trip delay</h3>
          </div>

          <div className="details">
            <p>Our Take</p>
            <h3>Best value if you travel 3+ times per year</h3>
          </div>
        </Copy>
      </section>

      <section className="next-project">
        <Copy animateOnScroll={true}>
          <p style={{ marginBottom: "1rem" }}>02 - 05</p>
          <h2>Next</h2>
        </Copy>

        <div className="next-project-img">
          <div className="next-project-img-wrapper">
            <img src="/project/next-project.svg" alt="" />
          </div>
        </div>

        <Copy animateOnScroll={true}>
          <h3>Everyday Cash Plus</h3>
        </Copy>
      </section>

      <Footer />
    </div>
  );
};

export default Page;
