import React from "react";
import './Promotion.css'
import {Swiper, SwiperSlide} from "swiper/react"
import {Autoplay, Navigation, Pagination} from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

const Promotion = () => {

    const promotions = [ "Promotion 1", "Promotion 2", "Promotion 3", "Promotion 4", "Promotion 5", "Promotion 6", "Promotion 7"]



    return ( 
        <div className="promotions-container">
            <Swiper 
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={3}
            // autoplay={{delay: 3000, disableOnInteraction:false}}
            loop={true}
            pagination={{clickable:true}}
            >
           {promotions.map((promotion, index) => (
  <SwiperSlide key={index}>
    <div className="promotion-item">{promotion}</div>
  </SwiperSlide>
))}

            </Swiper>

        
        </div>
     );
}
 
export default Promotion;

   



