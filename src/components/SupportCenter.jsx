import React from "react";
import "../styles/SupportCenter.css";
import { FaBook, FaLightbulb, FaRegClipboard, FaPhoneAlt } from "react-icons/fa";

const supportItems = [
  {
    id: 1,
    icon: <FaBook />,
    title: "Get Manuals & Guides",
    action: "/manual.pdf",
    type: "download",
  },
  {
    id: 2,
    icon: <FaLightbulb />,
    title: "Get Expert Tips",
    action: "/expert-tips.pdf",
    type: "download",
  },
  {
    id: 3,
    icon: <FaRegClipboard />,
    title: "Write a Service Request",
    action: "#contact",
    type: "link",
  },
  {
    id: 4,
    icon: <FaPhoneAlt />,
    title: "Contact Our Team",
    action: "#contact",
    type: "link",
  },
];

const SupportCenter = () => {
  return (
    <section className="tasha-support-section" id="support">
      <div className="tasha-support-wrapper">
        <div className="tasha-support-header">
          <h2 className="tasha-support-headline">We're Here to Help</h2>
          <p className="tasha-support-subtext">
            Whether you need guidance, want to report an issue, or simply have a
            question — our support team is always ready to assist.
          </p>
        </div>

        <div className="tasha-support-grid">
          {supportItems.map((item) => (
            <div key={item.id} className="tasha-support-col">
              {item.type === "download" ? (
                <a
                  href={item.action}
                  download
                  className="tasha-support-card-link"
                >
                  <div className="tasha-support-card">
                    <div className="tasha-support-icon-box">{item.icon}</div>
                    <h4 className="tasha-support-card-title">{item.title}</h4>
                    <p className="tasha-support-note">Click to download</p>
                  </div>
                </a>
              ) : (
                <a href={item.action} className="tasha-support-card-link">
                  <div className="tasha-support-card">
                    <div className="tasha-support-icon-box">{item.icon}</div>
                    <h4 className="tasha-support-card-title">{item.title}</h4>
                    <p className="tasha-support-note">Click here</p>
                  </div>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupportCenter;
