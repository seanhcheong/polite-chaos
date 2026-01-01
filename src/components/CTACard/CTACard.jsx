"use client";
import "./CTACard.css";
import Button from "../Button/Button";
import { MdArticle } from "react-icons/md";
import Copy from "../Copy/Copy";

const CTACard = () => {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-copy">
          <div className="cta-col">
            <Copy animateOnScroll={true}>
              <p className="sm">Built for real spenders</p>
            </Copy>
          </div>

          <div className="cta-col">
            <Copy animateOnScroll={true}>
              <p className="lg">
                Card Compass compares rewards, fees, and perks across hundreds
                of offers so you can choose with clarity.
              </p>
            </Copy>

              <Button
                animateOnScroll={true}
                delay={0.25}
                variant="dark"
                href="/contact"
              >
                Get the shortlist
              </Button>
          </div>
        </div>

        <div className="cta-card">
          <div className="cta-card-copy">
            <div className="cta-card-col">
              <Copy animateOnScroll={true}>
                <h3>Our Method</h3>
              </Copy>
            </div>

            <div className="cta-card-col">
              <Copy animateOnScroll={true}>
                <p>
                  We score cards by value, predictability, and long-term cost.
                  No hype, just the math behind perks, welcome bonuses, and
                  everyday earnings.
                </p>

                <p>
                  Every recommendation is mapped to spending patterns so you
                  can see what a card earns for you in a normal month.
                </p>
              </Copy>

                <Button
                  animateOnScroll={true}
                  delay={0.25}
                  variant="light"
                  icon={MdArticle}
                  href="/studio"
                >
                  See the methodology
                </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTACard;
