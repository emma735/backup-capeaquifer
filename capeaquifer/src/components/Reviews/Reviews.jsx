import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules"; // ✅ new import for v10+
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Reviews.css";


const Reviews = () => {
  const reviews = ["Review 1", "Review 2", "Review 3", "Review 4", "Review 5", "Review 6"];

  return (
    <div className="reviews-container">

    <Swiper
      modules={[Autoplay, Navigation, Pagination]} // ✅ just pass modules here
      spaceBetween={20}
      slidesPerView={5}
      pagination={{ clickable: true }}
      // autoplay={{ delay: 3000, disableOnInteraction: false }} //move automatically
      loop={true}
      >
      {reviews.map((review, index) => (
        <SwiperSlide key={index}>
          <div className="reviews-card">{review}</div>
        </SwiperSlide>
      ))}
    </Swiper>
      </div>
  );
};

export default Reviews;
