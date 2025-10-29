import React from "react";
import ServiceCards from "./ServiceCards";
import { domesticServices } from "../../data/serviceData"; // adjust path

const Domestic = () => {
  return (
    <div>
      <h1>Domestic Services</h1>
      <ServiceCards services={domesticServices} basePath="/services/domestic" />
    </div>
  );
};

export default Domestic;
