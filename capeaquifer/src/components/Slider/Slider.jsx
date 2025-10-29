import React from "react"
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Slider.css";

const Slider = () => {

    const slides = ["Slider 1", "Slider 2", "Slider 3", "Slider 4", "Slider 5", "Slider 6", "Slider 7"]


    return ( 
        <div className="slide-container">
        <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={5}
        spaceBetween={20}
        // autoplay={{delay: 3000, disableOnInteraction: false}}
        pagination={{clickable: true}}
        loop={true}
        >
            {slides.map((slide,index) => (
                <SwiperSlide key={index}>
                    <div className="slide-item">{slide}</div>
                </SwiperSlide>
            ))}
            </Swiper> 
        

        </div>
     );
}
 
export default Slider;
