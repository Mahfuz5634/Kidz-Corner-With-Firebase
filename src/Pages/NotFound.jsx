import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="min-h-screen container mx-auto flex flex-col justify-center items-center  p-6">
      <h1 className="text-6xl font-extrabold text-[#239EAB] mb-4">404</h1>
      <h2 className="text-3xl font-semibold mb-2 text-gray-700">Page Not Found</h2>
      <p className="text-gray-500 mb-6 text-center">
        Oops! The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="bg-[#239EAB] text-white px-6 py-3 rounded-lg hover:bg-[#1C8690] transition-all duration-300"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
