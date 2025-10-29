// src/components/Services/ServiceDetail.jsx
import React from "react";
import { useParams } from "react-router-dom";
import { commercialServices, domesticServices } from "../../data/serviceData";

const ServiceDetail = ({ type }) => {
  const { id } = useParams(); // get the service index from the URL
  const index = parseInt(id);

  // Select the right services array based on the type
  const services = type === "commercial" ? commercialServices : domesticServices;

  if (!services || !services[index]) {
    return <div>Service not found</div>;
  }

  const service = services[index];

  return (
    <div style={{ padding: "20px" }}>
      <h1>{service.title}</h1>
      <p>{service.details}</p>
    </div>
  );
};

export default ServiceDetail;
