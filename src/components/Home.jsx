import React, { useState, useEffect } from "react";
import "../styles/Home.css";

function Home() {
  const images = [
    { src: "/assets/images/product1.png", name: "FRUIT BLENDER" },
    { src: "/assets/images/product2.png", name: "SANDWICH MAKER" },
    { src: "/assets/images/product3.png", name: "BLENDER" },
    { src: "/assets/images/product4.png", name: "I4 SMART REFRIGERATOR" },
    { src: "/assets/images/product5.png", name: "AIR FRYER PRO" },
    { src: "/assets/images/product6.png", name: "NONSTICK POTS" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="home" className="home-section">
      <div className="home-content">
        {/* LEFT TEXT AREA */}
        <div className="text-area ">
          <div className="headline-block">
            <div className="headline-left">
              <h1 className="hero-title mt-3">CHEF’S</h1>
              <h1 className="hero-title1">OBSESSION</h1>
            </div>
            <div className="headline-right">
              <p className="hero-subtext">
                Precision-built appliances crafted to redefine perfection in every kitchen.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE + DOTS + NAME */}
        <div className="carousel-area">
          <div className="image-wrapper">
            {images.map((img, index) => (
              <img
                key={index}
                src={img.src}
                alt={img.name}
                className={`product-img ${index === current ? "active" : ""}`}
              />
            ))}
          </div>

          <div className="bottom-row pt-4">
            <div className="product-name-area">
              {images.map((img, index) => (
                <p
                  key={index}
                  className={`product-name ${index === current ? "active" : ""}`}
                >
                  {img.name}
                </p>
              ))}
            </div>

            <div className="dots-wrapper">
              {images.map((_, index) => (
                <div
                  key={index}
                  className={`dot ${index === current ? "active" : ""}`}
                  onClick={() => setCurrent(index)}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
