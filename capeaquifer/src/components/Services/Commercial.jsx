import React from "react";
import ServiceCards from "./ServiceCards";
import { commercialServices } from "../../data/serviceData"; // adjust path
import { domesticServices } from "../../data/serviceData";

const Commercial = () => {
  return (
    <div>
      <h1>Commercial Services</h1>
      <ServiceCards services={commercialServices} 
      basePath="/services/commercial" />
    </div>
  );
};

export default Commercial;
