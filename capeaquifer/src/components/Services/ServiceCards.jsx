// src/components/Services/ServiceCards.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ServiceCards.css"

const ServiceCards = ({ services = [], basePath }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const navigate = useNavigate();

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="serviceCards-container">
      {services.map((service, index) => (
        <div key={index} className="serviceCard">
          <div
            className="serviceCard-header"
            onClick={() => toggleAccordion(index)}
          >
            <h3>{service.title}</h3>
            <span>{activeIndex === index ? "-" : "+"}</span>
          </div>
          {activeIndex === index && (
            <div className="serviceCard-body">
              <p>{service.summary}</p>
              <button onClick={() => navigate(`${basePath}/${index}`)}>
                Read More
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ServiceCards;
