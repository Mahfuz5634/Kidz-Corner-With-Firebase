import React from 'react';
import { HiOutlineLogin } from 'react-icons/hi';
import { Link, NavLink } from 'react-router';
import logo from '../assets/download.jfif'
import { IoMdHome } from 'react-icons/io';
import { CgProfile } from 'react-icons/cg';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
            <span className='hidden md:inline-block'><img className='h-[25px] w-[25px]' src={logo} alt="" /></span>
          <a className="text-3xl font-serif font-semibold text-[#239EAB] hover:text-[#31A9B6] transition-colors">
            KidzCorner
          </a>
        </div>

        {/* Menu for large screens */}
        <div className="hidden lg:flex space-x-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-[#239EAB] border-b-2 border-[#31A9B6] font-semibold transition-colors"
                : "text-gray-700 hover:text-[#3EB3C1] font-semibold transition-colors"
            }
          >
          <div className='flex justify-center items-center gap-1'>
             <span><IoMdHome /></span> Home
          </div>
          </NavLink>
          <NavLink
            to="/myprofile"
            className={({ isActive }) =>
              isActive
                ? "text-[#239EAB] border-b-2 border-[#31A9B6] font-semibold transition-colors"
                : "text-gray-700 hover:text-[#4CBECD] font-semibold transition-colors"
            }
          >
          <div className='flex justify-center items-center gap-1'>
             <span><CgProfile /></span> My Profile
          </div>
          </NavLink>
        </div>

        {/* Login button */}
        <div className="flex items-center">
            <Link to='/login'>
          <button className="flex items-center bg-gradient-to-r from-[#239EAB] via-[#3EB3C1] to-[#59C9D8] text-white font-semibold px-5 py-2 rounded-lg shadow-md hover:from-[#4CBECD] hover:via-[#67D3E3] hover:to-[#74DEEE] transition-all duration-300 hover:scale-105">
            <HiOutlineLogin className="mr-2 text-lg" />
           Login
          </button>
          </Link>

          {/* Mobile menu button */}
          <div className="lg:hidden ml-4">
            <div className="dropdown">
              <label tabIndex={0} className="btn btn-ghost p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>
              <ul
                tabIndex={0}
                className="dropdown-content menu p-2 shadow bg-white rounded-box w-40 mt-2"
              >
                <li>
                  <NavLink to="/">Home</NavLink>
                </li>
                <li>
                  <NavLink to="/myprofile">My Profile</NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
