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
import img2 from '../assets/71G-2MmkVQL._AC_SL1500_.jpg';
import img3 from '../assets/81HO-y+FIdL._AC_UL320_.jpg';
import img4 from '../assets/71rGcAPlySL._AC_SX522_.jpg';
import img5 from '../assets/51hAJvFi7-L._AC_SL1012_.jpg';

const JustCheck = () => {
  return (
    <div className="hero min-h-[90vh] overflow-hidden">
      <div className="hero-content flex-col lg:flex-row-reverse gap-10 lg:gap-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* === Right Side (Slider) === */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-full max-w-[500px] rounded-lg overflow-hidden ">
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
              className="mySwiper w-full h-[250px] sm:h-[320px] md:h-[400px]"
            >
              {[img1, img2, img3, img4, img5].map((img, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={img}
                    alt={`Toy ${index + 1}`}
                    className="w-full h-full object-contain bg-white p-10"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* === Left Side (Text Content) === */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#239EAB]">
            Welcome to <span className="text-[#59C9D8]">KidzCorner!</span>
          </h1>
          <p className="py-6 text-gray-600 text-base md:text-lg leading-relaxed">
            Discover a world of joy and creativity with our wide collection of
            educational and fun toys for kids of all ages. At KidzCorner, we bring
            happiness, imagination, and learning together — helping every child
            grow while they play!
          </p>
          <button className="btn bg-gradient-to-r from-[#239EAB] to-[#59C9D8] text-white border-none hover:scale-105 transition-transform">
            Explore Toys
          </button>
        </div>
      </div>
    </div>
  );
};

export default JustCheck;
