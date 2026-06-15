import React from "react";
import "../styles/BrandStory.css";
import storyImage from "/assets/images/brand.webp"; 

const highlights = [
  {
    id: 1,
    title: "Durable Designs",
    description: "Engineered to last, built with precision, and tested for everyday use.",
  },
  {
    id: 2,
    title: "Energy Efficient",
    description: "Smart appliances that save power without compromising performance.",
  },
  {
    id: 3,
    title: "Chef-Tested",
    description: "Developed and approved by culinary experts for perfect results.",
  },
];

const BrandStory = () => {
  return (
    <section className="tasha-story-section" id="about">
      <div className="tasha-story-container">
        <div className="tasha-story-visual-block">
          <img src={storyImage} alt="Brand Story Illustration" className="tasha-story-main-image" />
          <div className="tasha-story-hero-overlay">
            <h2 className="tasha-story-headline">Why Choose TASHA</h2>
            <p className="tasha-story-subtext">
              At TASHA, we combine innovation, quality, and style to bring you
              appliances that elevate your cooking experience. Our products are
              designed to simplify your kitchen tasks while adding a touch of
              elegance.
            </p>
          </div>
        </div>

        
        <div className="tasha-story-highlights-container">
          <div className="tasha-story-highlights-list">
            {highlights.map((item) => (
              <div key={item.id} className="tasha-story-highlight-card">
                <div className="tasha-story-icon-box">
                  <svg
                    className="tasha-story-svg-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div className="tasha-story-highlight-details">
                  <h4 className="tasha-story-highlight-title">{item.title}</h4>
                  <p className="tasha-story-highlight-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;