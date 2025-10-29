import React from "react"
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./ImageSlider.css";

const ImageSlider = () => {

    const imageSlides = ["ImageSlider 1", "ImageSlider 2", "ImageSlider 3", "ImageSlider 4", "ImageSlider 5", "ImageSlider 6", "ImageSlider 7"]


    return ( 
        <div className="imageSlide-container">
        <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={5}
        spaceBetween={20}
        // autoplay={{delay: 3000, disableOnInteraction: false}}
        pagination={{clickable: true}}
        loop={true}
        >
            {imageSlides.map((imageSlide,index) => (
                <SwiperSlide key={index}>
                    <div className="imageSlide-item">{imageSlide}</div>
                </SwiperSlide>
            ))}
            </Swiper> 
        

        </div>
     );
}
 
export default ImageSlider;
