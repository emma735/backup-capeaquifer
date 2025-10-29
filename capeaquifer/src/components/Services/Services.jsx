import React from "react";
import { useNavigate } from "react-router-dom";
import Accordion from "../Accordion/Accordion"
import ImageSlider from "../ImageSlider/ImageSlider";

const Services = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Our Services</h1>
      <div>
        <button onClick={() => navigate("/services/commercial")}>
          Commercial
        </button>
        <button onClick={() => navigate("/services/domestic")}>
          Domestic
        </button>
      </div>

      <Accordion/>
      <ImageSlider/>
    </div>
  );
};

export default Services;
