import React from 'react';
import { HiOutlineLogin } from 'react-icons/hi';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='shadow-md bg-gray-50'>
            <div className="navbar  container mx-auto ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Home</a></li>
        <li><a>My Profile</a></li>
      </ul>
    </div>
    <a className="text-2xl font-serif font-semibold shadow-text-sm ">KidzCorner</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="gap-4 menu-horizontal px-1">
      <li className='font-bold cursor-pointer hover:scale-105 font-serif opacity-95'><NavLink to={'/'} className={({isActive})=>(isActive? "border-b-1":"")}>Home</NavLink></li>
     <li className='font-bold cursor-pointer hover:scale-105 font-serif opacity-95'><NavLink to={'/myprofile'} className={({isActive})=>(isActive? "border-b-1":"")}>My Profile</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn bg-gradient-to-r from-orange-500 to-pink-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:from-pink-600 hover:to-orange-500 transition-all duration-300 hover:scale-105 "><HiOutlineLogin />Login</a>
  </div>
</div>
        </div>
    );
};

export default Navbar;