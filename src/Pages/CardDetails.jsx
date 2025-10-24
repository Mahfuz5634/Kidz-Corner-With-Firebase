import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";

const CardDetails = () => {
  const [toy, setToy] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    fetch("/Data1.json")
      .then((res) => res.json())
      .then((data) => {
        const selectedToy = data.find((item) => item.toyId === Number(id));
        setToy(selectedToy);
      });
  }, [id]);

  useEffect(() => {
  if (toy) {
    document.title = `Kidz-Corner - ${toy.toyName}`;
  }
}, [toy]);


  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("🎉 Toy Try Request Submitted Successfully!");
    e.target.reset();
  };

  if (!toy) return <p className="text-center mt-10 text-lg">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 my-10 bg-white rounded-xl shadow-lg">
       
      {/* Toy Info Section */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/2">
          <img
            src={toy.pictureURL}
            alt={toy.toyName}
            className="rounded-xl w-full h-80 object-cover"
          />
        </div>
        <div className="md:w-1/2 space-y-3">
          <h2 className="text-2xl font-bold text-[#239EAB]">{toy.toyName}</h2>
          <p><span className="font-semibold">Seller:</span> {toy.sellerName}</p>
          <p><span className="font-semibold">Email:</span> {toy.sellerEmail}</p>
          <p><span className="font-semibold">Price:</span> ${toy.price}</p>
          <p><span className="font-semibold">Rating:</span> ⭐ {toy.rating}</p>
          <p><span className="font-semibold">Quantity:</span> {toy.availableQuantity}</p>
          <p><span className="font-semibold">Category:</span> {toy.subCategory}</p>
          <p className="text-gray-700">{toy.description}</p>
          <button
            type="submit"
            className="w-[100px] bg-[#239EAB] text-white py-2 rounded-lg hover:bg-[#1C8690] transition"
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* Try Now Form */}
      <div className="mt-8 border-t pt-6">
        <h3 className="text-xl font-bold mb-4 text-center text-[#239EAB]">
          Try Now
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
          <div>
            <label className="block font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#239EAB] text-white py-2 rounded-lg hover:bg-[#1C8690] transition"
          >
            Try Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default CardDetails;
