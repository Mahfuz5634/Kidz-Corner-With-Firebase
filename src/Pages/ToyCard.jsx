import React from 'react';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router';

const ToyCard = ({ toy }) => {
  const { toyName, rating, availableQuantity, price, pictureURL } = toy;
  const  navigate = useNavigate();
  const handlepage =()=>{

      navigate(`/card-details/${toy.toyId}`)
  }

  return (
    <div className="w-[270px] h-[420px] bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between mx-auto">
      
      {/* === Thumbnail (Fixed Height) === */}
      <div className="w-full h-[220px] bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={pictureURL}
          alt={toyName}
          className="w-full h-full object-contain p-4 hover:scale-105 transition-transform"
        />
      </div>

      {/* === Card Content === */}
      <div className="p-5 text-center flex flex-col justify-between flex-grow">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 h-[48px]">
            {toyName}
          </h2>

          {/* Rating */}
          <div className="flex items-center justify-center mb-2 text-yellow-500">
            <Star size={18} fill="currentColor" className="mr-1" />
            <span className="text-gray-700">{rating} / 5</span>
          </div>

          {/* Quantity & Price */}
          <p className="text-sm text-gray-600 mb-1">
            Available: <span className="font-medium">{availableQuantity}</span>
          </p>
          <p className="text-base font-semibold text-[#239EAB] mb-3">
            ${price.toFixed(2)}
          </p>
        </div>

        {/* Button */}
        <button onClick={handlepage} className="w-full py-2 mt-auto rounded-lg bg-gradient-to-r from-[#239EAB] to-[#59C9D8] text-white font-semibold hover:scale-105 transition-transform">
          View More
        </button>
      </div>
    </div>
  );
};

export default ToyCard;
