import React, { useState, useEffect } from "react";
import {
  FaFire,
  FaSnowflake,
  FaPlug,
  FaTshirt,
  FaCut,
  FaArchive,
  FaChevronDown
} from "react-icons/fa";
import "../styles/Category.css";

const iconMap = {
  FaFire,
  FaSnowflake,
  FaPlug,
  FaTshirt,
  FaCut,
  FaArchive
};

const Category = () => {
  const [categoriesData, setCategoriesData] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(6);
  const [isMobile, setIsMobile] = useState(false);

  
  useEffect(() => {
    fetch("/data/categoriesData.json")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load category data");
        return response.json();
      })
      .then((data) => {
        setCategoriesData(data);
        if (data.length > 0) setActiveCategory(data[0].id);
      })
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

 
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 992) {
        setCardsPerPage(4);
        setIsMobile(true);
      } else {
        setCardsPerPage(6);
        setIsMobile(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  
  const activeData = categoriesData.find((cat) => cat.id === activeCategory) || {};
  const indexOfLast = currentPage * cardsPerPage;
  const indexOfFirst = indexOfLast - cardsPerPage;
  const currentProducts = activeData.subProducts
    ? activeData.subProducts.slice(indexOfFirst, indexOfLast)
    : [];
  const totalPages = activeData.subProducts
    ? Math.ceil(activeData.subProducts.length / cardsPerPage)
    : 0;

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      setTimeout(() => {
        const titleElement = document.querySelector(".tasha-category-header");
        if (titleElement) {
          titleElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const ProductImage = ({ src, alt }) => {
    const [loaded, setLoaded] = useState(false);

    return (
      <div className="product-image-wrapper">
        {!loaded && (
          <div className="dot-loader">
            <div></div>
            <div></div>
            <div></div>
          </div>
        )}
        <img
          src={src}
          alt={alt}
          className={`product-image ${loaded ? "visible" : "hidden"}`}
          onLoad={() => setLoaded(true)}
          loading="lazy"
        />
      </div>
    );
  };

  return (
    <section id="category" className="tasha-category-section container-fluid">
      <div className="row justify-content-center">
        <div className="col-12">
          {/* HEADER */}
          <div className="tasha-category-header">
            <h2 className="tasha-category-title">
              EXPLORE OUR <span style={{ color: "#E5574E" }}>KITCHEN CATEGORIES</span>
            </h2>
            <p className="tasha-category-description">
              Find reliable, innovative solutions for every home need, from smart appliances to durable cookware.
            </p>
          </div>

          {/* MAIN DISPLAY */}
          <div className="tasha-category-display-wrapper">
            <div className="tasha-category-content-wrapper ">
              {/* LEFT FILTER PANEL (DESKTOP) */}
              {!isMobile && (
                <div className="tasha-category-filter-panel">
                  {categoriesData.map((category) => {
                    const IconComponent = iconMap[category.icon];
                    return (
                      <div
                        key={category.id}
                        className={`category-item ${activeCategory === category.id ? "active" : ""}`}
                        onClick={() => setActiveCategory(category.id)}
                      >
                        {IconComponent && (
                          <IconComponent
                            className="category-icon"
                            style={{ color: category.color }}
                          />
                        )}
                        <span className="category-name">{category.title}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* MOBILE DROPDOWN FILTER */}
              {isMobile && (
                <div className="mobile-category-dropdown">
                  <div className="dropdown-wrapper">
                    <select
                      value={activeCategory || ""}
                      onChange={(e) => setActiveCategory(e.target.value)}
                    >
                      {categoriesData.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.title}
                        </option>
                      ))}
                    </select>
                    <FaChevronDown className="dropdown-arrow" />
                  </div>
                </div>
              )}

              {/* RIGHT PRODUCT DISPLAY */}
              <div
                className="tasha-product-display-area"
                style={{
                  borderLeftColor: !isMobile ? activeData.color : "transparent",
                  borderTopColor: isMobile ? activeData.color : "transparent"
                }}
              >
                <h3 className="product-display-title">{activeData.title}</h3>

                <div className="product-list-grid">
                  {currentProducts.map((product, index) => (
                    <div key={index} className="product-card">
                      <ProductImage
                        src={product.image || "/images/default.jpg"}
                        alt={product.name || product}
                      />
                      <p className="product-card-name">{product.name || product}</p>
                      <span className="product-card-cta">Shop Now →</span>
                    </div>
                  ))}
                </div>

                {/* PAGINATION */}
                {totalPages > 1 && (
                  <div className="pagination-buttons">
                    <button
                      className="pagination-btn"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </button>
                    <span className="page-indicator">
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      className="pagination-btn"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Category;
