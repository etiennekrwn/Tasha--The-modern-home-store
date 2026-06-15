import React from "react";
import "../styles/FeaturedProducts.css";

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "AromaBrew™",
      tagline: "Savor perfection in every pour.",
      image: "/assets/images/featured/featured1.png",
    },
    {
      id: 2,
      name: "VitaJuice™",
      tagline: "Extract more, waste less.",
      image: "/assets/images/featured/featured2.png",
    },
    {
      id: 3,
      name: "SteamChef™",
      tagline: "Healthy meals, simplified.",
      image: "/assets/images/featured/featured3.png",
    },
    {
      id: 4,
      name: "WhipMaster™",
      tagline: "Effortless whipping, limitless creativity.",
      image: "/assets/images/featured/featured4.png",
    },
  ];

  return (
    <section className="featured-section container-fluid" id="featured">
      <div className="row justify-content-center">
        <div className="col-12 featured-content-wrapper">
          
          <div className="featured-header pt-3">
            <h2>Featured Appliances</h2>
            <p>Our signature collection — built for precision and perfection.</p>
          </div>

          <div className="featured-grid row">
            {products.map((product) => (
              <div key={product.id} className="col-12 col-sm-6 col-lg-3 mb-4">
                <div className="fproduct-card">
                  <div className="product-image-container">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image"
                    />
                  </div>
                  <h3 className="featured-name">{product.name}</h3>
                  <p className="product-tagline">{product.tagline}</p>
                  <button className="shop-button">Shop Now</button>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;