import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Swiper modules
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

// Images
import img1 from '../assets/81xwITjC3UL._AC_SL1500_.jpg';
import img4 from '../assets/71G-2MmkVQL._AC_SL1500_.jpg';
import img5 from '../assets/81HO-y+FIdL._AC_UL320_.jpg';
import img2 from '../assets/81zu7iWRTXL._AC_SL1500_.jpg';
import img3 from '../assets/71B0EbA4sYL._AC_SL1500_.jpg';
import { MdOutlineTravelExplore } from 'react-icons/md';

const JustCheck = () => {
  return (
    <div className="hero min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="hero-content flex flex-col-reverse lg:flex-row items-center justify-center gap-10 lg:gap-16 w-full max-w-7xl">

        {/* === Left Side (Text Content) === */}
        <div className="w-full lg:w-1/2 text-center lg:text-left flex flex-col items-center lg:items-start">
          <h1 className="text-4xl md:text-4xl lg:text-5xl font-extrabold text-[#239EAB] leading-tight">
            Welcome to <span className="text-[#59C9D8]">KidzCorner!</span>
          </h1>
          <p className="py-4 text-justify md:py-6 text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-md">
            Discover a world of joy and creativity with our wide collection of
            educational and fun toys for kids of all ages. At KidzCorner, we bring
            happiness, imagination, and learning together — helping every child
            grow while they play!
          </p>
          <button className="btn bg-gradient-to-r from-[#239EAB] to-[#59C9D8] text-white border-none hover:scale-105 transition-transform">
            <MdOutlineTravelExplore />Explore Toys
          </button>
        </div>

        {/* === Right Side (Slider) === */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          <div className="w-full max-w-[400px] sm:max-w-[450px] md:max-w-[500px] rounded-lg overflow-hidden">
            <Swiper
              spaceBetween={20}
              centeredSlides={true}
              autoplay={{
                delay: 1800,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              navigation={true}
              modules={[Autoplay, Pagination, Navigation]}
              className="mySwiper w-full h-[220px] sm:h-[300px] md:h-[380px]"
            >
              {[img1, img2, img3, img4, img5].map((img, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={img}
                    alt={`Toy ${index + 1}`}
                    className="w-full h-full object-contain bg-white p-6 sm:p-8 md:p-10"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

      </div>
    </div>
  );
};

export default JustCheck;
