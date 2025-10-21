import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Images import
import img5 from '../assets/51hAJvFi7-L._AC_SL1012_.jpg';
import img2 from '../assets/71G-2MmkVQL._AC_SL1500_.jpg';
import img3 from '../assets/81HO-y+FIdL._AC_UL320_.jpg';
import img4 from '../assets/71rGcAPlySL._AC_SX522_.jpg'
import img1 from '../assets/81xwITjC3UL._AC_SL1500_.jpg'

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Swiper modules
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

const Slider = () => {
  return (
    <div className="container mx-auto my-8 px-4">
      
      {/* Title */}
       <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#239EAB]">
          Featured <span className="text-[#59C9D8]">Toys</span>
        </h2>
        <p className="text-gray-500 mt-2 text-base sm:text-lg">
          Discover the most loved toys for your kids!
        </p>
      </div>

      {/* Slider */}
      <div className="rounded-lg overflow-hidden">
        <Swiper
          spaceBetween={20}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwipe w-full sm:w-[400px] md:w-[600px] h-[250px] sm:h-[300px] md:h-[350px] mx-auto"
        >
          <SwiperSlide>
            <img
              src={img1}
              alt="Toy 1"
              className="w-full h-full object-contain p-5 "
            />
          </SwiperSlide>

          <SwiperSlide>
            <img
              src={img2}
              alt="Toy 2"
              className="w-full h-full object-contain p-5 "
            />
          </SwiperSlide>

          <SwiperSlide>
            <img
              src={img3}
              alt="Toy 3"
              className="w-full h-full object-contain p-5 "
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src={img4}
              alt="Toy 3"
              className="w-full h-full object-contain p-5 "
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src={img5}
              alt="Toy 3"
              className="w-full h-full object-contain p-5 "
            />
          </SwiperSlide>
        </Swiper>
      </div>
      
    </div>
  );
};

export default Slider;
