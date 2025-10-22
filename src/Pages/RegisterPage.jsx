import React from "react";
import { NavLink } from "react-router";

const RegisterPage = () => {
  return (
    <div className="container mx-auto flex flex-col justify-center items-center min-h-screen">
      <div className="hero w-full max-w-4xl">
        <div className="card w-full max-w-sm bg-white shadow-2xl rounded-2xl">
          <div className="card-body">
            <h2 className="text-2xl font-bold text-center mb-4">
              Register at KidzCorner
            </h2>

            {/* Name */}
            <div className="form-control">
              <label className="label font-semibold">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="input input-bordered w-full"
              />
            </div>

            {/* Email */}
            <div className="form-control mt-4">
              <label className="label font-semibold">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
              />
            </div>

            {/* Photo URL */}
            <div className="form-control mt-4">
              <label className="label font-semibold">Photo URL</label>
              <input
                type="text"
                placeholder="Enter your photo URL"
                className="input input-bordered w-full"
              />
            </div>

            {/* Password */}
            <div className="form-control mt-4">
              <label className="label font-semibold">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="input input-bordered w-full"
              />
            </div>

            {/* Register Button */}
            <button className="btn btn-gradient btn-block mt-6 bg-gradient-to-r from-[#F2994A] to-[#F2C94C] text-white font-bold hover:from-[#F2C94C] hover:to-[#F2994A] transition-all">
              Register
            </button>

            {/* Google Login */}
            <button className="btn bg-white text-black border-[#e5e5e5] ">
              <svg
                aria-label="Google logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <g>
                  <path d="m0 0H512V512H0" fill="#fff"></path>
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  ></path>
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  ></path>
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  ></path>
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  ></path>
                </g>
              </svg>
              Register with Google
            </button>

            {/* Link to Login */}
            <p className="text-center text-gray-500 mt-4">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-blue-500 font-semibold link link-hover"
              >
               <NavLink to={'/login'}>Login</NavLink>
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
