import React from 'react';
import { Star } from 'lucide-react';

const reviewsData = [
  { name: "Sara Khan", comment: "Amazing toy collection!", rating: 5 },
  { name: "Rafi Ahmed", comment: "Fast delivery and great quality.", rating: 4 },
  { name: "Lina Hasan", comment: "My kids loved the new toys!", rating: 3 },
];

const CustomerReviews = () => {
  return (
    <div className="max-w-6xl mx-auto p-5 my-10">
      <h2 className="text-2xl font-bold text-center mb-6 text-[#239EAB]">Customer Reviews</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {reviewsData.map((review, index) => (
          <div key={index} className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-2">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400"/>
              ))}
            </div>
            <p className="text-gray-700">{review.comment}</p>
            <p className="text-sm mt-2 text-gray-400">- {review.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerReviews;
