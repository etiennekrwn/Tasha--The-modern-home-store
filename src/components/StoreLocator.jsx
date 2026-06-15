import React, { useState } from "react";
import "../styles/StoreLocator.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";

const storeLocations = [
  {
    id: 1,
    city: "Lagos",
    address: "25 Marina Road, Victoria Island, Lagos",
    phone: "+234 8104541350",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.5714777553757!2d3.398007375001384!3d6.447547293551573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2aad1f2d15%3A0x88f946766d01375d!2s25%20Marina%20Rd%2C%20Lagos%20Island%20102273%2C%20Lagos!5e0!3m2!1sen!2sng!4v1716987654321!5m2!1sen!2sng", 
  },
  {
    id: 2,
    city: "Abuja",
    address: "Plot 48, Wuse 2 District, Abuja",
    phone: "+234 8104541350",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.3551100523094!2d7.476483674987748!3d9.05202689088463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0a4f5f5c8629%3A0x1d54e15f22e7e4a1!2sWuse%202%20900288%2C%20Abuja!5e0!3m2!1sen!2sng!4v1716987654322!5m2!1sen!2sng",
  },
  {
    id: 3,
    city: "Port Harcourt",
    address: "12 Trans Amadi Industrial Layout, Port Harcourt",
    phone: "+234 8104541350",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.295287342981!2d7.009085674996961!3d4.81165409516629!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069c9b4578b7c41%3A0xa62624a6e38b30e0!2sTrans%20Amadi%20Industrial%20Layout%2C%20Port%20Harcourt!5e0!3m2!1sen!2sng!4v1716987654323!5m2!1sen!2sng",
  },
  {
    id: 4,
    city: "Kano",
    address: "18 Zoo Road, Nassarawa GRA, Kano",
    phone: "+234 8104541350",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.29340629738!2d8.532391274990664!3d11.996131488102375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x11b51e7377f0a911%3A0x6a0f6125026859e!2sZoo%20Rd%2C%20Nassarawa%20GRA%2C%20Kano!5e0!3m2!1sen!2sng!4v1716987654324!5m2!1sen!2sng",
  },
];

const StoreLocator = () => {
  const [activeStore, setActiveStore] = useState(storeLocations[0]);

  const handleStoreClick = (store) => {
    setActiveStore(store);
  };

  return (
    <section className="tasha-store-section" id="locations">
      <div className="tasha-store-wrapper">
        <div className="tasha-store-header">
          <h2 className="tasha-store-headline">Our Store Locations</h2>
          <p className="tasha-store-subtext">
            Visit any of our branches nationwide to experience TASHA products firsthand.
          </p>
        </div>

        <div className="tasha-store-content-layout">
          <div className="tasha-store-list">
            {storeLocations.map((store) => (
              <div
                key={store.id}
                className={`tasha-store-item ${activeStore.id === store.id ? "active" : ""}`}
                onClick={() => handleStoreClick(store)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => e.key === "Enter" && handleStoreClick(store)}
              >
                <div className="tasha-store-item-header">
                  <h4 className="tasha-store-city">{store.city}</h4>
                  <div className="tasha-store-icon">
                    {activeStore.id === store.id ? <FaChevronUp /> : <FaChevronDown />}
                  </div>
                </div>

                {activeStore.id === store.id && (
                  <div className="tasha-store-details">
                    <p className="tasha-store-address">
                      <FaMapMarkerAlt className="tasha-store-detail-icon" />
                      {store.address}
                    </p>
                    <a href={`tel:${store.phone}`} className="tasha-store-contact">
                      <FaPhoneAlt className="tasha-store-detail-icon" />
                      <span>{store.phone}</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="tasha-store-map-container">
            <h3 className="tasha-map-city-title">{activeStore.city} Branch</h3>
            <div className="tasha-map-inner">
              <iframe
                title={`${activeStore.city} Store Map`}
                src={activeStore.mapSrc}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreLocator;
